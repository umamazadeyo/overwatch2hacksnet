/** Cloudflare Workers preview host — never use for canonical SEO. */
export function isWorkersDevHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === 'workers.dev' || host.endsWith('.workers.dev');
}

export function withWorkersDevNoindex(response: Response, hostname: string): Response {
  if (!isWorkersDevHost(hostname)) return response;
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function workersDevRedirect(url: string, status: number, hostname: string): Response {
  const headers = new Headers({ Location: url });
  if (isWorkersDevHost(hostname)) {
    headers.set('X-Robots-Tag', 'noindex');
  }
  return new Response(null, { status, headers });
}