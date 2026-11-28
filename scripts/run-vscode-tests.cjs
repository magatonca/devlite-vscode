const { randomUUID } = require('node:crypto');
const { execFileSync, spawnSync } = require('node:child_process');
const { cpSync, mkdtempSync, mkdirSync, readdirSync, realpathSync, writeFileSync } = require('node:fs');
const { createServer } = require('node:net');
const { tmpdir } = require('node:os');
const { dirname, join, resolve } = require('node:path');
const { downloadAndUnzipVSCode, resolveCliPathFromVSCodeExecutablePath } = require('@vscode/test-electron');
const manifest = require('../package.json');

function debugPort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function main() {
  const [version = '1.90.0', executable, locale = 'en'] = process.argv.slice(2);
  const sandbox = mkdtempSync(join(tmpdir(), 'devlite-integration-'));
  const paths = Object.fromEntries(['user', 'extensions', 'cache', 'workspace'].map(name => {
    const path = join(sandbox, name === 'user' ? 'user-data' : name);
    mkdirSync(path);
    return [name, path];
  }));
  const captureDir = process.env.DEVLITE_CAPTURE_DIR ? resolve(process.env.DEVLITE_CAPTURE_DIR) : undefined;
  if (captureDir) {
    mkdirSync(captureDir, { recursive: true });
    cpSync(resolve('examples/workspace'), paths.workspace, { recursive: true });
    cpSync(resolve('examples/preview/example.tsx'), join(paths.workspace, 'example.tsx'));
    cpSync(resolve('examples/preview/example.ts'), join(paths.workspace, 'example.ts'));
  }
  const vscodeExecutablePath = executable ? realpathSync(executable) : await downloadAndUnzipVSCode({
    version, cachePath: join(paths.cache, 'download')
  });
  const cli = resolveCliPathFromVSCodeExecutablePath(vscodeExecutablePath);
  const vsix = resolve('artifacts', `${manifest.name}-${manifest.version}.vsix`);
  const isolated = ['--user-data-dir', paths.user, '--extensions-dir', paths.extensions];
  const environment = { ...process.env, XDG_CACHE_HOME: paths.cache };
  for (const name of Object.keys(environment)) {
    if (/^(?:VSCODE_|ELECTRON_)/.test(name)) delete environment[name];
  }
  environment.VSCODE_PORTABLE = sandbox;
  writeFileSync(join(sandbox, 'argv.json'), JSON.stringify({
    locale, 'enable-crash-reporter': false, 'crash-reporter-id': randomUUID()
  }, null, 2) + '\n');
  const port = captureDir ? await debugPort() : undefined;
  const runCli = (...args) => execFileSync(cli, [...isolated, ...args], { env: environment, encoding: 'utf8' });

  mkdirSync(join(paths.user, 'User'));
  writeFileSync(join(paths.user, 'User', 'settings.json'), JSON.stringify({
    'telemetry.telemetryLevel': 'off', 'update.mode': 'none',
    'extensions.autoUpdate': false, 'workbench.startupEditor': 'none',
    'window.newWindowDimensions': 'maximized', 'security.workspace.trust.startupPrompt': 'never'
  }));
  console.log('Isolated integration data:', sandbox, 'VS Code:', runCli('--version').split('\n')[0]);
  console.log(runCli('--install-extension', vsix));
  if (process.env.DEVLITE_LANGUAGE_VSIX) {
    console.log(runCli('--install-extension', resolve(process.env.DEVLITE_LANGUAGE_VSIX)));
  }
  const id = `${manifest.publisher}.${manifest.name}`;
  const list = () => runCli('--list-extensions', '--show-versions').toLowerCase();
  if (!list().split(/\s+/).includes(`${id}@${manifest.version}`)) throw Error('Candidate not listed as installed');
  const installedName = readdirSync(paths.extensions).find(name => name.startsWith(`${id}-${manifest.version}`));
  if (!installedName) throw Error('Installed candidate directory was not found');
  const driver = join(dirname(__dirname), 'tests', 'integration', 'harness');
  // Launch Electron directly. The test-electron runTests helper adds flags that disable its sandbox.
  const result = spawnSync(vscodeExecutablePath, [
    ...isolated, `--locale=${locale}`, '--skip-welcome',
    ...(port ? ['--remote-debugging-address=127.0.0.1', `--remote-debugging-port=${port}`] : []),
    `--extensionDevelopmentPath=${driver}`,
    `--extensionTestsPath=${join(dirname(__dirname), 'tests', 'integration', 'suite.cjs')}`,
    ...(process.env.DEVLITE_TERMINAL_ONLY ? [] : [paths.workspace])
  ], { env: { ...environment, DEVLITE_EXPECTED_VERSION: manifest.version, DEVLITE_EXPECTED_LOCALE: locale, ...(captureDir && { DEVLITE_CAPTURE_DIR: captureDir, DEVLITE_DEBUG_PORT: String(port) }) }, stdio: 'inherit', timeout: 120000 });
  console.log(runCli('--uninstall-extension', id));
  if (list().split(/\s+/).some(extension => extension.startsWith(id + '@'))) throw Error('Candidate still installed');
  console.log('VSIX installation and removal verified.');
  if (result.error || result.status !== 0) throw result.error ?? Error(`Extension Host exited with ${result.status ?? result.signal}`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
