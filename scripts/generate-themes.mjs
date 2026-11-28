import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { palettes } from '../themes/source/palettes.mjs';
import { renderTheme } from '../themes/source/render-theme.mjs';

const output = new URL('../themes/generated/', import.meta.url);
const check = process.argv.includes('--check');
if (!check) mkdirSync(output, { recursive: true });

for (const palette of palettes) {
  const file = new URL(`devlite-${palette.id}-color-theme.json`, output);
  const content = renderTheme(palette);
  if (check) {
    if (readFileSync(file, 'utf8') !== content) throw new Error(`Regenerate ${file.pathname} with npm run generate:themes`);
  } else {
    writeFileSync(file, content);
  }
}
