# Troubleshooting

| Symptom | Check |
| --- | --- |
| Snap refuses to start | Try a working desktop instance, or extract the official VS Code archive and use a separate user-data and extensions directory. Keep the Electron sandbox enabled. |
| Theme selection did not change the editor | Check whether Workspace or automatic color-scheme preferences take precedence over the selected scope. |
| Workspace scope is unavailable | Open a folder or workspace. A window with only a loose file has no workspace target. |
| Restore skipped an item | A value changed outside the Studio after the last application. Check the settings at the original scope before changing it again. |
| Product icon still looks native | The extension overrides 19 selected IDs. VS Code supplies the remaining icons. |
| Gallery fails to open | Verify the VSIX checksum and reinstall if the file is incomplete. Open the Studio from the Activity Bar and inspect Webview errors in VS Code developer tools. |
