// Cloudflare → Workers → overwatch2hacksnet → Quick edit → REPLACE ALL → Deploy
const CDN = 'https://cdn.jsdelivr.net/gh/umamazadeyo/overwatch2hacksnet@main/dist';
function assetPath(p) {
  if (p === '/' || p === '') return '/index.html';
  if (p.endsWith('/')) return p + 'index.html';
  if (!p.split('/').pop().includes('.')) return p + '/index.html';
  return p;
}
export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const url = CDN + assetPath(pathname);
    let res = await fetch(url, { cf: { cacheTtl: 300 } });
    if (res.status === 404 && !pathname.endsWith('/')) {
      res = await fetch(CDN + pathname + '/index.html', { cf: { cacheTtl: 300 } });
    }
    const headers = new Headers(res.headers);
    headers.set('cache-control', 'public, max-age=120');
    return new Response(res.body, { status: res.status, headers });
  },
};