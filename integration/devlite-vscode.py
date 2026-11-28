#!/usr/bin/env python3
"""Install a verified local DevLite VSIX as the current Linux user."""
import argparse
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tempfile
from zipfile import BadZipFile, ZipFile

EXTENSION = "magatonca.devlite-studio-theme"
RECOMMENDED = {
    "workbench.colorTheme": "DevLite Dark",
    "workbench.iconTheme": "devlite-colorful",
    "workbench.productIconTheme": "devlite-product-icons",
}
TOKEN = re.compile(r'"(?:\\.|[^"\\])*"|//[^\r\n]*|/\*[\s\S]*?\*/|[^"\s]', re.DOTALL)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def candidate_version(vsix, checksum):
    expected = checksum.read_text(encoding="ascii").split()
    if (len(expected) != 2 or not re.fullmatch("[0-9a-fA-F]{64}", expected[0])
            or expected[1].lstrip("*") != vsix.name or expected[0].lower() != digest(vsix.read_bytes())):
        raise ValueError("VSIX and SHA-256 file do not match")
    with ZipFile(vsix) as archive:
        package = json.loads(archive.read("extension/package.json"))
    if f"{package['publisher']}.{package['name']}".lower() != EXTENSION:
        raise ValueError("Unexpected extension ID")
    version = package["version"]
    if not isinstance(version, str) or not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(?:-rc\.[0-9]+)?", version):
        raise ValueError("Unexpected extension version")
    return version

def jsonc_insert(text):
    """Preserve comments, whitespace and every existing key."""
    tokens = [match for match in TOKEN.finditer(text) if not match[0].startswith(("//", "/*"))]
    if not tokens or tokens[0][0] != "{" or tokens[-1][0] != "}":
        raise ValueError("User settings must be a JSONC object")
    sanitized = list(text)
    for match in TOKEN.finditer(text):
        if match[0].startswith(("//", "/*")):
            sanitized[match.start():match.end()] = " " * len(match[0])
    for i, token in enumerate(tokens[:-1]):
        if token[0] == "," and tokens[i+1][0] in ("}", "]"):
            sanitized[token.start()] = " "
    values = json.loads("".join(sanitized))
    missing = {key: value for key, value in RECOMMENDED.items() if key not in values}
    if not missing:
        return None
    index = tokens[-1].start()
    fields = json.dumps(missing, ensure_ascii=False, indent=2).splitlines()[1:-1]
    separator = "," if values and tokens[-2][0] != "," else ""
    return index, separator + "\n" + "\n".join(fields) + "\n"

def atomic(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
        try:
            if path.exists():
                os.fchmod(temporary.fileno(), stat.S_IMODE(path.stat().st_mode))
            temporary.write(data)
            temporary.flush()
            os.fsync(temporary.fileno())
            os.replace(temporary.name, path)
        finally:
            Path(temporary.name).unlink(missing_ok=True)

def plan_settings(path):
    original = path.read_bytes() if path.exists() else None
    text = (original if original is not None else b"{}\n").decode("utf-8")
    plan = jsonc_insert(text)
    if plan is None:
        return None
    offset, insertion = plan
    updated = (text[:offset] + insertion + text[offset:]).encode("utf-8")
    return ({
        "path": str(path), "original": digest(original) if original is not None else None,
        "updated": digest(updated), "offset": offset, "insertion": insertion
    }, updated)

def undo_settings(change):
    path = Path(change["path"])
    if not path.exists() or digest(path.read_bytes()) != change["updated"]:
        if (not path.exists() and change["original"] is None) or (path.exists() and digest(path.read_bytes()) == change["original"]):
            return
        raise ValueError(f"Settings changed externally; preserved {path}")
    text = path.read_bytes().decode("utf-8")
    offset = change["offset"]
    insertion = change["insertion"]
    if text[offset:offset+len(insertion)] != insertion:
        raise ValueError("Settings rollback record does not match")
    if change["original"] is None:
        path.unlink()
    else:
        original = (text[:offset] + text[offset+len(insertion):]).encode("utf-8")
        if digest(original) != change["original"]:
            raise ValueError("Original settings checksum does not match")
        atomic(path, original)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["install", "rollback"])
    parser.add_argument("--vsix", type=Path)
    parser.add_argument("--checksum", type=Path)
    parser.add_argument("--code", default="code", help="VS Code CLI executable")
    parser.add_argument("--user-data-dir", type=Path)
    parser.add_argument("--extensions-dir", type=Path)
    parser.add_argument("--apply", type=Path, metavar="USER_SETTINGS_JSON")
    parser.add_argument("--state-dir", type=Path, default=Path(
        os.environ.get("XDG_STATE_HOME") or Path.home() / ".local/state") / "devlite-vscode")
    args = parser.parse_args()
    if os.geteuid() == 0:
        raise ValueError("Run as the target user, without sudo")
    program = shutil.which(args.code)
    if not program:
        raise ValueError("VS Code CLI was not found")
    cli = [str(Path(program).absolute())]
    for option, directory in [("--user-data-dir", args.user_data_dir), ("--extensions-dir", args.extensions_dir)]:
        if directory is not None:
            cli.extend([option, str(directory.resolve())])

    def code(*command):
        return subprocess.run([*cli, *command], check=True, text=True, capture_output=True).stdout

    def installed():
        return next((line.strip().split("@", 1)[1] for line in code("--list-extensions", "--show-versions").splitlines()
                     if line.strip().lower().startswith(EXTENSION + "@")), None)

    args.state_dir.mkdir(parents=True, exist_ok=True, mode=0o700)
    with (args.state_dir / "lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        record = args.state_dir / "state.json"
        state = json.loads(record.read_bytes()) if record.exists() else {"context": cli, "installed": None, "settings": None}
        if state["context"] != cli:
            raise ValueError("Use the original Code CLI and profile paths or a different state directory")

        def save():
            atomic(record, (json.dumps(state, indent=2) + "\n").encode())

        if args.action == "rollback":
            errors = []
            if state["settings"]:
                try:
                    undo_settings(state["settings"])
                    state["settings"] = None
                    save()
                except ValueError as error:
                    errors.append(str(error))
            if state["installed"]:
                current = installed()
                if current == state["installed"]:
                    code("--uninstall-extension", EXTENSION)
                elif current is not None:
                    errors.append(f"Extension version changed to {current}; preserved")
                if current is None or current == state["installed"]:
                    state["installed"] = None
                    save()
            if errors:
                raise ValueError("\n".join(errors))
            print("Recorded changes rolled back.")
            return

        if args.vsix is None or args.checksum is None:
            parser.error("install requires --vsix and --checksum")
        vsix = args.vsix.resolve(strict=True)
        version = candidate_version(vsix, args.checksum)
        current = installed()
        if current and current != version:
            raise ValueError(f"Preserved existing extension version {current}")
        settings = args.apply.resolve() if args.apply else None
        if settings and (settings.name != "settings.json" or (settings.exists() and settings.stat().st_uid != os.geteuid())):
            raise ValueError("Use a settings.json file owned by the target user")
        if args.user_data_dir and settings and not settings.is_relative_to(args.user_data_dir.resolve()):
            raise ValueError("Settings path must match the selected user-data directory")
        if state["settings"] and settings and state["settings"]["path"] != str(settings):
            raise ValueError("Use the original settings path or a different state directory")
        plan = plan_settings(settings) if settings and not state["settings"] else None
        if current is None:
            state["installed"] = version
            save()
            code("--install-extension", str(vsix))
            if installed() != version:
                raise ValueError("Installed version could not be verified; run rollback")
        if plan:
            state["settings"], updated = plan
            save()
            current_hash = digest(settings.read_bytes()) if settings.exists() else None
            if current_hash != state["settings"]["original"]:
                raise ValueError("Settings changed before write; preserved")
            atomic(settings, updated)
        print(f"{EXTENSION} {version} is installed.")

if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, BadZipFile, subprocess.CalledProcessError) as error:
        details = getattr(error, "stderr", None) or str(error)
        print(details.strip(), file=sys.stderr)
        sys.exit(1)
