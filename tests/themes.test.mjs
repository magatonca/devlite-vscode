import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ansiNames, palettes } from '../themes/source/palettes.mjs';
import { renderTheme } from '../themes/source/render-theme.mjs';
import { measureContrast } from './theme-contrast.mjs';

const readJSON = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const manifest = readJSON('../package.json');
const themes = manifest.contributes.themes.map(({ path }) => readJSON(`../${path}`));

test('registers the two official theme labels and compatible base types', () => {
  assert.deepEqual(manifest.contributes.themes.map(({ label, uiTheme }) => [label, uiTheme]), [
    ['DevLite Dark', 'vs-dark'], ['DevLite Light', 'vs']
  ]);
  assert.deepEqual(themes.map(({ type }) => type), ['dark', 'light']);
});

test('generated JSON matches a fresh deterministic render', () => {
  for (const [index, palette] of palettes.entries()) {
    const { path } = manifest.contributes.themes[index];
    const generated = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.equal(renderTheme(palette), generated);
    assert.equal(renderTheme(palette), generated);
  }
});

test('each palette defines the same roles and sixteen distinct ANSI colors', () => {
  for (const [index, palette] of palettes.entries()) {
    assert.deepEqual(Object.keys(palette.colors), Object.keys(palettes[0].colors));
    for (const hex of [...Object.values(palette.colors), ...palette.ansi]) assert.match(hex, /^#[0-9A-F]{6}$/);
    const { colors } = themes[index];
    assert.equal(colors['editor.background'], palette.colors.background);
    assert.equal(colors['editor.foreground'], palette.colors.foreground);
    assert.equal(palette.ansi.length, 16);
    assert.equal(new Set(palette.ansi).size, 16);
    assert.deepEqual(ansiNames.map((name) => colors[`terminal.ansi${name}`]), palette.ansi);
  }
});

test('TextMate rules and semantic selectors are complete and use valid colors', () => {
  for (const theme of themes) {
    assert.equal(theme.semanticHighlighting, true);
    assert.equal(new Set(theme.tokenColors.map(({ name }) => name)).size, theme.tokenColors.length);
    for (const { scope, settings } of theme.tokenColors) {
      assert.ok(scope.length && scope.every(Boolean));
      assert.match(settings.foreground, /^#[0-9A-F]{6}$/);
    }
    for (const selector of ['comment', 'function', 'method', 'interface', 'class', 'parameter',
      'type', 'variable', 'namespace', 'decorator', 'operator', 'keyword', 'regexp', 'string']) {
      assert.match(theme.semanticTokenColors[selector], /^#[0-9A-F]{6}$/);
    }
    for (const color of Object.values(theme.semanticTokenColors).filter((style) => typeof style === 'string')) {
      assert.match(color, /^#[0-9A-F]{6}$/);
    }
    assert.deepEqual(theme.semanticTokenColors['*.deprecated'], { strikethrough: true });
  }
});

test('editor, syntax, selections and focus meet their WCAG contrast thresholds', () => {
  for (const theme of themes) {
    for (const { label, ratio, minimum } of measureContrast(theme)) {
      assert.ok(ratio >= minimum, `${theme.name}: ${label} ${ratio.toFixed(3)} < ${minimum}`);
    }
  }
});
