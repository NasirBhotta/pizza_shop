#!/usr/bin/env node
/**
 * Vercel Ignored Build Step helper.
 * Exits 0 (skip build) when a commit only modifies an unrelated brand directory.
 * Exits 1 (proceed with build) when shared code, root config, or the active BRAND_ID changed.
 */
import { execSync } from 'node:child_process';

const brandId = process.env.BRAND_ID || 'stone-pizza';
try {
  const changed = execSync('git diff --name-only HEAD^ HEAD', { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean);

  if (changed.length === 0) process.exit(1);

  const relevant = changed.some((file) => {
    if (file.startsWith(`brands/${brandId}/`) || file.startsWith(`public/brands/${brandId}/`)) return true;
    if (file.startsWith('brands/') || file.startsWith('public/brands/')) return false;
    if (file.startsWith('research/')) return false;
    return true;
  });

  process.exit(relevant ? 1 : 0);
} catch {
  // First commit or shallow clone: proceed safely with build
  process.exit(1);
}

