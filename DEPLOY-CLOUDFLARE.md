# Fix "Hello world" on overwatch2hacksnet.*.workers.dev

That text is **Cloudflare’s default Worker script**, not your Astro site. The site only appears after **`wrangler deploy`** uploads `dist/`.

## Option A — GitHub Actions (recommended)

1. [Create an API token](https://dash.cloudflare.com/profile/api-tokens) → **Edit Cloudflare Workers** template → Create.
2. Copy your **Account ID** from Workers & Pages → overview (right column).
3. GitHub repo **Settings → Secrets and variables → Actions** → New repository secret:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. **Actions** → **Deploy Cloudflare Worker** → **Run workflow** (or push to `main`).

## Option B — Cloudflare dashboard (Git)

Workers & Pages → **overwatch2hacksnet** → **Settings** → **Build**:

| Field | Value |
|-------|--------|
| **Build command** | `npx wrangler deploy` |
| **Root directory** | `/` |

Remove any **Quick edit** Worker code that returns `Hello world` — deploys must come from this repo’s `wrangler.toml` (assets-only, `directory = "./dist"`).

Retry deployment.

## Option C — Your computer

```bash
npm install
npx wrangler login
npm run deploy:live
```

`deploy:live` builds then runs `wrangler deploy`.