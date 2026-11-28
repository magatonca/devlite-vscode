const { createHash } = require('node:crypto');
const { createRequire } = require('node:module');
const { readFileSync, writeFileSync } = require('node:fs');
const { basename, join } = require('node:path');
const manifest = require('../package.json');
const { open } = createRequire(require.resolve('@vscode/vsce'))('yauzl');
const file = join('artifacts', `${manifest.name}-${manifest.version}.vsix`);

const credentials = [
  /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\b(?:gh[pousr]_|github_pat_|npm_)[A-Za-z0-9_]{24,}\b/
];
const excluded = /^extension\/(?:tests|reports|scripts|integration|examples|node_modules|artifacts|\.\w+|icons\/source|themes\/source)\//i;

async function inventory() {
  const archive = await new Promise((resolve, reject) =>
    open(file, { lazyEntries: true, validateEntrySizes: true }, (error, zip) => error ? reject(error) : resolve(zip)));
  return new Promise((resolve, reject) => {
    const entries = [];
    archive.on('error', reject);
    archive.on('end', () => resolve(entries));
    archive.on('entry', entry => {
      const name = entry.fileName;
      if (excluded.test(name) || /(?:^|\/)(?:\.env(?:\.|$)|.*\.(?:pem|key|pfx)$)/i.test(name)) {
        archive.close();
        reject(Error(`Excluded entry: ${name}`));
        return;
      }
      entries.push({ path: name, bytes: entry.uncompressedSize, compressedBytes: entry.compressedSize });
      if (!/\.(?:json|js|css|svg|md|xml|txt|map|vsixmanifest)$/i.test(name)) return archive.readEntry();
      archive.openReadStream(entry, (error, stream) => {
        if (error) { archive.close(); reject(error); return; }
        const chunks = [];
        stream.on('data', chunk => chunks.push(chunk));
        stream.on('error', reject);
        stream.on('end', () => {
          const content = Buffer.concat(chunks).toString('utf8');
          if (credentials.some(pattern => pattern.test(content))) {
            archive.close();
            reject(Error(`Possible credential in ${name}`));
          } else archive.readEntry();
        });
      });
    });
    archive.readEntry();
  });
}

inventory().then(entries => {
  const bytes = readFileSync(file);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  writeFileSync(`${file}.sha256`, `${sha256}  ${basename(file)}\n`);
  writeFileSync(`${file}.inventory.json`, JSON.stringify({
    version: manifest.version, bytes: bytes.length, sha256,
    entries: entries.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0)
  }, null, 2) + '\n');
  console.log(`${entries.length} entries verified, ${bytes.length} bytes, SHA-256 ${sha256}`);
}).catch(error => { console.error(error.message); process.exitCode = 1; });
