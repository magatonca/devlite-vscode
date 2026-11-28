const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { accessSync } = require('node:fs');
const { join } = require('node:path');
const { verifyStudio } = require('./verify-studio.cjs');
const { performance } = require('node:perf_hooks');
const vscode = require('vscode');

async function capture(name) {
  const folder = process.env.DEVLITE_CAPTURE_DIR;
  if (!folder) return;
  await new Promise(resolve => setTimeout(resolve, 1300));
  execFileSync('python3', ['-c', 'import sys; from PIL import ImageGrab; ImageGrab.grab().convert("RGB").save(sys.argv[1])',
    join(folder, name + '.png')]);
}

async function terminalOnly() {
  assert.equal(vscode.workspace.isTrusted, true);
  assert.equal(Boolean(vscode.workspace.workspaceFolders?.length), false);
  await vscode.workspace.getConfiguration('workbench').update('colorTheme', 'DevLite Dark', vscode.ConfigurationTarget.Global);
  const output = new vscode.EventEmitter();
  const ansi = [...Array.from({ length: 8 }, (_, i) => 30 + i), ...Array.from({ length: 8 }, (_, i) => 90 + i)];
  let open;
  const opened = new Promise(resolve => { open = resolve; });
  const terminal = vscode.window.createTerminal({
    name: 'DevLite ANSI',
    pty: { onDidWrite: output.event, open() { open(); }, close() {} }
  });
  try {
    terminal.show();
    await Promise.race([opened, new Promise((_, reject) => setTimeout(() => reject(Error('ANSI terminal did not open')), 8000))]);
    output.fire('DevLite ANSI 16 colors\r\n');
    for (const row of [0, 8]) {
      output.fire(ansi.slice(row, row + 8).map(code =>
        `\u001b[${code}m ${code} ANSI \u001b[0m`).join(' ') + '\r\n');
    }
    await capture('terminal-ansi');
    console.log('DEVLITE_TERMINAL_OPENED', ansi.join(','));
  } finally {
    terminal.dispose();
    output.dispose();
  }
}

exports.run = async () => {
  const extension = vscode.extensions.getExtension('magatonca.devlite-studio-theme');
  assert.ok(extension);
  assert.equal(extension.packageJSON.version, process.env.DEVLITE_EXPECTED_VERSION);
  const start = performance.now();
  const heap = process.memoryUsage().heapUsed;
  const alreadyActive = extension.isActive;
  await extension.activate();
  console.log('DEVLITE_ACTIVATION', JSON.stringify({
    version: vscode.version, locale: vscode.env.language, alreadyActive,
    ms: performance.now() - start, heapDeltaBytes: process.memoryUsage().heapUsed - heap
  }));
  assert.ok(extension.isActive);
  if (process.env.DEVLITE_TERMINAL_ONLY) return terminalOnly();
  const commands = await vscode.commands.getCommands(true);
  for (const id of ['devliteStudio.openCustomization', 'devliteStudio.openNativePickers', 'devliteStudio.customization.focus']) {
    assert.ok(commands.includes(id), id);
  }
  await vscode.commands.executeCommand('devliteStudio.customization.focus');
  const open = performance.now();
  await vscode.commands.executeCommand('devliteStudio.openCustomization');
  console.log('DEVLITE_FOCUS_COMMAND_MS', performance.now() - open);
  await vscode.commands.executeCommand('devliteStudio.openCustomization');
  const studioTabs = () => vscode.window.tabGroups.all.flatMap(group => group.tabs)
    .filter(tab => tab.label === 'DevLite Customization Studio');
  for (let attempt = 0; attempt < 30 && studioTabs().length === 0; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.equal(studioTabs().length, 1);
  assert.ok(studioTabs()[0].input instanceof vscode.TabInputWebview);

  const configuration = vscode.workspace.getConfiguration('workbench');
  const target = vscode.ConfigurationTarget.Workspace;
  const keys = ['colorTheme', 'iconTheme', 'productIconTheme'];
  const read = (_, key) => configuration.inspect(key).workspaceValue;
  const original = keys.map(key => read(null, key));
  let history;
  const { VisualPreferences } = require(join(extension.extensionPath, 'out/profiles/preferences.js'));
  const preferences = new VisualPreferences({
    read, write: (_, key, value) => configuration.update(key, value, target),
    load: () => history, save: (_, changes) => Promise.resolve(history = changes)
  });
  try {
    if (process.env.DEVLITE_CAPTURE_DIR) {
      const workspace = vscode.workspace.workspaceFolders[0].uri;
      const file = vscode.Uri.joinPath(workspace, 'example.tsx');
      accessSync(file.fsPath);
      await vscode.window.showTextDocument(await vscode.workspace.openTextDocument(file));
      await vscode.commands.executeCommand('workbench.action.closeAuxiliaryBar');
      await vscode.commands.executeCommand('workbench.view.explorer');
      await preferences.apply('workspace', { iconTheme: 'devlite-colorful', productIconTheme: 'devlite-product-icons' });
    }
    for (const colorTheme of ['DevLite Light', 'DevLite Dark']) {
      await preferences.apply('workspace', { colorTheme });
      assert.equal(vscode.workspace.getConfiguration('workbench').get('colorTheme'), colorTheme);
      await capture(colorTheme === 'DevLite Light' ? 'theme-light' : 'theme-dark');
    }
    for (const iconTheme of ['devlite-colorful', 'devlite-minimal', 'devlite-neon', 'devlite-mono']) {
      await preferences.apply('workspace', { iconTheme });
      assert.equal(vscode.workspace.getConfiguration('workbench').get('iconTheme'), iconTheme);
      await capture(iconTheme);
    }
    await configuration.update('productIconTheme', 'Default', target);
    await preferences.apply('workspace', { productIconTheme: 'devlite-product-icons', iconTheme: 'devlite-neon' });
    assert.equal(vscode.workspace.getConfiguration('workbench').get('productIconTheme'), 'devlite-product-icons');
    await configuration.update('iconTheme', 'devlite-colorful', target);
    assert.deepEqual(await preferences.restore('workspace'), { restored: 1, skipped: 1 });
    assert.equal(vscode.workspace.getConfiguration('workbench').get('iconTheme'), 'devlite-colorful');
    if (process.env.DEVLITE_CAPTURE_DIR) {
      await preferences.apply('workspace', { productIconTheme: 'devlite-product-icons', iconTheme: 'devlite-minimal' });
      await vscode.commands.executeCommand('devliteStudio.customization.focus');
      await vscode.commands.executeCommand('devliteStudio.openCustomization');
      await capture('customization-studio');
      await verifyStudio({ configuration, target, capture, locale: vscode.env.language });
    }
    assert.equal(vscode.env.language.toLowerCase(), process.env.DEVLITE_EXPECTED_LOCALE.toLowerCase());
    console.log('Activated candidate and exercised official configuration API in isolated workspace.');
  } finally {
    for (const [index, key] of keys.entries()) await configuration.update(key, original[index], target);
  }
};
