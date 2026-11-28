const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readdirSync, readFileSync, statSync } = require('node:fs');
const { dirname, resolve, relative, isAbsolute, join } = require('node:path');
const { createContext, runInContext } = require('node:vm');
const { test } = require('node:test');

const root = resolve(__dirname, '..');
const readJSON = (path) => JSON.parse(readFileSync(resolve(root, path), 'utf8'));
const manifest = readJSON('package.json');

function listJSON(directory) {
  const excluded = new Set(['.agents', '.aws', '.codex', '.git', '.npm-cache', 'node_modules', 'artifacts', 'out']);
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && !excluded.has(entry.name)) return listJSON(path);
    return entry.isFile() && entry.name.endsWith('.json') ? [path] : [];
  });
}

function localFile(base, path) {
  const absolutePath = resolve(base, path);
  const fromRoot = relative(root, absolutePath);
  assert.ok(fromRoot && !fromRoot.startsWith('..') && !isAbsolute(fromRoot), path);
  assert.ok(statSync(absolutePath).isFile(), path);
  return absolutePath;
}

test('all project JSON parses and declared entry points exist', () => {
  for (const path of listJSON(root)) assert.doesNotThrow(() => readJSON(path), path);
  localFile(root, manifest.main);
  assert.ok(statSync(resolve(root, manifest.l10n)).isDirectory());
  assert.equal(manifest.contributes.themes.length, 2);
  for (const theme of manifest.contributes.themes) {
    const document = readJSON(localFile(root, theme.path));
    assert.equal(document.name, theme.label);
    assert.equal(document.semanticHighlighting, true);
    for (const hex of Object.values(document.colors)) assert.match(hex, /^#[0-9A-F]{6}([0-9A-F]{2})?$/i);
  }
});

test('manifest localization keys are provided in English and Brazilian Portuguese', () => {
  const fields = [manifest.description, ...manifest.contributes.commands.map(({ title }) => title)];
  for (const locale of ['package.nls.json', 'package.nls.pt-br.json']) {
    const messages = readJSON(locale);
    for (const field of fields) {
      const key = /^%([^%]+)%$/.exec(field)?.[1];
      assert.ok(key && typeof messages[key] === 'string' && messages[key].trim(), field);
    }
  }
});

test('icon associations resolve to existing local SVGs', () => {
  assert.equal(manifest.contributes.iconThemes.length, 4);
  for (const contribution of manifest.contributes.iconThemes) {
    const path = localFile(root, contribution.path);
    const { iconDefinitions, light, ...associations } = readJSON(path);
    for (const { iconPath } of Object.values(iconDefinitions)) {
      const svg = readFileSync(localFile(dirname(path), iconPath), 'utf8');
      assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
      assert.doesNotMatch(svg, /<(?:script|foreignObject)\b|\b(?:href|on\w+)\s*=/i);
    }
    for (const association of [...Object.values(associations), ...Object.values(light)]) {
      const icons = typeof association === 'string' ? [association] : Object.values(association);
      for (const icon of icons) assert.ok(Object.hasOwn(iconDefinitions, icon), icon);
    }
  }
});

test('the original SVG artwork is preserved', () => {
  const expected = {
    'icons/source/code.svg': '719e8c5c14ca85585eae4c68ea4c813fbd7872321f48cf3c864fe631214ad59e',
    'icons/source/data.svg': '533e363cf2bdafecdf92960871e508c6f0c83fd8934f07541b1ed069cae9da0b',
    'icons/source/file.svg': '96ce75bc0f8ff6d796ea4e5718989526663d86300d0fe17a3822c02a2b7f226d',
    'icons/source/folder-open.svg': 'bd19ad6504881d5bb90316d836b211a50add3b21542c9135750b238b1f109355',
    'icons/source/folder.svg': 'b8f5c41f5b743f641446edfc3c4f8afbeb5a81cb09273e3c51c787d27166e406'
  };
  for (const [path, hash] of Object.entries(expected)) {
    const contents = readFileSync(resolve(root, path), 'utf8').replaceAll('\r\n', '\n');
    assert.equal(createHash('sha256').update(contents).digest('hex'), hash, path);
  }
});

test('activation registers the command and only executes the chosen picker', async () => {
  const executed = [];
  const translated = new Set();
  const handlers = new Map();
  const views = new Map();
  let selected;
  let panels = 0;
  let reveals = 0;
  let closePanel;
  const disposable = {};
  const vscode = {
    commands: {
      registerCommand(id, callback) {
        handlers.set(id, callback);
        return disposable;
      },
      async executeCommand(id) { executed.push(id); }
    },
    l10n: { t(message) { translated.add(message); return message; } },
    ViewColumn: { Active: -1 },
    Uri: { joinPath: (...parts) => parts.join('/') },
    workspace: { onDidChangeConfiguration() {}, onDidChangeWorkspaceFolders() {} },
    window: {
      createWebviewPanel() {
        panels++;
        return {
          reveal() { reveals++; },
          onDidDispose(callback) { closePanel ??= callback; },
          webview: { cspSource: 'https://example.test', asWebviewUri: path => path, onDidReceiveMessage() {} }
        };
      },
      onDidChangeActiveColorTheme() {},
      registerWebviewViewProvider(id, provider) { views.set(id, provider); return disposable; },
      async showQuickPick(items) { return items[selected]; }
    }
  };

  function load(path) {
    const exports = {};
    const context = createContext({
      exports,
      require(id) {
        if (id === 'vscode') return vscode;
        assert.ok(id.startsWith('.'));
        return load(resolve(dirname(path), id + '.js'));
      }
    });
    runInContext(readFileSync(path, 'utf8'), context, { filename: path });
    return exports;
  }

  const subscriptions = [];
  load(resolve(root, manifest.main)).activate({ subscriptions, extensionUri: '/extension', extension: { packageJSON: manifest } });
  assert.deepEqual(subscriptions, [disposable, disposable, disposable]);
  assert.ok(views.has('devliteStudio.customization'));
  await handlers.get('devliteStudio.openCustomization')();
  await handlers.get('devliteStudio.openCustomization')();
  assert.equal(panels, 1);
  assert.equal(reveals, 1);
  closePanel();
  await handlers.get('devliteStudio.openCustomization')();
  assert.equal(panels, 2);
  closePanel = undefined;
  translated.clear();
  assert.deepEqual(executed, []);
  const handler = handlers.get('devliteStudio.openNativePickers');
  await handler();
  assert.deepEqual(executed, []);
  for (selected of [0, 1]) await handler();
  assert.deepEqual(executed, ['workbench.action.selectTheme', 'workbench.action.selectIconTheme']);
  for (const key of translated) assert.ok(readJSON('l10n/bundle.l10n.pt-br.json')[key]);
  assert.equal(translated.size, 3);
});
