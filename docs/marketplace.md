# Marketplace preparation

| Field | Candidate |
| --- | --- |
| Publisher requested | `magatonca` |
| Extension ID | `magatonca.devlite-studio-theme` |
| Name | DevLite Studio Theme |
| Slogan | Designed for Developers. Built for Productivity. |
| Category | Themes |
| Repository and support | `magatonca/devlite-vscode` and its future Issues page |
| License | MIT |
| Icon | `assets/brand/icon.png`, 128 × 128 |
| Banner and promotion | `assets/brand/banner.png` and `assets/brand/promo-light.png` |

The local VSIX uses the definitive numeric version `1.0.0`. Marketplace publication requires separate authorization. The public publisher lookup did not establish that the ID is available or owned. Confirm it in the publisher management portal with an authorized account when publication is approved. The designated repository and support links also require activation and verification. [Marketplace publishing requirements](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)

## Manual release procedure after approval

1. Complete the [checklist](release-checklist.md) and obtain approval for the definitive build, GitHub release and Marketplace publication. Confirm repository ownership and publisher membership. Enable a private vulnerability reporting channel.
2. Select the approved release commit, check README rendering and HTTPS image links, confirm licensing, and build the approved numeric version with the pinned toolchain. Verify checksums and package contents independently.
3. In the Marketplace publisher management portal, choose **New extension**, choose Visual Studio Code and upload the verified VSIX. If the portal or organizational controls require a different flow, use the official approved signing or federated publishing procedure. Avoid relying on retired global PATs.
4. After review, verify the live listing, install from the listing into an isolated profile, check the published version, and attach the same package and checksum to the approved GitHub release. If validation fails, stop the rollout and use Marketplace management to remove the affected listing/version as permitted.
