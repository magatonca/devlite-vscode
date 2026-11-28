# Visual Studio Marketplace

| Field | Published extension |
| --- | --- |
| Publisher | DevLite (`magatonca`) |
| Extension ID | `magatonca.devlite-studio-theme` |
| Name | DevLite Studio Theme |
| Slogan | Designed for Developers. Built for Productivity. |
| Category | Themes |
| Repository and support | [GitHub](https://github.com/magatonca/devlite-vscode) and [Issues](https://github.com/magatonca/devlite-vscode/issues) |
| License | MIT |
| Icon | `assets/brand/icon.png`, 128 × 128 |
| Banner and promotion | `assets/brand/banner.png` and `assets/brand/promo-light.png` |

The public Marketplace listing and installation by identifier were verified for version 1.0.0. [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=magatonca.devlite-studio-theme) · [Installation guide](installation.md)

## Manual release procedure after approval

1. Complete the [checklist](release-checklist.md) and obtain approval for the definitive build, GitHub release and Marketplace publication. Confirm repository ownership and publisher membership. Enable a private vulnerability reporting channel.
2. Select the approved release commit, check README rendering and HTTPS image links, confirm licensing, and build the approved numeric version with the pinned toolchain. Verify checksums and package contents independently.
3. In the Marketplace publisher management portal, choose **New extension**, choose Visual Studio Code and upload the verified VSIX. If the portal or organizational controls require a different flow, use the official approved signing or federated publishing procedure. Avoid relying on retired global PATs.
4. After review, verify the live listing, install from the listing into an isolated profile, check the published version, and attach the same package and checksum to the approved GitHub release. If validation fails, stop the rollout and use Marketplace management to remove the affected listing/version as permitted.
