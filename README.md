# overwatch2hacks.net

Astro static site.

## Localhost

```bash
npm install
npm run dev
```

Open **http://localhost:4321** (Astro default). The dev script uses a larger Node heap and binds `0.0.0.0` for LAN access.

Production-like preview after a build:

```bash
npm run build
npm run preview
```

## Cloudflare Pages (first deploy)

In **Workers & Pages → your project → Settings → Builds**:

| Setting | Value |
|--------|--------|
| **Framework preset** | Astro (or None) |
| **Build command** | `npm run deploy` |
| **Build output directory** | `dist` |
| **Root directory** | `/` |
| **Environment variables** | `NODE_VERSION` = `22`, `NODE_OPTIONS` = `--max-old-space-size=8192` |

The repo includes `wrangler.toml` with `pages_build_output_dir = "dist"` and `.node-version` for Node 22.

**Why the first deploy often failed before**

1. **`npm run deploy` did not exist** — it now runs the same pipeline as `npm run build`.
2. **`sharp` native bindings** — `postinstall` verifies/rebuilds `sharp` after `npm ci`.
3. **Image optimization + OOM** — on Cloudflare (`CF_PAGES`), image re-optimization is skipped because WebP variants are already in `public/`; the build script also raises the Node heap for `astro build`.

Install command in Cloudflare should stay the default: **`npm ci`** (or `npm install`).

Optional env vars in Cloudflare: `INDEXNOW_KEY`, `INDEXNOW_HOST` (IndexNow is skipped if unset).