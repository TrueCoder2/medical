import LegalPage from '@/components/ui/LegalPage.jsx';
import { pageMetadata } from '@/lib/seo.js';

export const metadata = pageMetadata({
  path: '/terms-and-conditions',
  title: 'Terms and Conditions | Tambi Clinic',
  description: 'The terms for using the Tambi Clinic website and requesting an appointment.',
});

const sections = [
  {
    h: 'General information only',
    p: 'The content on this website is for general education. It is not a diagnosis, a prescription or a substitute for a consultation. Using the website does not make you a patient of the clinic.',
  },
  {
    h: 'Emergencies',
    p: 'Do not use this website or WhatsApp in an emergency. Contact your local emergency services or go to the nearest hospital.',
  },
  {
    h: 'Treatment and results',
    p: 'Every patient is different, and we do not promise a cure or any particular result. Homeopathic care does not replace emergency or conventional care. Do not stop or change a prescribed medicine without speaking to the doctor who prescribed it.',
  },
  {
    h: 'Appointments',
    p: 'A message or form sent through WhatsApp is a request, not a confirmed booking. Your appointment is fixed once our team has agreed a time with you. Please give correct details and tell us about your medical history, allergies and current medicines.',
  },
  {
    h: 'Changing or cancelling an appointment',
    p: '[Cancellation and rescheduling policy]',
  },
  {
    h: 'Fees and refunds',
    p: 'This website does not take payments. Ask us about fees before your visit. [Payment and refund policy]',
  },
  {
    h: 'Medical store',
    p: 'An enquiry about a medicine is not an order. Stock and prices are confirmed only when our team replies. We cannot supply a prescription medicine without a valid prescription.',
  },
  {
    h: 'Using this website',
    p: 'Please use the website lawfully. Do not send false booking requests, pretend to be someone else, or try to damage or disrupt the website.',
  },
  {
    h: 'Text and photographs',
    p: 'The Tambi Clinic name, logo and website text may not be copied for commercial use without our permission. Photographs belong to the clinic or to their owners, and are used under licence where needed.',
  },
  {
    h: 'Other services',
    p: 'The website links to WhatsApp and Google Maps. These services have their own terms, and we do not control them.',
  },
  {
    h: 'Our responsibility',
    p: 'We try to keep the website correct and available, but we cannot promise that it will always be complete, up to date or free of interruptions. Nothing in these terms removes any right or responsibility that the law does not allow us to limit.',
  },
  {
    h: 'Changes and governing law',
    p: 'We may update these terms, and the date at the top shows the latest version. These terms are governed by the laws of India. Disputes will be handled by the courts of [City for legal disputes].',
  },
  {
    h: 'Contact us',
    p: 'For questions about these terms, email tambimedicalstore@gmail.com or call +91 76657 16791.',
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="2026-11-01"
      intro="These terms apply when you use the Tambi Clinic website or contact us through it. If you do not agree with them, please do not use the website."
      sections={sections}
    />
  );
}
