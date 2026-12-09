/** Checkout destinations keyed by internal product id (catalog products only). */
export const CHECKOUT_URLS = {
  ow2: 'https://zadeyo.com/go/UMAMA?to=%2Fproducts%2Foverwatch-2&sf=zadeyo',
  hwidSpoofer: 'https://zadeyo.com/go/UMAMA?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
};

/** Checkout paths → external product URLs (used by Node serve + Worker). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/overwatch-2', CHECKOUT_URLS.ow2],
  ['/go/overwatch-2/', CHECKOUT_URLS.ow2],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}