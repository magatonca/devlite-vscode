# Development

Use Node.js 24 LTS with `nvm use` if available. Node.js 22 LTS is also supported for development. These versions run the build, tests and VSCE. The extension runs in the Extension Host supplied by desktop VS Code and keeps its minimum API version at 1.90.0. [Node.js releases](https://nodejs.org/en/about/previous-releases)

```sh
npm ci --ignore-scripts
npm run check:generated
npm test
npm run package
npm run test:vsix
npm run release:metadata
```

Use `npm run generate:themes` and `npm run generate:icons` when editing their sources. For the WOFF, make a local Python virtual environment, install `fonttools==4.63.0` and run `python scripts/generate-product-icons.py --check`. Change to generation mode without `--check` only after editing the outlines.

For desktop integration, use `npm run test:integration -- 1.90.0` or replace the version with `stable`. Optionally pass the exact portable executable path and locale after the version. On headless Linux use `xvfb-run -a`. The runner uses test-electron for portable distributions and launches with the Electron sandbox enabled. Each invocation creates dedicated user, extension, cache and workspace directories. Windows and macOS build validation are configured in CI. The desktop test runner is exercised on Linux.

The release artifact workflow validates tags against the manifest version and uploads workflow artifacts only. Review its output before sharing a package. [Release checklist](release-checklist.md)
