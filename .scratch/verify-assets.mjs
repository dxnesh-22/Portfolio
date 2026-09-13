import fs from 'node:fs';
import path from 'node:path';

function getAllFiles(dir, all = []) {
  if (!fs.existsSync(dir)) return all;
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) getAllFiles(full, all);
    else all.push(full);
  }
  return all;
}

const srcFiles = getAllFiles('src');
srcFiles.push('index.html');
const missing = new Set();
const found = new Set();

for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.matchAll(/\/(assets\/[a-zA-Z0-9_\-\.\/ ]+|favicon\.svg|resume\.pdf)/g);
  for (const m of matches) {
    let clean = m[0];
    clean = clean.replace(/['"\)]+$/, '');
    const assetRel = clean.slice(1);
    const assetPath = path.join('public', assetRel);
    if (fs.existsSync(assetPath)) {
      found.add(clean);
    } else {
      missing.add(`${path.basename(file)} -> ${clean}`);
    }
  }
}

console.log('Total unique verified public assets referenced in code:', found.size);
for (const f of found) {
  console.log('  [OK] ' + f);
}

if (missing.size > 0) {
  console.error('MISSING ASSETS:');
  missing.forEach(m => console.error('  ', m));
  process.exit(1);
} else {
  console.log('SUCCESS: All public assets referenced in code exist on disk!');
}
