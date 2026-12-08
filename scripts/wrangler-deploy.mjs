#!/usr/bin/env node
import './load-env.mjs';
import { spawnSync } from 'node:child_process';

if (!process.env.CLOUDFLARE_API_TOKEN) {
  console.error(
    'Missing CLOUDFLARE_API_TOKEN. Add it to .env (see .env.example) or run: npx wrangler login',
  );
  process.exit(1);
}

const build = spawnSync('npm', ['run', 'build'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, SKIP_IMAGE_OPTIMIZE: '1', CF_PAGES: '1' },
});
if (build.status !== 0) process.exit(build.status ?? 1);

const deploy = spawnSync('npx', ['wrangler', 'deploy'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: process.env,
});
process.exit(deploy.status ?? 1);