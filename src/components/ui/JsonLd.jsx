import { mainTreatments } from '@/app/treatments/treatments.js';
import { absoluteUrl, siteUrl } from '../../lib/siteUrl.js';

/** Clinic details that Google reads. They are not visible on the page. */
const clinic = {
  '@type': 'MedicalClinic',
  '@id': `${siteUrl}/#clinic`,
  name: 'Tambi Clinic',
  description: 'Homeopathy clinic with an in-house medical store in Jaipur.',
  ...(siteUrl && { url: siteUrl, image: `${siteUrl}/og-image.jpg` }),
  telephone: '+917665716791',
  email: 'tambimedicalstore@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '21 Champa Nagar, Gurjar Ki Thadi',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    addressCountry: 'IN',
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=21%20Champa%20Nagar%2C%20Gurjar%20Ki%20Thadi%2C%20Jaipur',
  availableService: mainTreatments.map((t) => ({ '@type': 'MedicalTherapy', name: `${t.title} consultation` })),
  department: { '@type': 'Pharmacy', name: 'Tambi Medical Store', telephone: '+917665716791' },
};

const breadcrumbs = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Home', to: '/' }, ...crumbs].map(({ label, to }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: label,
    item: absoluteUrl(to),
  })),
});

/** Search data for one page, readable by Google. */
export default function JsonLd({ crumbs }) {
  const graph = crumbs && siteUrl ? [clinic, breadcrumbs(crumbs)] : [clinic];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }}
    />
  );
}
