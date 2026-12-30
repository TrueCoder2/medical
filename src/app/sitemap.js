import { absoluteUrl, siteUrl } from '../lib/siteUrl.js';
import { treatments } from './treatments/treatments.js';

export const dynamic = 'force-static';

// Add new pages here. Treatment pages are added automatically.
const paths = [
  '/',
  '/about',
  '/treatments',
  ...treatments.map((t) => `/treatments/${t.slug}`),
  '/medical-store',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

export default function sitemap() {
  if (!siteUrl) return [];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
