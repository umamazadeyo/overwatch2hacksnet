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

## Cloudflare (Workers — `*.workers.dev`)

The live hostname `overwatch2hacksnet.*.workers.dev` is a **Worker**, not a bare static bucket. The default “Hello world” worker must be replaced by this repo’s **static assets** setup (`worker/index.ts` + `dist/`).

From your machine (after `npx wrangler login`):

```bash
npm install
npm run deploy:worker
```

In **Workers & Pages → overwatch2hacksnet → Settings → Builds** (Git-connected Worker):

| Setting | Value |
|--------|--------|
| **Build command** | `npm run deploy:worker` |
| **Deploy command** | *(leave empty — `wrangler deploy` runs in the build command)* |
| **Root directory** | `/` |
| **Environment variables** | `NODE_VERSION` = `22`, `NODE_OPTIONS` = `--max-old-space-size=8192` |

Do **not** keep the dashboard’s default Worker script that returns “Hello world”; this repo’s `wrangler.toml` + `worker/index.ts` serve the Astro `dist/` output.

## Cloudflare Pages (`*.pages.dev`, optional)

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