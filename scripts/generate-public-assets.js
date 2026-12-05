import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

const assets = {};
for (const name of readdirSync(path.join(root, 'public')).sort()) {
  const ext = path.extname(name);
  const body = readFileSync(path.join(root, 'public', name), 'utf8');
  assets[name] = { type: TYPES[ext] || 'application/octet-stream', body };
}

const out = `// Generated from public/. Re-run: node scripts/generate-public-assets.js\nexport const publicAssets = ${JSON.stringify(assets, null, 2)};\n`;
writeFileSync(path.join(root, 'deploy/cloudflare/public-assets.js'), out);
console.log('wrote deploy/cloudflare/public-assets.js');
