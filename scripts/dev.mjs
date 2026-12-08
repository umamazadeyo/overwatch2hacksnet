#!/usr/bin/env node
/**
 * Local dev with a larger Node heap — use: npm run dev:local
 */
import { spawn } from 'node:child_process';

const env = {
  ...process.env,
  NODE_OPTIONS: [
    process.env.NODE_OPTIONS ?? '',
    '--max-old-space-size=8192',
  ]
    .join(' ')
    .trim(),
};

const child = spawn('npx', ['astro', 'dev', '--host', '0.0.0.0'], {
  stdio: 'inherit',
  env,
  shell: true,
});

child.on('exit', (code) => process.exit(code ?? 1));