import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

const githubPages = process.env.GITHUB_PAGES === '1' || process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: githubPages ? 'https://umamazadeyo.github.io' : 'https://overwatch2hacks.net',
  base: githubPages ? '/overwatch2hacksnet' : undefined,
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/products/overwatch-2-hacks/',
    '/cheats/lite/': '/products/overwatch-2-hacks/lite/',
    '/cheats/pro/': '/products/overwatch-2-hacks/pro/',
    '/cheats/elite/': '/products/overwatch-2-hacks/elite/',
    '/cheats/compare/': '/blog/overwatch-2-lite-vs-pro/',
    '/contact/': '/support/',
    '/products/overwatch-2-hacks/ugc/': '/products/overwatch-2-hacks/',
    '/products/overwatch-2-hacks/unlock-all/': '/products/overwatch-2-hacks/',
    '/go/ugc/': '/products/overwatch-2-hacks/',
    '/go/skin-changer/': '/products/overwatch-2-hacks/',
    '/blog/overwatch-2-skin-changer-guide/': '/blog/overwatch-2-elite-tier-guide/',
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
