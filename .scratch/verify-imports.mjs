import fs from 'node:fs';
import path from 'node:path';

function getAllFiles(dir, exts, list = []) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) getAllFiles(full, exts, list);
    else if (exts.some(e => item.name.endsWith(e))) list.push(full);
  }
  return list;
}

const files = getAllFiles('src', ['.jsx', '.js', '.css']);
let brokenCount = 0;
let totalChecked = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const importMatches = content.matchAll(/(?:from\s+['"]|import\s+['"])([\.\/][^'"]+)['"]/g);
  for (const match of importMatches) {
    totalChecked++;
    const importPath = match[1];
    const dir = path.dirname(file);
    const resolvedBase = path.resolve(dir, importPath);
    
    const candidates = [
      resolvedBase,
      resolvedBase + '.js',
      resolvedBase + '.jsx',
      resolvedBase + '.css',
      resolvedBase + '.json',
      path.join(resolvedBase, 'index.js'),
      path.join(resolvedBase, 'index.jsx')
    ];
    
    const exists = candidates.some(c => fs.existsSync(c));
    if (!exists) {
      console.error(`BROKEN IMPORT in ${file} -> ${importPath}`);
      brokenCount++;
    }
  }
}

console.log(`Checked ${totalChecked} relative imports across ${files.length} files.`);
if (brokenCount === 0) {
  console.log('SUCCESS: All relative imports in src/ resolve cleanly!');
} else {
  console.error(`FAILED: Found ${brokenCount} broken imports.`);
  process.exit(1);
}
