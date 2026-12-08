/**
 * Cloudflare Worker entry (default path for dashboard/Git integrations).
 * Serves uploaded static assets when present; otherwise proxies the GitHub Pages mirror.
 */
export interface Env {
  ASSETS?: Fetcher;
}

const CDN_MIRROR =
  'https://cdn.jsdelivr.net/gh/umamazadeyo/overwatch2hacksnet@main/dist';
const PAGES_MIRROR = 'https://umamazadeyo.github.io/overwatch2hacksnet';

function toUpstreamPath(pathname: string): string {
  if (pathname === '/' || pathname === '') return '/index.html';
  if (pathname.endsWith('/')) return `${pathname}index.html`;
  const leaf = pathname.split('/').pop() ?? '';
  if (!leaf.includes('.')) return `${pathname}/index.html`;
  return pathname;
}

async function fetchFromPages(
  pathname: string,
  request: Request,
  origin: string = PAGES_MIRROR,
): Promise<Response> {
  const assetPath = toUpstreamPath(pathname);
  const target = new URL(assetPath, origin);

  const headers = new Headers(request.headers);
  headers.delete('host');

  let response = await fetch(target.toString(), { method: request.method, headers, redirect: 'follow' });

  if (response.status === 404 && !pathname.endsWith('/')) {
    const alt = new URL(`${pathname}/index.html`, origin);
    response = await fetch(alt.toString(), { method: 'GET', redirect: 'follow' });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) return assetResponse;
    }

    const cdn = await fetchFromPages(url.pathname, request, CDN_MIRROR);
    if (cdn.status !== 404) return cdn;
    return fetchFromPages(url.pathname, request, PAGES_MIRROR);
  },
};