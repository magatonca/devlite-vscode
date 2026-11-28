from importlib.machinery import SourceFileLoader
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
from zipfile import ZipFile
import json
import subprocess
import sys

SCRIPT = Path(__file__).with_name("devlite-vscode.py")
installer = SourceFileLoader("installer", str(SCRIPT)).load_module()

class InstallerTests(TestCase):
    def test_jsonc_keeps_existing_values_and_comments(self):
        text = '{\n // keep this\n "workbench.colorTheme": "Custom",\n "list": [true,],\n}\n'
        offset, insert = installer.jsonc_insert(text)
        updated = text[:offset]+insert+text[offset:]
        self.assertIn(text[:offset], updated)
        self.assertNotIn("DevLite Dark", updated)
        self.assertIn("devlite-colorful", updated)
        self.assertIsNone(installer.jsonc_insert(updated))
        with self.assertRaises(ValueError):
            installer.jsonc_insert('{"broken": 1 2}')

    def test_install_checksum_idempotency_and_rollback_conflict(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            cli = root/"code"
            extension = root/"extension.txt"
            cli.write_text(f"#!{sys.executable}\n"+'''
from pathlib import Path
import sys
p = Path(sys.argv[0]).with_name("extension.txt")
if "--list-extensions" in sys.argv:
    print(p.read_text() if p.exists() else "")
elif "--install-extension" in sys.argv:
    p.write_text("magatonca.devlite-studio-theme@1.0.0-rc.1")
elif "--uninstall-extension" in sys.argv:
    p.unlink()
else:
    raise SystemExit(2)
''')
            cli.chmod(0o700)
            package = root/"devlite.vsix"
            with ZipFile(package, 'w') as archive:
                archive.writestr("extension/package.json", json.dumps({
                    "publisher": "magatonca", "name": "devlite-studio-theme", "version": "1.0.0-rc.1"
                }))
            checksum = root/"checksum"
            checksum.write_text("0"*64+"  devlite.vsix\n")
            settings = root/"settings.json"
            original = b'{\n // unchanged\n "editor.fontSize": 18,\n}\n'
            settings.write_bytes(original)
            def run(action, *args):
                return subprocess.run([sys.executable, str(SCRIPT), action, '--code', str(cli),
                    '--state-dir', str(root/'state'), *map(str,args)], capture_output=True)
            args = ['--vsix', package, '--checksum', checksum, '--apply', settings]
            self.assertNotEqual(run('install', *args).returncode, 0)
            self.assertFalse(extension.exists())
            checksum.write_text(f'{installer.digest(package.read_bytes())}  devlite.vsix\n')
            self.assertEqual(run('install', *args).returncode, 0)
            updated = settings.read_bytes()
            self.assertEqual(run('install', *args).returncode, 0)
            self.assertEqual(settings.read_bytes(), updated)
            self.assertEqual(run('rollback').returncode, 0)
            self.assertEqual(settings.read_bytes(), original)
            self.assertFalse(extension.exists())
            self.assertEqual(run('install', *args).returncode, 0)
            settings.write_bytes(b'{}')
            self.assertNotEqual(run('rollback').returncode, 0)
            self.assertEqual(settings.read_bytes(), b'{}')
            self.assertFalse(extension.exists())
