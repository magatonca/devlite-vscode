import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderIconPack } from '../icons/source/render-icons.mjs';
import { iconStyles } from '../icons/source/styles.mjs';
import { files, folders } from '../icons/source/catalog.mjs';

import { galleryCategories, galleryNames } from './gallery-catalog.mjs';

const categories = Object.fromEntries(Object.entries(galleryCategories).map(([id, [label]]) => [id, label]));
const categoryByIcon = new Map();
for (const [category, [, icons]] of Object.entries(galleryCategories)) {
  for (const icon of icons.split(' ').filter(Boolean)) {
    if (categoryByIcon.has(icon) || !Object.hasOwn(files, icon)) throw new Error(`Invalid gallery category: ${icon}`);
    categoryByIcon.set(icon, category);
  }
}
if (categoryByIcon.size !== Object.keys(files).length) throw new Error('Gallery categories must cover every file icon');

const check = process.argv.includes('--check');
const root = new URL('../', import.meta.url);
const gallery = [];

function save(path, content) {
  const file = new URL(path, root);
  if (check) {
    if (readFileSync(file, 'utf8') !== content) throw new Error(`Regenerate ${path} with npm run generate:icons`);
  } else {
    mkdirSync(dirname(fileURLToPath(file)), { recursive: true });
    writeFileSync(file, content);
  }
}

for (const [id, style] of Object.entries(iconStyles)) {
  const { theme, assets } = renderIconPack(id);
  for (const [path, contents] of assets) save(path, contents);
  save(`icon-themes/devlite-${id}-icon-theme.json`, JSON.stringify(theme, null, 2) + '\n');
  const iconPath = (definition) => '../' + theme.iconDefinitions[definition].iconPath;
  const pair = (definition) => [iconPath(definition), iconPath(definition + '-light')];
  gallery.push({
    name: `DevLite ${style.label}`,
    entries: [
      ...Object.entries(files).map(([id, [, , extensions, names, languages]]) => ({
        id, category: categoryByIcon.get(id),
        name: galleryNames[id] ?? id.charAt(0).toUpperCase() + id.slice(1),
        icons: [pair(id)],
        associations: [extensions, names, languages].map((keys) => keys ? keys.split(' ') : [])
      })),
      ...['folder', 'root', ...Object.keys(folders)].map((name) => {
        const id = `folder-${name.replace(/^\./, 'dot-')}`;
        return {
          id, category: 'folders', name: galleryNames[name] ?? name,
          icons: [pair(`${id}-closed`), pair(`${id}-open`)],
          associations: [[], Object.hasOwn(folders, name) ? [name] : [], []]
        };
      })
    ]
  });
}
save('media/gallery-data.js', `window.devliteGallery = ${JSON.stringify({ categories, packs: gallery })};\n`);
