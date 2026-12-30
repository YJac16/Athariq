import fs from 'node:fs';
import path from 'node:path';

const map = [
  ['assets-b64/athariq-logo.webp.b64', 'public/athariq-logo.webp'],
  ['assets-b64/athariq-logo-vector.webp.b64', 'public/athariq-logo-vector.webp'],
  ['assets-b64/nuriya-logo.webp.b64', 'public/nuriya-logo.webp'],
  ['assets-b64/blackthorn-card.webp.b64', 'public/blackthorn-card.webp'],
  ['assets-b64/echoes-hub-card.webp.b64', 'public/echoes-hub-card.webp'],
  ['assets-b64/path-card.webp.b64', 'public/path-card.webp'],
];

for (const [src, dst] of map) {
  const srcPath = path.resolve(src);
  if (!fs.existsSync(srcPath)) continue;
  const b64 = fs.readFileSync(srcPath, 'utf8').trim();
  fs.mkdirSync(path.dirname(path.resolve(dst)), { recursive: true });
  fs.writeFileSync(path.resolve(dst), Buffer.from(b64, 'base64'));
}
console.log('Prepared optimized Athariq Hub assets.');
