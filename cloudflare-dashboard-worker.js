// Paste this ENTIRE file into Cloudflare dashboard:
// Workers → overwatch2hacksnet → Quick edit → replace all → Save and deploy
//
// Requires GitHub Pages mirror (enable Pages + run "Deploy GitHub Pages" workflow first)
// OR re-deploy via: npm run deploy:live after wrangler login

const MIRROR = 'https://umamazadeyo.github.io/overwatch2hacksnet';

function assetPath(pathname) {
  if (pathname === '/' || pathname === '') return '/index.html';
  if (pathname.endsWith('/')) return `${pathname}index.html`;
  const leaf = pathname.split('/').pop() || '';
  if (!leaf.includes('.')) return `${pathname}/index.html`;
  return pathname;
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const primary = new URL(assetPath(pathname), MIRROR);
    let res = await fetch(primary.toString(), { redirect: 'follow' });
    if (res.status === 404 && !pathname.endsWith('/')) {
      res = await fetch(new URL(`${pathname}/index.html`, MIRROR).toString(), { redirect: 'follow' });
    }
    return new Response(res.body, { status: res.status, headers: res.headers });
  },
};