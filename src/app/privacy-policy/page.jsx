import LegalPage from '@/components/ui/LegalPage.jsx';
import { pageMetadata } from '@/lib/seo.js';

export const metadata = pageMetadata({
  path: '/privacy-policy',
  title: 'Privacy Policy | Tambi Clinic',
  description: 'How Tambi Clinic handles the details you share through this website.',
});

const sections = [
  {
    h: 'What we collect',
    p: 'When you request an appointment we ask for your name, phone number, treatment type, and preferred date and time. Your email address and message are optional. Please do not include more health details than you are comfortable sharing.',
  },
  {
    h: 'How the form works',
    p: 'The booking buttons and the appointment form open WhatsApp with a message ready for you to send to the clinic. Nothing is sent until you press send in WhatsApp. This website does not store what you type.',
  },
  {
    h: 'How we use your details',
    p: 'We use your details to reply to you, arrange your appointment and prepare for your visit. We do not sell your information or use it for advertising.',
  },
  {
    h: 'Other services',
    p: 'Some photographs load from Unsplash and the contact page map loads from Google. These services receive technical information such as your IP address, and Google may set cookies. WhatsApp handles your messages under its own privacy policy, and so does your email provider if you email us.',
  },
  {
    h: 'Cookies',
    p: 'This website does not set its own cookies and does not use analytics or advertising trackers.',
  },
  {
    h: 'How long we keep information',
    p: 'We keep appointment messages for [Retention period]. Patient records are kept for as long as medical record rules require.',
  },
  {
    h: 'Your choices',
    p: 'You can ask to see, correct or delete the details you have sent us, or withdraw your consent. Email tambimedicalstore@gmail.com or call +91 76657 16791.',
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="2026-11-01"
      intro="This policy explains what happens to your information when you use the Tambi Clinic website."
      sections={sections}
    />
  );
}
