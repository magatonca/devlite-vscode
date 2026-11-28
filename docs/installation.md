# Install and use

DevLite Studio Theme requires desktop VS Code 1.90 or later. Node.js, Python and an internet connection are unnecessary when installing from a local VSIX.

## Install from the Marketplace

In the VS Code **Extensions** view, search for `@id:magatonca.devlite-studio-theme` and select **Install**. The public listing displays DevLite as the publisher. [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)

```sh
code --install-extension magatonca.devlite-studio-theme
code --list-extensions --show-versions
```

The second command lists the installed version. For this release, look for `magatonca.devlite-studio-theme@1.0.0`.

## Install offline

1. Obtain the [VSIX and its SHA-256 sidecar from the GitHub release](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0). Use the files from the same trusted release channel. On Linux, from the artifact directory run `sha256sum -c devlite-studio-theme-1.0.0.vsix.sha256`. On Windows compare `Get-FileHash <file> -Algorithm SHA256` with the sidecar. On macOS use `shasum -a 256 <file>`.
2. In VS Code open the Command Palette and run **Extensions: Install from VSIX...**. Pick the verified file. The CLI alternative is `code --install-extension <file>`.

## First use and uninstall

1. Open **DevLite Studio: Open Customization** or the DevLite Activity Bar icon. Pick a visual combination and apply it to User or Workspace. The native theme commands are also available under **DevLite Studio: Open Native Theme Pickers**.
2. Before uninstalling, restore the last changes in each scope if desired, or select the previous themes using the native selectors. Then uninstall via the Extensions view or run `code --uninstall-extension magatonca.devlite-studio-theme`.

The Studio updates only the three appearance preferences selected by the user. It operates offline and sends no telemetry of its own. VS Code manages its own telemetry separately. [Customization and manual testing](studio.md) · [Troubleshooting](troubleshooting.md)
