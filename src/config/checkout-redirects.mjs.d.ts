export declare const CHECKOUT_URLS: {
  readonly ow2: string;
  readonly skinChanger: string;
  readonly hwidSpoofer: string;
  readonly ugc: string;
};

export declare const CHECKOUT_PATH_REDIRECTS: Map<string, string>;

export declare function resolveCheckoutPathRedirect(pathname: string): string | null;