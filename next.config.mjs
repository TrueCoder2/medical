import { siteUrl } from './src/lib/siteUrl.js';

if (process.env.NODE_ENV === 'production' && !siteUrl) {
  console.warn('NEXT_PUBLIC_SITE_URL is not set: canonical links, sitemap entries and social preview images are skipped.');
}

/** @type {import('next').NextConfig} */
export default {
  // Writes a complete HTML file for every page to /out, so the site runs on any host.
  output: 'export',
  // /about becomes /about/index.html, which every static host can serve.
  trailingSlash: true,
  turbopack: { root: import.meta.dirname },
};
