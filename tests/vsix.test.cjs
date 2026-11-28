const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { dirname, join, posix, resolve } = require('node:path');
const { test } = require('node:test');
const { readZip } = require('@vscode/vsce/out/zip');

const root = resolve(__dirname, '..');
const manifest = require('../package.json');

test('the VSIX ships the declared extension and runtime assets byte-for-byte', async () => {
  const archive = join(root, 'artifacts', `${manifest.name}-${manifest.version}.vsix`);
  const entries = await readZip(archive, () => true);
  assert.ok(entries.has('[content_types].xml'));
  assert.ok(entries.has('extension.vsixmanifest'));

  function packaged(path) {
    const normalized = posix.normalize(path);
    const content = entries.get(`extension/${normalized.toLowerCase()}`);
    assert.ok(content, normalized);
    return content;
  }

  function matchesSource(path) {
    const content = packaged(path);
    assert.deepEqual(content, readFileSync(join(root, path)), path);
    return content;
  }

  const shipped = JSON.parse(packaged('package.json'));
  assert.equal(shipped.version, manifest.version);
  assert.equal(shipped.engines.vscode, manifest.engines.vscode);
  assert.deepEqual(shipped.contributes, manifest.contributes);
  assert.deepEqual(shipped.dependencies ?? {}, {});
  matchesSource(shipped.main);
  const icon = matchesSource(shipped.icon);
  assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([icon.readUInt32BE(16), icon.readUInt32BE(20)], [128, 128]);
  matchesSource('out/commands/openCustomization.js');
  for (const file of ['studio.js', 'quick.js', 'studio.css', 'gallery-data.js', 'devlite.svg']) matchesSource(`media/${file}`);
  for (const theme of shipped.contributes.productIconThemes) {
    const descriptor = JSON.parse(matchesSource(theme.path));
    for (const font of descriptor.fonts) {
      for (const source of font.src) matchesSource(posix.join(posix.dirname(theme.path), source.path));
    }
  }
  matchesSource('package.nls.json');
  matchesSource('package.nls.pt-br.json');
  matchesSource(posix.join(shipped.l10n, 'bundle.l10n.pt-br.json'));
  assert.deepEqual(
    [...entries.keys()].filter((key) => key.startsWith('extension/themes/')).sort(),
    shipped.contributes.themes.map(({ path }) => 'extension/' + posix.normalize(path)).sort()
  );
  for (const theme of shipped.contributes.themes) matchesSource(theme.path);
  const expectedIcons = new Set();
  for (const theme of shipped.contributes.iconThemes) {
    const { iconDefinitions } = JSON.parse(matchesSource(theme.path));
    const paths = new Set(Object.values(iconDefinitions).map(({ iconPath }) => iconPath));
    for (const iconPath of paths) {
      const path = posix.join(dirname(theme.path).replaceAll('\\', '/'), iconPath);
      expectedIcons.add('extension/' + path.toLowerCase());
      matchesSource(path);
    }
  }

  assert.deepEqual(
    [...entries.keys()].filter((file) => file.startsWith('extension/icons/')).sort(),
    [...expectedIcons].sort()
  );
  assert.ok(!entries.has('extension/product-icons/glyphs.json'));
  for (const file of entries.keys()) {
    assert.doesNotMatch(file, /^extension\/(examples|themes\/source|icons\/source|tests|scripts|node_modules)\//);
  }
});
