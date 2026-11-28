export const workbench = {
  background: [
    'editor.background', 'editorGutter.background', 'terminal.background', 'panel.background',
    'tab.activeBackground', 'breadcrumb.background', 'editorStickyScroll.background',
    'peekViewEditor.background', 'minimap.background', 'editorOverviewRuler.background',
    'outputView.background', 'outputViewStickyScroll.background'
  ],
  sidebar: [
    'sideBar.background', 'sideBarSectionHeader.background', 'statusBar.background',
    'statusBar.noFolderBackground', 'titleBar.activeBackground', 'titleBar.inactiveBackground',
    'editorGroupHeader.tabsBackground', 'tab.inactiveBackground', 'panelSectionHeader.background',
    'peekViewTitle.background', 'peekViewResult.background', 'debugToolBar.background',
    'inlineChat.background', 'chat.requestBackground'
  ],
  activity: ['activityBar.background', 'editorGroup.emptyBackground'],
  raised: [
    'editor.lineHighlightBackground', 'input.background', 'dropdown.background',
    'menu.background', 'quickInput.background', 'editorWidget.background',
    'editorSuggestWidget.background', 'editorHoverWidget.background', 'notifications.background',
    'notificationCenterHeader.background', 'settings.textInputBackground',
    'settings.numberInputBackground', 'settings.checkboxBackground',
    'welcomePage.tileBackground', 'notebook.cellEditorBackground', 'editorInlayHint.background',
    'badge.background', 'keybindingLabel.background'
  ],
  foreground: [
    'foreground', 'editor.foreground', 'activityBar.foreground',
    'sideBar.foreground', 'sideBarTitle.foreground', 'sideBarSectionHeader.foreground',
    'statusBar.foreground', 'statusBar.noFolderForeground', 'titleBar.activeForeground', 'chat.avatarForeground',
    'tab.activeForeground', 'tab.selectedForeground', 'breadcrumb.activeSelectionForeground',
    'breadcrumb.focusForeground', 'terminal.foreground', 'terminal.selectionForeground',
    'quickInput.foreground', 'quickInputList.focusForeground', 'menu.foreground',
    'menu.selectionForeground', 'dropdown.foreground', 'input.foreground', 'list.activeSelectionForeground',
    'list.inactiveSelectionForeground', 'list.focusForeground', 'list.hoverForeground',
    'editorWidget.foreground', 'editorSuggestWidget.foreground', 'editorSuggestWidget.selectedForeground',
    'editorHoverWidget.foreground', 'notifications.foreground', 'notificationCenterHeader.foreground',
    'settings.headerForeground', 'settings.textInputForeground', 'settings.numberInputForeground',
    'settings.dropdownForeground', 'settings.checkboxForeground', 'peekViewTitleLabel.foreground',
    'peekViewResult.selectionForeground', 'badge.foreground', 'keybindingLabel.foreground',
    'chat.slashCommandForeground', 'debugTokenExpression.value', 'editor.findMatchForeground'
  ],
  muted: [
    'descriptionForeground', 'editorLineNumber.foreground', 'tab.inactiveForeground',
    'titleBar.inactiveForeground', 'activityBar.inactiveForeground', 'breadcrumb.foreground',
    'input.placeholderForeground', 'panelTitle.inactiveForeground', 'peekViewTitleDescription.foreground',
    'peekViewResult.fileForeground', 'peekViewResult.lineForeground', 'editorInlayHint.foreground',
    'editorInlayHint.typeForeground', 'editorInlayHint.parameterForeground', 'gitDecoration.ignoredResourceForeground',
    'editorCodeLens.foreground', 'debugConsole.sourceForeground', 'search.resultsInfoForeground',
    'editorGhostText.foreground', 'testing.iconSkipped', 'debugTokenExpression.name'
  ],
  accent: [
    'focusBorder', 'activityBar.activeBorder', 'tab.activeBorderTop',
    'tab.unfocusedActiveBorderTop', 'editorCursor.foreground', 'editorLineNumber.activeForeground',
    'panelTitle.activeBorder', 'panelTitle.activeForeground', 'list.focusOutline',
    'list.inactiveFocusOutline', 'list.highlightForeground', 'list.focusHighlightForeground',
    'editorSuggestWidget.highlightForeground', 'editorSuggestWidget.focusHighlightForeground',
    'editor.findMatchBorder', 'terminalCursor.foreground', 'notebook.focusedCellBorder',
    'notebook.focusedEditorBorder', 'settings.modifiedItemIndicator', 'progressBar.background',
    'settings.focusedRowBorder', 'inlineChat.border', 'button.background',
    'terminal.tab.activeBorder', 'debugIcon.pauseForeground',
    'activityBarBadge.background'
  ],
  onAccent: ['button.foreground', 'activityBarBadge.foreground'],
  link: [
    'textLink.foreground', 'textLink.activeForeground', 'pickerGroup.foreground',
    'debugIcon.startForeground', 'debugIcon.continueForeground', 'symbolIcon.functionForeground',
    'symbolIcon.methodForeground', 'terminalCommandDecoration.defaultBackground'
  ],
  selection: [
    'selection.background', 'editor.selectionBackground', 'terminal.selectionBackground',
    'list.activeSelectionBackground', 'list.focusBackground', 'quickInputList.focusBackground',
    'menu.selectionBackground', 'editorSuggestWidget.selectedBackground', 'peekViewResult.selectionBackground',
    'notebook.selectedCellBackground', 'chat.slashCommandBackground', 'settings.focusedRowBackground',
    'chat.avatarBackground'
  ],
  inactiveSelection: ['editor.inactiveSelectionBackground', 'list.inactiveSelectionBackground'],
  hover: [
    'list.hoverBackground', 'toolbar.hoverBackground', 'statusBarItem.hoverBackground',
    'welcomePage.tileHoverBackground', 'editorStickyScrollHover.background', 'settings.rowHoverBackground'
  ],
  border: [
    'sideBar.border', 'sideBarSectionHeader.border', 'activityBar.border', 'titleBar.border',
    'statusBar.border', 'tab.border', 'editorGroup.border', 'panel.border', 'panelSection.border',
    'menu.border', 'menu.separatorBackground', 'notifications.border', 'editorWidget.border',
    'editorSuggestWidget.border', 'editorHoverWidget.border', 'terminal.border', 'notebook.cellBorderColor',
    'editorStickyScroll.border', 'editorOverviewRuler.border', 'chat.requestBorder',
    'pickerGroup.border', 'settings.headerBorder', 'settings.dropdownListBorder'
  ],
  outline: [
    'input.border', 'dropdown.border', 'settings.textInputBorder', 'settings.numberInputBorder',
    'settings.dropdownBorder', 'settings.checkboxBorder', 'peekView.border', 'editorIndentGuide.activeBackground1',
    'menu.selectionBorder', 'editorBracketMatch.border', 'keybindingLabel.border', 'editor.findMatchHighlightBorder'
  ],
  match: ['editor.findMatchBackground'],
  error: [
    'errorForeground', 'editorError.foreground', 'problemsErrorIcon.foreground', 'notificationsErrorIcon.foreground',
    'gitDecoration.deletedResourceForeground', 'gitDecoration.conflictingResourceForeground',
    'debugIcon.breakpointForeground', 'debugConsole.errorForeground', 'testing.iconFailed',
    'testing.iconErrored', 'editorBracketHighlight.unexpectedBracket.foreground', 'inputValidation.errorBorder',
    'debugIcon.stopForeground', 'debugTokenExpression.error', 'terminalCommandDecoration.errorBackground',
    'mergeEditor.conflict.unhandledFocused.border', 'testing.message.error.decorationForeground'
  ],
  warning: [
    'editorWarning.foreground', 'problemsWarningIcon.foreground', 'notificationsWarningIcon.foreground',
    'gitDecoration.modifiedResourceForeground', 'debugConsole.warningForeground',
    'testing.iconQueued', 'inputValidation.warningBorder', 'editorBracketHighlight.foreground4'
  ],
  info: [
    'editorInfo.foreground', 'notificationsInfoIcon.foreground', 'debugConsole.infoForeground',
    'inputValidation.infoBorder', 'editorBracketHighlight.foreground1', 'problemsInfoIcon.foreground'
  ],
  string: [
    'gitDecoration.addedResourceForeground', 'gitDecoration.untrackedResourceForeground',
    'testing.iconPassed', 'editorBracketHighlight.foreground2', 'debugTokenExpression.string',
    'terminalCommandDecoration.successBackground', 'symbolIcon.stringForeground', 'testing.runAction'
  ],
  keyword: ['editorBracketHighlight.foreground3', 'symbolIcon.keywordForeground', 'debugTokenExpression.boolean'],
  number: ['editorBracketHighlight.foreground5', 'symbolIcon.numberForeground', 'debugTokenExpression.number'],
  type: ['editorBracketHighlight.foreground6', 'symbolIcon.classForeground', 'symbolIcon.interfaceForeground', 'mergeEditor.conflict.handledFocused.border']
};

// Composited decorations leave syntax visible underneath.
export const overlays = {
  'editor.findMatchHighlightBackground': ['warning', '28'],
  'peekViewEditor.matchHighlightBackground': ['warning', '28'],
  'peekViewResult.matchHighlightBackground': ['warning', '28'],
  'editor.selectionHighlightBackground': ['accent', '22'],
  'editor.wordHighlightBackground': ['accent', '20'],
  'editorBracketMatch.background': ['accent', '19'],
  'editorIndentGuide.background1': ['outline', '58'],
  'minimap.selectionHighlight': ['accent', '99'],
  'minimap.findMatchHighlight': ['warning', 'AA'],
  'minimap.errorHighlight': ['error', 'DD'],
  'scrollbarSlider.background': ['outline', '66'],
  'scrollbarSlider.hoverBackground': ['outline', '99'],
  'scrollbarSlider.activeBackground': ['outline', 'CC'],
  'diffEditor.insertedLineBackground': ['string', '14'],
  'diffEditor.removedLineBackground': ['error', '14'],
  'diffEditor.insertedTextBackground': ['string', '26'],
  'diffEditor.removedTextBackground': ['error', '26'],
  'editorGutter.addedBackground': ['string', 'EE'],
  'editorGutter.modifiedBackground': ['info', 'EE'],
  'editorGutter.deletedBackground': ['error', 'EE'],
  'merge.currentHeaderBackground': ['accent', '32'],
  'merge.incomingHeaderBackground': ['type', '32'],
  'merge.currentContentBackground': ['accent', '19'],
  'merge.incomingContentBackground': ['type', '19'],
  'mergeEditor.change.background': ['string', '19'],
  'mergeEditor.change.word.background': ['string', '29'],
  'editor.stackFrameHighlightBackground': ['warning', '20'],
  'editor.focusedStackFrameHighlightBackground': ['string', '20']
};
