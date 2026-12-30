import { Clock, Mail, PackageSearch, Pill } from 'lucide-react';
import { mailHref, tints, whatsappHref } from '@/lib/links.js';
import Button from '@/components/ui/Button.jsx';
import Heading from '@/components/ui/Heading.jsx';
import IconBadge from '@/components/ui/IconBadge.jsx';
import PageHero from '@/components/ui/PageHero.jsx';
import Panel from '@/components/ui/Panel.jsx';
import Reveal from '@/components/ui/Reveal.jsx';
import SettleImage from '@/components/ui/SettleImage.jsx';
import Text from '@/components/ui/Text.jsx';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.jsx';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';

const enquiry = `Hello Tambi Medical Store, I would like to ask about a medicine.\nName and strength:\nQuantity:`;

export const metadata = pageMetadata({
  path: '/medical-store',
  title: 'Tambi Medical Store | Gurjar Ki Thadi, Jaipur',
  description:
    'Our in-house medical store at Gurjar Ki Thadi, Jaipur is open 7:30 AM to 10 PM. Bring your prescription, or ask on WhatsApp if a medicine is in stock.',
});

const services = [
  {
    icon: Pill,
    title: 'Prescription dispensing',
    text: 'Bring your prescription and our team will dispense it and explain the label.',
  },
  {
    icon: PackageSearch,
    title: 'Medicine availability',
    text: 'Message us first and we will check whether your medicine is in stock.',
  },
  { icon: Clock, title: 'Store hours', text: '7:30 AM to 10 PM' },
];

const notices = [
  'Read the label and follow the directions from your doctor or pharmacist.',
  'Tell us about allergies, pregnancy, breastfeeding and other medicines you take.',
  'We cannot supply a prescription medicine without a valid prescription.',
];

export default function MedicalStore() {
  return (
    <>
      <JsonLd />
      <PageHero
        title="Medical store at Gurjar Ki Thadi, Jaipur"
        text="We dispense prescriptions beside the clinic, and our staff will explain how to take your medicine."
        image={{
          src: '/photos/store-counter.webp',
          alt: 'Tambi Homeopathy Store and Clinic counter with shelves of medicines behind it',
        }}
      >
        <Button to="#ask">Ask about a medicine</Button>
      </PageHero>
      <section className="py-section">
        <div className="shell">
          <h2 className="max-w-3xl text-h3">How the store can help</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" effect="lift" key={s.title} index={i} className={`rounded-card p-7 lg:p-8 ${tints[i]}`}>
                <IconBadge icon={s.icon} />
                <h3 className="mt-10 text-h5">{s.title}</h3>
                <p className="mt-3 text-lead text-muted"><Text>{s.text}</Text></p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Panel id="ask" tint="bg-tint-green">
        <Reveal className="shell text-center">
          <Heading>Ask about a medicine</Heading>
          <p className="mx-auto mt-5 max-w-xl text-lead text-muted">
            Tell us the medicine name, strength and quantity. For prescription medicines, keep your prescription ready.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={whatsappHref(enquiry)} icon={WhatsAppIcon}>Ask on WhatsApp</Button>
            <Button variant="outline" href={mailHref('Medicine enquiry', enquiry)} icon={Mail}>Send an email</Button>
          </div>
        </Reveal>
      </Panel>
      <section className="py-section">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="group">
            <SettleImage
              src="/photos/store-entrance.webp"
              alt="Medical store counter and glass shelves, with the street outside the entrance"
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="aspect-4/3"
            />
          </div>
          <Reveal>
            <h2 className="text-h3">Before you take any medicine</h2>
            <ul className="mt-6">{notices.map((n) => <li key={n} className="border-b border-line py-5 text-lead text-muted">{n}</li>)}</ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
