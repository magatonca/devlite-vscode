import { commands, l10n, window } from 'vscode';

export async function openCustomization(): Promise<void> {
  const colorTheme = l10n.t('Color Theme');
  const fileIcons = l10n.t('File Icon Theme');
  const choice = await window.showQuickPick([
    { label: colorTheme, command: 'workbench.action.selectTheme' },
    { label: fileIcons, command: 'workbench.action.selectIconTheme' }
  ], { placeHolder: l10n.t('Choose what to customize') });

  if (choice) {
    await commands.executeCommand(choice.command);
  }
}
