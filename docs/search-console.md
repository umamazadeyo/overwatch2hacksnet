# Search Console workflow (overwatch2hacks.net)

1. Open [Google Search Console](https://search.google.com/search-console) and add the **domain** property for `overwatch2hacks.net` if it is not already there.
2. Under **Sitemaps**, submit: `https://overwatch2hacks.net/sitemap.xml`

## High-priority URL focus

| Intent | Primary URL |
| --- | --- |
| overwatch 2 hacks (homepage) | `/` |
| buy overwatch 2 hacks | `/products/overwatch-2-hacks/` |
| overwatch 2 aimbot | `/products/overwatch-2-hacks/pro/` |
| overwatch 2 ESP / wallhack | `/products/overwatch-2-hacks/lite/` |
| best overwatch 2 cheats | `/products/overwatch-2-hacks/elite/` |
| buy overwatch 2 cheats (guide) | `/blog/how-to-buy-overwatch-2-hacks/` |
| OW2 utilities | `/products/overwatch-2-hacks/utilities/` |

Edit titles and descriptions in `src/config/pageSeo.ts`, `src/data/productSeo.ts`, and `src/data/blog/seoMeta.ts`, then rebuild and redeploy.