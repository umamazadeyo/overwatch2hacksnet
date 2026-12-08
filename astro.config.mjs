import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

const githubPages = process.env.GITHUB_PAGES === '1' || process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: githubPages ? 'https://umamazadeyo.github.io' : 'https://dotacheats.com',
  base: githubPages ? '/overwatch2hacksnet' : undefined,
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/products/dota-2-cheats/',
    '/cheats/lite/': '/products/dota-2-cheats/',
    '/cheats/pro/': '/products/dota-2-cheats/',
    '/cheats/elite/': '/products/dota-2-cheats/elite/',
    '/cheats/compare/': '/blog/dota-2-lite-vs-pro/',
    '/contact/': '/support/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  server: {
    host: true,
    port: 4321,
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Avoid Rust dep-optimizer OOM on low-memory machines during first page load.
      noDiscovery: true,
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
    },
  },
  build: {
    inlineStylesheets: 'always',
  },
});
