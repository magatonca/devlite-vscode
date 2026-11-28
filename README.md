# DevLite Studio Theme

[![Marketplace version](https://vsmarketplacebadges.dev/version/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)
[![Marketplace installs](https://vsmarketplacebadges.dev/installs/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)
[![Marketplace rating](https://vsmarketplacebadges.dev/rating/magatonca.devlite-studio-theme.svg)](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme#review-details)
[![MIT license](https://img.shields.io/badge/license-MIT-blue)](https://github.com/magatonca/devlite-vscode/blob/main/LICENSE)
[![GitHub Actions validation](https://github.com/magatonca/devlite-vscode/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/magatonca/devlite-vscode/actions/workflows/ci.yml)

Designed for Developers. Built for Productivity.

An offline VS Code extension for the DevLite OS ecosystem. Version 1.0.0 provides two color themes and four independent file icon themes, with customization in English and Brazilian Portuguese.

- **DevLite Dark** uses deep blue surfaces and cyan focus accents.
- **DevLite Light** uses cool light surfaces and dark syntax colors.
- **DevLite Colorful**, **DevLite Minimal**, **DevLite Neon** and **DevLite Mono** cover 443 file, extension and language associations, plus open and closed icons for 32 named folders.

## Install and select themes

1. In desktop VS Code 1.90 or later, open **Extensions**, search for `@id:magatonca.devlite-studio-theme`, and select **Install**. You can also install from the terminal. [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme)

   ```sh
   code --install-extension magatonca.devlite-studio-theme
   ```

2. Use **Preferences: Color Theme** to choose Dark or Light, and **Preferences: File Icon Theme** to choose an icon pack independently.
3. **DevLite Studio: Open Customization** opens the graphical Studio. Use the DevLite Activity Bar icon for the quick summary and the button that opens the central editor tab, or **DevLite Studio: Open Native Theme Pickers** for the native shortcuts.

The Studio previews six visual profiles, the local icon gallery and **DevLite Product Icons**. Apply at User or Workspace scope and restore the last change at the same scope. The interface supports English and Brazilian Portuguese.

For offline installation, download the VSIX and SHA-256 from the [GitHub release](https://github.com/magatonca/devlite-vscode/releases/tag/v1.0.0) and follow the [installation guide](docs/installation.md).

**Validation scope.** Desktop integration was verified on Linux x86_64. Brazilian Portuguese received partial visual acceptance. Orca was configured in Portuguese, with full screen-reader validation unconfirmed. Windows and macOS have yet to complete validation.

## Local development

With Node.js 24 LTS (22 LTS also supported), run `npm ci` and `npm test`. Use `npm run generate:themes` or `npm run generate:icons` after editing the corresponding source. Press **F5** to open the Extension Development Host. Open `examples/devlite-preview.code-workspace` for editor and Explorer samples and `examples/preview/gallery.html` for the offline icon gallery.

Run `npm run package` to build the VSIX and `npm run test:vsix` to validate its contents.

[Português (Brasil)](README.pt-BR.md) · [MIT License](LICENSE)

[Install and uninstall](docs/installation.md) · [Studio guide](docs/studio.md) · [Development](docs/development.md) · [Troubleshooting](docs/troubleshooting.md) · [Future DevLite OS and DevLite Update integration](docs/devlite-integration.md)
