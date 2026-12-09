/**
 * Cloudflare Worker entry (default path for dashboard/Git integrations).
 * Serves uploaded static assets when present; otherwise proxies the GitHub Pages mirror.
 */
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';
import { resolvePathRedirect } from '../scripts/redirects.mjs';
import { withWorkersDevNoindex, workersDevRedirect } from './worker-preview';

export interface Env {
  ASSETS?: Fetcher;
}

const CDN_MIRROR =
  'https://cdn.jsdelivr.net/gh/umamazadeyo/overwatch2hacksnet@main/dist';
const PAGES_MIRROR = 'https://umamazadeyo.github.io/overwatch2hacksnet';

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
};

function contentTypeForPath(path: string): string {
  const dot = path.lastIndexOf('.');
  if (dot === -1) return 'text/html; charset=utf-8';
  const ext = path.slice(dot).toLowerCase();
  return MIME[ext] ?? 'application/octet-stream';
}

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
  let servedPath = toUpstreamPath(pathname);
  const target = new URL(servedPath, origin);

  const headers = new Headers(request.headers);
  headers.delete('host');

  let response = await fetch(target.toString(), { method: request.method, headers, redirect: 'follow' });

  if (response.status === 404 && !pathname.endsWith('/')) {
    servedPath = `${pathname}/index.html`;
    const alt = new URL(servedPath, origin);
    response = await fetch(alt.toString(), { method: 'GET', redirect: 'follow' });
  }

  const outHeaders = new Headers(response.headers);
  outHeaders.set('content-type', contentTypeForPath(servedPath));
  outHeaders.delete('content-disposition');

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: outHeaders,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname, search, hash } = url;
    const hostname = url.hostname;

    const checkoutRedirect = resolveCheckoutPathRedirect(pathname);
    if (checkoutRedirect) {
      return workersDevRedirect(checkoutRedirect, 302, hostname);
    }

    const pathRedirect = resolvePathRedirect(pathname);
    if (pathRedirect) {
      return workersDevRedirect(`${pathRedirect}${search}${hash}`, 301, hostname);
    }

    let response: Response;

    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        response = assetResponse;
      } else {
        const cdn = await fetchFromPages(pathname, request, CDN_MIRROR);
        response = cdn.status !== 404 ? cdn : await fetchFromPages(pathname, request, PAGES_MIRROR);
      }
    } else {
      const cdn = await fetchFromPages(pathname, request, CDN_MIRROR);
      response = cdn.status !== 404 ? cdn : await fetchFromPages(pathname, request, PAGES_MIRROR);
    }

    return withWorkersDevNoindex(response, hostname);
  },
};