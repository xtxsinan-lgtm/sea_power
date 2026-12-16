// Build static deployment bundle into dist/ without data/models/ (for Cloudflare Pages).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));
fs.cpSync(path.join(root, 'src'), path.join(dist, 'src'), { recursive: true });
fs.cpSync(path.join(root, 'vendor'), path.join(dist, 'vendor'), { recursive: true });
fs.cpSync(path.join(root, 'data'), path.join(dist, 'data'), {
  recursive: true,
  filter: (src) => path.relative(root, src).replaceAll('\\', '/') !== 'data/models',
});

console.log('Built dist/ without data/models/');
