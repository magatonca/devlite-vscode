export const ansiNames = [
  'Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White',
  'BrightBlack', 'BrightRed', 'BrightGreen', 'BrightYellow',
  'BrightBlue', 'BrightMagenta', 'BrightCyan', 'BrightWhite'
];

export const palettes = [
  {
    id: 'dark', name: 'DevLite Dark', type: 'dark', uiTheme: 'vs-dark',
    colors: {
      background: '#0D1117', sidebar: '#111827', activity: '#090E15', raised: '#151E2A',
      selection: '#1A3043', inactiveSelection: '#182635', hover: '#182534',
      foreground: '#D8DEE9', muted: '#A0AEC0', comment: '#8999AD',
      accent: '#00B4D8', link: '#61AFEF', fn: '#61AFEF', string: '#98C379',
      keyword: '#C987E0', variable: '#E5C07B', error: '#EF818A', warning: '#E5C07B',
      type: '#62CFBA', number: '#F4AB80', info: '#61AFEF', onAccent: '#081319',
      border: '#344256', outline: '#63768E', match: '#342C1D'
    },
    ansi: [
      '#101722', '#E06C75', '#98C379', '#E5C07B', '#61AFEF', '#C678DD', '#56C3CB', '#CBD5E1',
      '#8999AD', '#FFA0A8', '#BCE690', '#FFE3A0', '#91D2FF', '#E6A8FA', '#90E5EB', '#F5F8FD'
    ]
  },
  {
    id: 'light', name: 'DevLite Light', type: 'light', uiTheme: 'vs',
    workbenchOverrides: {
      'editorLineNumber.foreground': '#354963',
      'editorLineNumber.activeForeground': '#004F7D'
    },
    colors: {
      background: '#F5F7FA', sidebar: '#E8EDF3', activity: '#DCE4ED', raised: '#FFFFFF',
      selection: '#D4E6F5', inactiveSelection: '#DFE7EF', hover: '#DFE9F3',
      foreground: '#1F2937', muted: '#425571', comment: '#495B73',
      accent: '#00679E', link: '#075C90', fn: '#075C90', string: '#166534',
      keyword: '#7E22CE', variable: '#92400E', error: '#B91C1C', warning: '#805000',
      type: '#0D675B', number: '#943950', info: '#075C90', onAccent: '#FFFFFF',
      border: '#A5B6CA', outline: '#6A7F97', match: '#F4E6C3'
    },
    ansi: [
      '#172031', '#8D1F2B', '#16522E', '#684100', '#174E85', '#63228D', '#06525A', '#DFE7EF',
      '#5D6E85', '#BD253C', '#20763E', '#916000', '#236CAE', '#893AAF', '#077786', '#FFFFFF'
    ]
  }
];
