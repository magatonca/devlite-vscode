# Install and use

DevLite Studio Theme requires desktop VS Code 1.90 or later. Node.js, Python and an internet connection are unnecessary when installing from a local VSIX.

1. Obtain the VSIX and its SHA-256 sidecar from the same trusted release channel. On Linux, from the artifact directory run `sha256sum -c devlite-studio-theme-1.0.0.vsix.sha256`. On Windows compare `Get-FileHash <file> -Algorithm SHA256` with the sidecar. On macOS use `shasum -a 256 <file>`.
2. In VS Code open the Command Palette and run **Extensions: Install from VSIX...**. Pick the verified file. The CLI alternative is `code --install-extension <file>`.
3. Open **DevLite Studio: Open Customization** or the DevLite Activity Bar icon. Pick a visual combination and apply it to User or Workspace. The native theme commands are also available under **DevLite Studio: Open Native Theme Pickers**.
4. Before uninstalling, restore the last changes in each scope if desired, or select the previous themes using the native selectors. Then uninstall via the Extensions view or run `code --uninstall-extension magatonca.devlite-studio-theme`.

The Studio updates only the three appearance preferences selected by the user. It operates offline and sends no telemetry of its own. VS Code manages its own telemetry separately. [Customization and manual testing](studio.md) · [Troubleshooting](troubleshooting.md)
