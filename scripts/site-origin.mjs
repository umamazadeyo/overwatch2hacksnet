/** Shared production origin for postbuild scripts (sitemap, IndexNow). */
export const PUBLIC_SITE_ORIGIN = (process.env.PUBLIC_SITE_ORIGIN ?? 'https://overwatch2hacks.net')
  .trim()
  .replace(/\/+$/, '');