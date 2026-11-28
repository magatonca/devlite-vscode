import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { iconStyles } from '../icons/source/styles.mjs';
import { drawings, geometryKey, renderIconPack } from '../icons/source/render-icons.mjs';
import { palettes } from '../themes/source/palettes.mjs';
import { contrast } from './theme-contrast.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const manifest = JSON.parse(read('package.json'));
const packs = Object.keys(iconStyles).map((id) => ({ id, ...renderIconPack(id) }));

test('registers four independent native icon themes in the manifest', () => {
  assert.deepEqual(manifest.contributes.iconThemes.map(({ id, label }) => [id, label]), [
    ['devlite-colorful', 'DevLite Colorful'], ['devlite-minimal', 'DevLite Minimal'],
    ['devlite-neon', 'DevLite Neon'], ['devlite-mono', 'DevLite Mono']
  ]);
});

test('committed icon descriptors and SVGs match a fresh deterministic render', () => {
  const names = [];
  for (const [index, { id, theme, assets }] of packs.entries()) {
    const contribution = manifest.contributes.iconThemes[index];
    assert.equal(read(contribution.path), JSON.stringify(theme, null, 2) + '\n');
    assert.deepEqual([...renderIconPack(id).assets], [...assets]);
    for (const [path, contents] of assets) {
      assert.equal(read(path), contents);
      names.push(path.slice('icons/generated/'.length));
    }
  }
  const disk = readdirSync(new URL('icons/generated/', root), { recursive: true })
    .filter((path) => path.endsWith('.svg')).map((path) => path.replaceAll('\\', '/'));
  assert.deepEqual(disk.sort(), names.sort());
});

test('SVG artwork uses only local 16px path drawings', () => {
  assert.equal(new Set(Object.values(drawings).map((drawing) => geometryKey(drawing))).size >= 100, true);
  for (const { assets } of packs) {
    for (const [path, contents] of assets) {
      assert.match(contents, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 16 16"[^<>]*>(?:<path [^<>]+\/>)+<\/svg>\n$/);
      assert.doesNotMatch(contents.replace('http://www.w3.org/2000/svg', ''),
        /https?:|<script|<image|<foreignObject|(?:href|style|on\w+)\s*=|url\(/i, path);
      assert.ok(Buffer.byteLength(contents) < 600, path);
    }
  }
});

test('every pack covers extensions, exact names and languages through equivalent light overrides', () => {
  const known = {
    fileExtensions: { tsx: 'react', 'blade.php': 'laravel', fdb: 'firebird', appimage: 'appImage', 'd.ts': 'typescript' },
    fileNames: { 'package.json': 'npm', 'docker-compose.yml': 'compose', 'redis.conf': 'redis', 'angular.json': 'angular', 'makefile': 'make', 'config/bundles.php': 'symfony' },
    languageIds: { shellscript: 'shell', jsonc: 'json', python: 'python' }
  };
  for (const { theme } of packs) {
    let count = 0;
    for (const [field, representatives] of Object.entries(known)) {
      const pairs = Object.entries(theme[field]);
      count += pairs.length;
      assert.deepEqual(theme.light[field], Object.fromEntries(pairs.map(([key, id]) => [key, id + '-light'])));
      for (const [key, id] of pairs) {
        assert.equal(key, key.toLowerCase());
        assert.ok(theme.iconDefinitions[id]);
        assert.ok(theme.iconDefinitions[theme.light[field][key]]);
      }
      for (const [name, id] of Object.entries(representatives)) assert.equal(theme[field][name], id);
    }
    assert.ok(count >= 150, count);
  }
});

test('32 named folders, generic folders and workspace roots have distinct open and closed icons', () => {
  const expected = 'src app components pages views controllers models services routes middleware public assets images fonts styles frontend backend database migrations config scripts tests docs dist build node_modules vendor docker linux packages .github .vscode'.split(' ').sort();
  for (const { theme } of packs) {
    const icon = (id) => theme.iconDefinitions[id].iconPath;
    for (const surface of [theme, theme.light]) {
      assert.deepEqual(Object.keys(surface.folderNames).sort(), expected);
      assert.deepEqual(Object.keys(surface.folderNamesExpanded).sort(), expected);
      for (const name of expected) assert.notEqual(icon(surface.folderNames[name]), icon(surface.folderNamesExpanded[name]));
      assert.notEqual(icon(surface.folder), icon(surface.folderExpanded));
      assert.notEqual(icon(surface.rootFolder), icon(surface.rootFolderExpanded));
      assert.notEqual(icon(surface.rootFolder), icon(surface.folder));
    }
  }
});

test('icon strokes meet 3:1 on the Explorer, hover and selection surfaces of each theme', () => {
  for (const { assets } of packs) {
    for (const [path, svg] of assets) {
      const surface = path.includes('/light/') ? 'light' : 'dark';
      const { colors } = palettes.find(({ id }) => id === surface);
      const [, stroke] = /stroke="(#[0-9A-F]{6})"/.exec(svg);
      for (const background of [colors.sidebar, colors.selection, colors.inactiveSelection, colors.hover]) {
        assert.ok(contrast(stroke, background) >= 3, `${path} on ${background}`);
      }
    }
  }
});

test('the offline gallery selects every style and surface and resolves all preview images', () => {
  function element() {
    return {
      children: [], listeners: {},
      append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; },
      addEventListener(name, callback) { this.listeners[name] = callback; }
    };
  }
  const nodes = Object.fromEntries(['#pack', '#surface', '#size', '#category', '#search', '#results', '#icons'].map((id) => [id, element()]));
  nodes['#pack'].value = '0';
  nodes['#surface'].value = 'dark';
  nodes['#size'].value = '16';
  nodes['#category'].value = '';
  nodes['#search'].value = '';
  const body = { dataset: {} };
  const context = { window: {}, document: { createElement: element, querySelector: (id) => nodes[id], body } };
  runInNewContext(read('media/gallery-data.js'), context);
  runInNewContext(read('examples/preview/gallery.js'), context);
  assert.equal(nodes['#pack'].children.length, 4);
  for (const [index, { id }] of packs.entries()) {
    nodes['#pack'].value = String(index);
    nodes['#pack'].listeners.change();
    for (const surface of ['dark', 'light']) {
      nodes['#surface'].value = surface;
      nodes['#surface'].listeners.change();
      assert.equal(body.dataset.surface, surface);
      assert.equal(nodes['#icons'].children.length, 117);
      for (const { children: [preview] } of nodes['#icons'].children) {
        for (const image of preview.children) {
          assert.ok(image.src.startsWith(`../../icons/generated/${id}/${surface}/`));
          assert.match(read(new URL(image.src, new URL('examples/preview/gallery.html', root))), /^<svg /);
          assert.equal(image.width, 16);
          assert.equal(image.height, 16);
        }
      }
    }
  }

  const category = nodes['#category'];
  const search = nodes['#search'];
  const size = nodes['#size'];
  const rows = () => nodes['#icons'].children;
  category.value = 'folders';
  category.listeners.change();
  assert.equal(rows().length, 34);
  for (const pixels of [24, 32]) {
    size.value = String(pixels);
    size.listeners.change();
    const images = rows()[0].children[0].children;
    assert.deepEqual(images.map(({ alt, width, height }) => [alt, width, height]),
      [['Fechada', pixels, pixels], ['Aberta', pixels, pixels]]);
  }

  search.value = 'src';
  search.listeners.input();
  assert.equal(rows().length, 1);
  assert.equal(rows()[0].children[1].textContent, 'src');
  category.value = 'infra';
  search.value = 'DOCKER-COMPOSE.YML';
  category.listeners.change();
  assert.equal(rows().length, 1);
  assert.equal(rows()[0].children[1].textContent, 'Docker Compose');
  assert.match(rows()[0].children[2].textContent, /docker-compose\.yml/);
  search.value = 'no-result-test';
  search.listeners.input();
  assert.equal(rows().length, 0);
  assert.match(nodes['#results'].textContent, /Nenhum/);
});

test('Colorful priority technologies have individual silhouettes on both surfaces', async () => {
  const { colorfulPaths } = await import('../icons/source/colorful.mjs');
  const { theme, assets } = renderIconPack('colorful');
  assert.equal(Object.keys(colorfulPaths).length, 35);
  assert.equal(new Set(Object.values(colorfulPaths)).size, 35);
  for (const [id, path] of Object.entries(colorfulPaths)) {
    for (const suffix of ['', '-light']) {
      const asset = assets.get(theme.iconDefinitions[id + suffix].iconPath.slice(3));
      assert.ok(asset.includes(`d="${path}"`), id);
      assert.equal((asset.match(/<path /g) || []).length, 1);
    }
  }
  assert.equal(Object.keys(theme.fileExtensions).length + Object.keys(theme.fileNames).length + Object.keys(theme.languageIds).length, 443);
});
