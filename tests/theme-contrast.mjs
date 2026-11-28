function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function measureContrast({ colors, tokenColors, semanticTokenColors }) {
  const result = [];
  const add = (label, foreground, background, minimum = 4.5) => {
    result.push({ label, ratio: contrast(foreground, background), minimum });
  };
  const pair = (foreground, background, minimum) => {
    add(`${foreground} / ${background}`, colors[foreground], colors[background], minimum);
  };
  const primary = 7;
  pair('editor.foreground', 'editor.background', primary);
  pair('editor.foreground', 'editor.selectionBackground', primary);
  pair('terminal.foreground', 'terminal.background', primary);
  pair('sideBar.foreground', 'sideBar.background', primary);
  pair('titleBar.activeForeground', 'titleBar.activeBackground', primary);
  pair('statusBar.foreground', 'statusBar.background', primary);
  pair('editor.findMatchForeground', 'editor.findMatchBackground');
  pair('editorError.foreground', 'editor.background');
  pair('editorWarning.foreground', 'editor.background');
  pair('input.placeholderForeground', 'input.background');
  pair('activityBar.foreground', 'activityBar.background');
  pair('tab.activeForeground', 'tab.activeBackground');
  pair('list.activeSelectionForeground', 'list.activeSelectionBackground');
  pair('list.focusForeground', 'list.focusBackground');
  pair('quickInputList.focusForeground', 'quickInputList.focusBackground');
  pair('editorSuggestWidget.selectedForeground', 'editorSuggestWidget.selectedBackground');
  pair('menu.selectionForeground', 'menu.selectionBackground');
  pair('button.foreground', 'button.background');
  pair('terminal.selectionForeground', 'terminal.selectionBackground');
  for (const state of ['Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan',
    'BrightRed', 'BrightGreen', 'BrightYellow', 'BrightBlue', 'BrightMagenta', 'BrightCyan']) {
    pair(`terminal.ansi${state}`, 'terminal.background');
  }
  pair('focusBorder', 'input.background', 3);
  pair('focusBorder', 'quickInput.background', 3);
  pair('list.focusOutline', 'list.focusBackground', 3);
  pair('activityBar.activeBorder', 'activityBar.background', 3);
  pair('tab.activeBorderTop', 'tab.activeBackground', 3);

  if (colors['editor.background'] === '#F5F7FA') {
    pair('editorLineNumber.foreground', 'editor.background', 7);
    pair('editorLineNumber.activeForeground', 'editor.lineHighlightBackground', 7);
  }

  const editorSurfaces = ['editor.background', 'editor.lineHighlightBackground', 'editor.selectionBackground'];
  for (const surface of editorSurfaces) {
    for (const { name: rule, settings } of tokenColors) {
      add(`TextMate ${rule} / ${surface}`, settings.foreground, colors[surface]);
    }
    for (const [selector, style] of Object.entries(semanticTokenColors)) {
      if (typeof style === 'string') add(`semantic ${selector} / ${surface}`, style, colors[surface]);
    }
  }
  return result;
}
