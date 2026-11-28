const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { dirname, resolve } = require('node:path');
const { runInNewContext } = require('node:vm');
const { inflateSync } = require('node:zlib');
const { test } = require('node:test');

const root = resolve(__dirname, '..');
const manifest = require('../package.json');
const bundle = require('../l10n/bundle.l10n.pt-br.json');
const { defaultProductIcons, profiles, isAllowed } = require('../out/profiles/catalog');
const { VisualPreferences, PreferenceFailure } = require('../out/profiles/preferences');
const { parseMessage } = require('../out/webview/protocol');
const options = {
  colorTheme: manifest.contributes.themes.map(({ label }) => label),
  iconTheme: manifest.contributes.iconThemes,
  productIconTheme: [...manifest.contributes.productIconThemes, { id: defaultProductIcons }]
};

test('product icon contribution maps original outlines to valid local WOFF glyphs', () => {
  const [contribution] = manifest.contributes.productIconThemes;
  assert.equal(manifest.contributes.productIconThemes.length, 1);
  assert.equal(contribution.id, 'devlite-product-icons');
  const descriptor = require(resolve(root, contribution.path));
  const source = require('../product-icons/glyphs.json');
  assert.deepEqual(Object.keys(descriptor.iconDefinitions), Object.keys(source));

  const [font] = descriptor.fonts;
  assert.equal(font.src[0].format, 'woff');
  const buffer = readFileSync(resolve(root, dirname(contribution.path), font.src[0].path));
  assert.equal(buffer.toString('ascii', 0, 4), 'wOFF');
  assert.equal(buffer.readUInt32BE(8), buffer.length);
  const tables = new Map();
  for (let index = 0; index < buffer.readUInt16BE(12); index++) {
    const start = 44 + index * 20;
    const tag = buffer.toString('ascii', start, start + 4);
    const offset = buffer.readUInt32BE(start + 4);
    const length = buffer.readUInt32BE(start + 8);
    const originalLength = buffer.readUInt32BE(start + 12);
    const data = buffer.subarray(offset, offset + length);
    assert.equal(data.length, length);
    tables.set(tag, length === originalLength ? data : inflateSync(data));
    assert.equal(tables.get(tag).length, originalLength);
  }
  assert.equal(tables.get('maxp').readUInt16BE(4), Object.keys(source).length + 1);
  const cmap = tables.get('cmap');
  const format4 = cmap.readUInt32BE(8);
  assert.equal(cmap.readUInt16BE(format4), 4);
  const count = cmap.readUInt16BE(format4 + 6) / 2;
  const ends = format4 + 14;
  const starts = ends + count * 2 + 2;
  const delta = starts + count * 2;
  const range = delta + count * 2;
  for (const [index, { fontId, fontCharacter }] of Object.values(descriptor.iconDefinitions).entries()) {
    assert.equal(fontId, font.id);
    assert.match(fontCharacter, /^\\E0[\dA-F]{2}$/);
    const code = Number.parseInt(fontCharacter.slice(1), 16);
    const segment = Array.from({ length: count }, (_, i) => i).find(i =>
      code >= cmap.readUInt16BE(starts + i * 2) && code <= cmap.readUInt16BE(ends + i * 2));
    assert.notEqual(segment, undefined);
    assert.equal(cmap.readUInt16BE(range + segment * 2), 0);
    assert.equal((code + cmap.readInt16BE(delta + segment * 2)) & 0xffff, index + 1);
  }
});

test('six profiles use distinct combinations of contributed IDs and have localized descriptions', () => {
  assert.equal(profiles.length, 6);
  const combinations = new Set();
  for (const { name, description, ...selection } of profiles) {
    assert.ok(bundle[name] && bundle[description]);
    assert.deepEqual(parseMessage({ type: 'apply', scope: 'workspace', selection }, options)?.selection, selection);
    combinations.add(JSON.stringify(selection));
  }
  assert.equal(combinations.size, 6);
  assert.ok(isAllowed(options, 'productIconTheme', 'Default'));
});

test('message protocol rejects unknown settings, IDs, scopes and commands', () => {
  assert.deepEqual(parseMessage({ type: 'ready' }, options), { type: 'ready' });
  for (const value of [null, [], { type: 'ready', extra: true }, { type: 'command', command: 'workbench.action.closeFolder' },
    { type: 'apply', scope: 'folder', selection: { colorTheme: 'DevLite Dark' } },
    { type: 'apply', scope: 'user', selection: {} },
    { type: 'apply', scope: 'user', selection: { colorTheme: 'unregistered' } },
    { type: 'apply', scope: 'user', selection: { iconTheme: '../asset' } },
    { type: 'apply', scope: 'user', selection: { productIconTheme: null } },
    { type: 'apply', scope: 'user', selection: { colorTheme: 'DevLite Dark', 'editor.fontSize': '30' } },
    { type: 'restore', scope: 'user', extra: true }]) {
    assert.equal(parseMessage(value, options), undefined);
  }
});

function fixture() {
  const settings = { user: {}, workspace: {} };
  const history = {};
  const writes = [];
  const store = {
    read: (scope, key) => settings[scope][key],
    async write(scope, key, value) { writes.push([scope, key, value]); settings[scope][key] = value; },
    load: scope => history[scope],
    async save(scope, changes) { history[scope] = JSON.parse(JSON.stringify(changes ?? null)) ?? undefined; }
  };
  return { settings, history, writes, store, preferences: new VisualPreferences(store) };
}

test('apply, reset and restore retain separate scopes and preserve external edits', async () => {
  const { settings, preferences } = fixture();
  settings.user.iconTheme = null;
  settings.workspace.colorTheme = 'Other Theme';
  await preferences.apply('user', { iconTheme: 'devlite-mono', colorTheme: 'DevLite Dark' });
  await preferences.apply('workspace', { colorTheme: 'DevLite Light' });
  settings.user.colorTheme = 'External';
  assert.deepEqual(await preferences.restore('user'), { restored: 1, skipped: 1 });
  assert.equal(settings.user.iconTheme, null);
  assert.equal(settings.user.colorTheme, 'External');
  assert.equal(settings.workspace.colorTheme, 'DevLite Light');
  await preferences.restore('workspace');
  assert.equal(settings.workspace.colorTheme, 'Other Theme');
  await preferences.reset('workspace', preferences.prepareReset('workspace'));
  assert.equal(settings.workspace.colorTheme, undefined);
  await preferences.restore('workspace');
  assert.equal(settings.workspace.colorTheme, 'Other Theme');
});

test('failed writes roll back completed settings and reset refuses stale plans', async () => {
  const { settings, store, preferences } = fixture();
  settings.user.colorTheme = 'Original';
  const write = store.write;
  store.write = (scope, key, value) => key === 'iconTheme' ? Promise.reject(Error('mock update failure')) : write(scope, key, value);
  await assert.rejects(preferences.apply('user', { colorTheme: 'DevLite Dark', iconTheme: 'devlite-mono' }), PreferenceFailure);
  assert.equal(settings.user.colorTheme, 'Original');
  assert.equal(store.load('user'), undefined);
  const plan = preferences.prepareReset('user');
  settings.user.colorTheme = 'External';
  await assert.rejects(preferences.reset('user', plan), PreferenceFailure);
  assert.equal(settings.user.colorTheme, 'External');
});

function providerModule(vscode) {
  const path = resolve(root, 'out/webview/studio.js');
  const exports = {};
  runInNewContext(readFileSync(path, 'utf8'), {
    exports, require: id => id === 'vscode' ? vscode : require(resolve(dirname(path), id))
  }, { filename: path });
  return exports;
}

test('mock VS Code provider confines resources, localizes messages and writes after explicit requests', async () => {
  const { settings, store, writes } = fixture();
  const disposable = { dispose() {} };
  const outgoing = [];
  const translated = new Set();
  let listener;
  let confirm;
  const memento = scope => ({
    get: () => store.load(scope), update: (_, changes) => store.save(scope, changes)
  });
  const workspace = {
    getConfiguration() {
      return {
        get(key) { return settings.workspace[key] ?? settings.user[key]; },
        inspect(key) { return { globalValue: settings.user[key], workspaceValue: settings.workspace[key] }; },
        update(key, value, scope) { return store.write(scope, key, value); }
      };
    },
    onDidChangeConfiguration: () => disposable,
    onDidChangeWorkspaceFolders: () => disposable
  };
  const vscode = {
    ViewColumn: { Active: -1 },
    Uri: { joinPath: (...parts) => parts.join('/') },
    ConfigurationTarget: { Global: 'user', Workspace: 'workspace' },
    ColorThemeKind: { Light: 1, Dark: 2, HighContrast: 3, HighContrastLight: 4 },
    l10n: { t(key) { translated.add(key); return bundle[key] ?? key; } },
    workspace,
    window: {
      createWebviewPanel() { return { webview, onDidDispose: () => disposable, reveal() {} }; },
      activeColorTheme: { kind: 2 },
      onDidChangeActiveColorTheme: () => disposable,
      async showWarningMessage(_, __, label) { return confirm ? label : undefined; }
    }
  };
  const provider = new (providerModule(vscode).StudioProvider)({
    extension: { packageJSON: manifest }, extensionUri: '/extension',
    globalState: memento('user'), workspaceState: memento('workspace')
  });
  const webview = {
    cspSource: 'https://example.test', asWebviewUri: path => 'https://example.test' + path,
    onDidReceiveMessage(callback) { listener = callback; return disposable; },
    async postMessage(message) { outgoing.push(message); }
  };
  provider.resolveWebviewView({ webview, onDidDispose: () => disposable });
  assert.deepEqual(Array.from(webview.options.localResourceRoots), ['/extension/media']);
  assert.match(webview.html, /quick\.js/);
  await listener({ type: 'apply', scope: 'user', selection: { colorTheme: 'DevLite Dark' } });
  assert.equal(writes.length, 0);
  await listener({ type: 'openStudio' });
  assert.deepEqual(Array.from(webview.options.localResourceRoots), ['/extension/media', '/extension/icons/generated', '/extension/product-icons']);
  assert.match(webview.html, /default-src 'none'; script-src https:\/\/example\.test/);
  assert.doesNotMatch(webview.html, /unsafe-inline|unsafe-eval/);
  assert.match(webview.html, /lang="pt-BR"/);
  await listener({ type: 'ready' });
  assert.equal(outgoing[0].profiles.length, 6);
  assert.equal(outgoing[0].strings.Preview, 'Prévia');
  assert.equal(writes.length, 0);
  await listener({ type: 'apply', scope: 'workspace', selection: { colorTheme: 'DevLite Dark' } });
  assert.equal(writes.length, 0);
  workspace.workspaceFolders = [{}];
  await listener({ type: 'apply', scope: 'workspace', selection: { colorTheme: 'DevLite Dark' } });
  assert.deepEqual(writes[0], ['workspace', 'colorTheme', 'DevLite Dark']);
  await listener({ type: 'reset', scope: 'workspace' });
  assert.equal(writes.length, 1);
  confirm = true;
  await listener({ type: 'reset', scope: 'workspace' });
  assert.deepEqual(writes[1], ['workspace', 'colorTheme', undefined]);
  await listener({ type: 'restore', scope: 'workspace' });
  assert.deepEqual(writes[2], ['workspace', 'colorTheme', 'DevLite Dark']);
  for (const key of translated) assert.ok(bundle[key], key);
});

test('mock DOM previews without writes, sends only selected preferences and paginates the integrated gallery', () => {
  function element(tag) {
    return {
      tag, children: [], dataset: {}, value: '', options: [],
      append(...items) { this.children.push(...items); },
      replaceChildren(...items) { this.children = items; },
      setAttribute() {},
      cloneNode() { return element(tag); },
      add(option) { if (!this.options.length) this.value = option.value; this.options.push(option); }
    };
  }
  const sections = Object.fromEntries(['#studio', '#status', '#version', '#license', '#actions', 'header img'].map(id => [id, element(id)]));
  const messages = [];
  let inbound;
  const context = {
    document: { createElement: element, querySelector: id => sections[id] },
    Option: function (text, value) { Object.assign(this, { text, value }); },
    window: { addEventListener(_, listener) { inbound = listener; } },
    acquireVsCodeApi: () => ({ postMessage: message => messages.push(JSON.parse(JSON.stringify(message))) })
  };
  for (const name of ['gallery-data.js', 'studio.js']) runInNewContext(readFileSync(resolve(root, 'media', name), 'utf8'), context);
  assert.deepEqual(messages, [{ type: 'ready' }]);
  inbound({ data: {
    type: 'init', options: { ...options, productIconTheme: manifest.contributes.productIconThemes.concat({ id: 'Default', label: 'Default VS Code icons' }) },
    appearance: 'dark', iconBase: 'https://example.test/icons', version: '0.3.0', strings: {}, profiles,
    active: { colorTheme: 'DevLite Dark', productIconTheme: 'Default', iconTheme: 'toString' },
    hasWorkspace: true, restores: { workspace: false, user: false }
  } });
  function descendants(parent) { return [parent, ...parent.children.flatMap(descendants)]; }
  const studio = sections['#studio'];
  const items = descendants(studio);
  items.find(item => item.tag === 'button' && item.textContent === 'DevLite Light').onclick();
  assert.equal(messages.length, 1);
  descendants(sections['#actions']).find(item => item.textContent === 'Apply selection').onclick();
  assert.deepEqual(messages[1], { type: 'apply', scope: 'user', selection: { colorTheme: 'DevLite Light' } });
  assert.ok(descendants(sections['#actions']).some(item => item.textContent === 'Pending changes'));
  inbound({ data: { type: 'result', applied: true, text: 'Applied' } });
  assert.ok(descendants(sections['#actions']).some(item => item.textContent === 'No pending changes'));
  const gallery = items.find(item => item.tag === 'details');
  assert.equal(descendants(gallery).filter(item => item.tag === 'img').length, 0);
  gallery.open = true;
  gallery.ontoggle();
  const list = descendants(gallery).find(item => item.tag === 'ul');
  assert.equal(list.children.length, 12);
  const search = descendants(gallery).find(item => item.type === 'search');
  search.value = 'docker-compose.yml';
  search.oninput();
  assert.equal(list.children.length, 1);
  assert.ok(descendants(list).some(item => item.textContent === 'Docker Compose'));
});
