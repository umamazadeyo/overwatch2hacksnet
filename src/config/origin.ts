/** Canonical production origin for SEO (never workers.dev). */
const DEFAULT_ORIGIN = 'https://overwatch2hacks.net';

export function normalizeSiteOrigin(raw: string | undefined): string {
  const value = (raw ?? DEFAULT_ORIGIN).trim();
  if (!value) return DEFAULT_ORIGIN;
  return value.replace(/\/+$/, '');
}

/** Set at build time via `PUBLIC_SITE_ORIGIN` (see `.env.example`). */
export const PUBLIC_SITE_ORIGIN = normalizeSiteOrigin(
  import.meta.env.PUBLIC_SITE_ORIGIN as string | undefined,
);