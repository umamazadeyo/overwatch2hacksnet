// Cloudflare → Workers → overwatch2hacksnet → Quick edit → REPLACE ALL → Deploy
// Bump commit SHA after each push that updates dist/ (jsDelivr @main can lag behind GitHub).
const CDN = 'https://cdn.jsdelivr.net/gh/umamazadeyo/overwatch2hacksnet@202a97e/dist';

const MIME = {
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

function isWorkersDevHost(hostname) {
  const host = (hostname || '').toLowerCase();
  return host === 'workers.dev' || host.endsWith('.workers.dev');
}

function withWorkersDevNoindex(response, hostname) {
  if (!isWorkersDevHost(hostname)) return response;
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex');
  return new Response(response.body, { status: response.status, headers });
}

function assetPath(p) {
  if (p === '/' || p === '') return '/index.html';
  if (p.endsWith('/')) return p + 'index.html';
  if (!p.split('/').pop().includes('.')) return p + '/index.html';
  return p;
}

function contentTypeForPath(path) {
  const dot = path.lastIndexOf('.');
  if (dot === -1) return 'text/html; charset=utf-8';
  const ext = path.slice(dot).toLowerCase();
  return MIME[ext] || 'application/octet-stream';
}

function proxiedResponse(res, servedPath, hostname) {
  const headers = new Headers(res.headers);
  headers.set('content-type', contentTypeForPath(servedPath));
  headers.set('cache-control', 'public, max-age=120');
  headers.delete('content-disposition');
  return withWorkersDevNoindex(
    new Response(res.body, { status: res.status, headers }),
    hostname,
  );
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const { pathname } = url;
    const hostname = url.hostname;
    let served = assetPath(pathname);
    let res = await fetch(CDN + served, { cf: { cacheTtl: 300 } });
    if (res.status === 404 && !pathname.endsWith('/')) {
      served = pathname + '/index.html';
      res = await fetch(CDN + served, { cf: { cacheTtl: 300 } });
    }
    return proxiedResponse(res, served, hostname);
  },
};