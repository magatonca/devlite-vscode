import { files, folders } from './catalog.mjs';
import { glyphs } from './glyphs.mjs';
import { colorfulPaths } from './colorful.mjs';
import { iconStyles } from './styles.mjs';

const document = 'M3.5 1.5h5.8l3.2 3.2v9.8h-9z';
const openFolderFront = 'M1 14l2-6.5h12l-1.7 6.5z';
const fileFrames = {
  full: document + 'm5.8 0v3.2h3.2',
  corner: 'M3 4V2h2m5 0h1l2 2v1M3 11v3h3m4 0h3v-3',
  signal: 'M3.2 4.5V1.5H9l3.8 3.8v9.2H3.2V7.5M9 1.5v3.8h3.8'
};
const folderFrames = {
  closed: 'M1 4h5l1.5 1.5H15V14H1z',
  open: 'M1 14V4h5l1.5 1.5h5.7v2' + openFolderFront
};

const folderEntries = {
  folder: ['', 'neutral'], root: ['workspace', 'cyan'], ...folders
};

function makeDrawings() {
  const drawings = {};
  for (const [id, [glyph, tone]] of Object.entries(files)) {
    drawings[id] = { kind: 'file', glyph, tone };
  }
  for (const [id, [glyph, tone]] of Object.entries(folderEntries)) {
    const suffix = id.replace(/^\./, 'dot-');
    for (const state of ['closed', 'open']) {
      drawings[`folder-${suffix}-${state}`] = { kind: state, glyph, tone };
    }
  }
  return drawings;
}

export const drawings = makeDrawings();

function silhouette(drawing, framing) {
  const { kind, glyph } = drawing;
  if (kind === 'file') return { frame: fileFrames[framing], mark: glyphs[glyph], x: 5, y: 6.5, scale: 1 };
  return { frame: folderFrames[kind], mark: glyphs[glyph], x: 6, y: 8.5, scale: 0.7 };
}

export function geometryKey(drawing, framing = 'full') {
  return JSON.stringify(silhouette(drawing, framing));
}

export function renderSvg(drawing, style, surface, customPath) {
  const { frame, mark, x, y, scale } = silhouette(drawing, style.framing);
  const colors = style[surface];
  const color = colors[drawing.tone] ?? colors.neutral;
  if (customPath) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="${customPath}"/></svg>\n`;
  }
  const fillOutline = { file: document, closed: folderFrames.closed, open: openFolderFront }[drawing.kind];
  const fill = style.fill
    ? `<path fill="${color}" fill-opacity="${style.fill}" stroke="none" d="${fillOutline}"/>`
    : '';
  const glyph = mark
    ? `<path stroke-width="${scale === 1 ? style.weight : 1.5}" transform="translate(${x} ${y}) scale(${scale})" d="${mark}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="${color}" stroke-width="${style.weight}" stroke-linecap="round" stroke-linejoin="round">${fill}<path d="${frame}"/>${glyph}</svg>\n`;
}

const words = (list) => list ? list.split(' ') : [];

function associations(surface) {
  const suffix = surface === 'light' ? '-light' : '';
  const idWithSurface = (id) => id + suffix;
  const result = {
    file: idWithSurface('file'),
    folder: idWithSurface('folder-folder-closed'),
    folderExpanded: idWithSurface('folder-folder-open'),
    rootFolder: idWithSurface('folder-root-closed'),
    rootFolderExpanded: idWithSurface('folder-root-open'),
    folderNames: {},
    folderNamesExpanded: {},
    fileExtensions: {},
    fileNames: {},
    languageIds: {}
  };
  for (const [id, [, , extensions, names, languages]] of Object.entries(files)) {
    for (const [field, keys] of [['fileExtensions', extensions], ['fileNames', names], ['languageIds', languages]]) {
      for (const key of words(keys)) {
        if (Object.hasOwn(result[field], key)) throw new Error(`Duplicate ${field} association: ${key}`);
        result[field][key] = idWithSurface(id);
      }
    }
  }
  for (const name of Object.keys(folders)) {
    const folderId = `folder-${name.replace(/^\./, 'dot-')}`;
    result.folderNames[name] = idWithSurface(`${folderId}-closed`);
    result.folderNamesExpanded[name] = idWithSurface(`${folderId}-open`);
  }
  return result;
}

export function renderIconPack(id) {
  const style = iconStyles[id];
  const iconDefinitions = {};
  const assets = new Map();
  for (const surface of ['dark', 'light']) {
    // Identical files within a style and surface share one SVG.
    const unique = new Map();
    for (const [icon, drawing] of Object.entries(drawings)) {
      const content = renderSvg(drawing, style, surface, id === 'colorful' ? colorfulPaths[icon] : undefined);
      if (!unique.has(content)) {
        const path = `icons/generated/${id}/${surface}/${icon}.svg`;
        unique.set(content, path);
        assets.set(path, content);
      }
      iconDefinitions[icon + (surface === 'light' ? '-light' : '')] = {
        iconPath: '../' + unique.get(content)
      };
    }
  }
  const theme = { iconDefinitions, ...associations('dark'), light: associations('light') };
  return { theme, assets };
}
