import { ansiNames } from './palettes.mjs';
import { overlays, workbench } from './workbench.mjs';
import { semantic, textMate } from './syntax.mjs';

export function renderTheme(palette) {
  const { id, name, type, colors: roles, ansi } = palette;
  const color = (role) => {
    if (!/^#[0-9A-F]{6}$/.test(roles[role] ?? '')) throw new Error(`Invalid color role: ${id}/${role}`);
    return roles[role];
  };
  const colors = {};
  const set = (key, value) => {
    if (Object.hasOwn(colors, key)) throw new Error(`Duplicate workbench color: ${key}`);
    colors[key] = value;
  };

  for (const [role, keys] of Object.entries(workbench)) {
    for (const key of keys) set(key, color(role));
  }
  for (const [key, [role, alpha]] of Object.entries(overlays)) set(key, color(role) + alpha);
  for (const [index, label] of ansiNames.entries()) set(`terminal.ansi${label}`, ansi[index]);

  for (const [key, value] of Object.entries(palette.workbenchOverrides ?? {})) {
    if (!Object.hasOwn(colors, key) || !/^#[0-9A-F]{6}$/.test(value)) {
      throw new Error(`Invalid workbench override: ${id}/${key}`);
    }
    colors[key] = value;
  }

  const theme = {
    name, type, semanticHighlighting: true, colors,
    tokenColors: textMate.map(([name, role, scopes, fontStyle]) => ({
      name,
      scope: scopes.split(' '),
      settings: { foreground: color(role), ...(fontStyle && { fontStyle }) }
    })),
    semanticTokenColors: Object.fromEntries(Object.entries(semantic).map(([selector, rule]) =>
      [selector, typeof rule === 'string' ? color(rule) : rule]))
  };
  return JSON.stringify(theme, null, 2) + '\n';
}
