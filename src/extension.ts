import { commands, window, type ExtensionContext } from 'vscode';
import { openCustomization } from './commands/openCustomization';
import { StudioProvider, viewId } from './webview/studio';

export function activate(context: ExtensionContext): void {
  const studio = new StudioProvider(context);
  context.subscriptions.push(
    window.registerWebviewViewProvider(viewId, studio),
    commands.registerCommand('devliteStudio.openCustomization', () => studio.open()),
    commands.registerCommand('devliteStudio.openNativePickers', openCustomization)
  );
}
