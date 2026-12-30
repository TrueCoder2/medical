/** Public address of the site, without a trailing slash. Empty until NEXT_PUBLIC_SITE_URL is set. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '');

export const absoluteUrl = (path) => siteUrl + (path === '/' ? '/' : `${path}/`);
