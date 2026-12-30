import { siteUrl } from '../lib/siteUrl.js';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(siteUrl && { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
