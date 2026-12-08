#!/usr/bin/env node
/** Ensure native sharp bindings exist after npm ci (common first-deploy failure on CI). */
import { spawnSync } from 'node:child_process';

async function main() {
  try {
    const sharp = await import('sharp');
    await sharp.default({ create: { width: 1, height: 1, channels: 3, background: '#000' } }).png().toBuffer();
    return;
  } catch (err) {
    console.warn('postinstall: sharp check failed, running npm rebuild sharp…', err?.message ?? err);
  }

  const result = spawnSync('npm', ['rebuild', 'sharp', '--foreground-scripts'], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.status !== 0) {
    console.warn('postinstall: sharp rebuild returned non-zero; Astro build may still work for static assets.');
  }
}

main();