#!/usr/bin/env node
/**
 * Publish dist/ to the overwatch2hacksnet Worker when Cloudflare/CI credentials exist.
 */
import { spawnSync } from 'node:child_process';

const hasCredentials =
  Boolean(process.env.CLOUDFLARE_API_TOKEN) ||
  Boolean(process.env.CF_API_TOKEN) ||
  process.env.WRANGLER_DEPLOY === '1';

if (!hasCredentials) {
  console.log(
    'cf-deploy: skipped (no CLOUDFLARE_API_TOKEN). Run: npx wrangler login && npx wrangler deploy',
  );
  process.exit(0);
}

const result = spawnSync('npx', ['wrangler', 'deploy'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: process.env,
});

process.exit(result.status ?? 1);