import fs from 'node:fs';
import path from 'node:path';
import { getActiveBrandId, getActiveBuildMode, loadValidatedBrand } from '@brands/registry';

const cliBrand = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : getActiveBrandId();
const modeArg = process.argv.find((a) => a.startsWith('--mode='))?.split('=')[1];
const buildMode = modeArg === 'production' ? 'production' : modeArg === 'demo' ? 'demo' : getActiveBuildMode();

const entry = loadValidatedBrand(cliBrand, buildMode);
const publicRoot = path.resolve(process.cwd(), 'public');
const missingFiles: string[] = [];
const overBudget: string[] = [];

for (const [id, asset] of Object.entries(entry.bundle.assets.assets)) {
  const variants = [asset.desktop, ...(asset.mobile ? [asset.mobile] : [])];
  for (const variant of variants) {
    if (variant.src.startsWith('/')) {
      const diskPath = path.join(publicRoot, variant.src.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        missingFiles.push(`${id}: missing disk file ${variant.src}`);
      } else if (variant.maxBytesBudgetKb) {
        const kb = fs.statSync(diskPath).size / 1024;
        if (kb > variant.maxBytesBudgetKb) {
          overBudget.push(`${id}: ${variant.src} is ${kb.toFixed(1)} KB > budget ${variant.maxBytesBudgetKb} KB`);
        }
      }
    }
  }
}

if (missingFiles.length > 0 || overBudget.length > 0) {
  console.error(`Asset verification failed for "${cliBrand}":`);
  for (const e of [...missingFiles, ...overBudget]) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `[brand:validate] PASS — brand="${cliBrand}" mode="${buildMode}" sections=${entry.bundle.sections.length} assets=${Object.keys(entry.bundle.assets.assets).length}`,
);

