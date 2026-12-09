#!/usr/bin/env node
/**
 * Production build (local + Cloudflare Pages).
 * Skips heavy image re-optimization on Cloudflare when WebP assets are already in git.
 */
import { spawnSync } from 'node:child_process';

const onCloudflare =
  process.env.CF_PAGES === '1' ||
  Boolean(process.env.CF_PAGES_URL) ||
  Boolean(process.env.CF_PAGES_COMMIT_SHA);

const skipOptimize =
  process.env.SKIP_IMAGE_OPTIMIZE === '1' ||
  process.env.SKIP_IMAGE_OPTIMIZE === 'true' ||
  onCloudflare;

const env = {
  ...process.env,
  PUBLIC_SITE_ORIGIN: process.env.PUBLIC_SITE_ORIGIN ?? 'https://overwatch2hacks.net',
  NODE_OPTIONS: [process.env.NODE_OPTIONS, '--max-old-space-size=8192'].filter(Boolean).join(' ').trim(),
};

function run(label, command, args) {
  console.log(`\n> ${label}`);
  const result = spawnSync(command, args, { stdio: 'inherit', env, shell: process.platform === 'win32' });
  if (result.status !== 0) {
    console.error(`\nBuild failed at: ${label} (exit ${result.status ?? 1})`);
    process.exit(result.status ?? 1);
  }
}

if (skipOptimize) {
  console.log('Skipping image optimization (Cloudflare CI or SKIP_IMAGE_OPTIMIZE set).');
} else {
  run('optimize-images', 'node', ['scripts/optimize-images.mjs']);
}

run('astro build', 'npx', ['astro', 'build']);
run('prune-dist-images', 'node', ['scripts/prune-dist-images.mjs']);
run('finalize-sitemap', 'node', ['scripts/finalize-sitemap.mjs']);
run('indexnow', 'node', ['scripts/indexnow.mjs']);

console.log('\nBuild complete → dist/');