import { absoluteUrl, siteUrl } from './siteUrl.js';

/** Next.js metadata for one page. The title and description are written in the page itself. */
export function pageMetadata({ path, title, description }) {
  return {
    title,
    description,
    ...(siteUrl && { alternates: { canonical: absoluteUrl(path) } }),
    openGraph: {
      type: 'website',
      siteName: 'Tambi Clinic',
      locale: 'en_IN',
      title,
      description,
      ...(siteUrl && {
        url: absoluteUrl(path),
        images: [{ url: `${siteUrl}/og-image.jpg`, width: 1200, height: 630, alt: 'Tambi Clinic, homeopathy clinic and medical store in Jaipur' }],
      }),
    },
    twitter: { card: 'summary_large_image' },
  };
}
