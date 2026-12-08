# Fix Hello World in 60 seconds

Your `wrangler login` did **not** finish (no token saved on disk). The live Worker is still the dashboard default.

## Steps

1. Open: https://dash.cloudflare.com → **Workers & Pages** → **overwatch2hacksnet**
2. Click **Edit code** (or **Quick edit**)
3. **Select all** (Ctrl+A) → **Delete**
4. Open file **`cloudflare-dashboard-worker.js`** in this project → **Ctrl+A, Ctrl+C**
5. **Paste** into Cloudflare editor → **Deploy**
6. Wait 10 seconds → open https://overwatch2hacksnet.umaimaroziroti.workers.dev/

Site files are on GitHub + jsDelivr CDN (`dist/` is committed). The pasted worker proxies that CDN.

## Permanent fix (optional, 2 min)

1. https://dash.cloudflare.com/profile/api-tokens → **Create Token** → template **Edit Cloudflare Workers**
2. Copy token + Account ID from Workers overview
3. Create file **`.env`** in project root:

```
CLOUDFLARE_API_TOKEN=paste_token_here
CLOUDFLARE_ACCOUNT_ID=paste_account_id_here
```

4. Run: `npm run deploy:token`