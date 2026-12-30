import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { bookingHref, mailHref } from '@/lib/links.js';
import AppointmentSection from '@/components/home/AppointmentSection.jsx';
import BookButton from '@/components/ui/BookButton.jsx';
import Button from '@/components/ui/Button.jsx';
import PageHero from '@/components/ui/PageHero.jsx';
import Reveal from '@/components/ui/Reveal.jsx';
import SettleImage from '@/components/ui/SettleImage.jsx';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon.jsx';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';

const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline [overflow-wrap:anywhere]';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact and Appointments | Tambi Clinic, Jaipur',
  description:
    'Call +91 76657 16791 or book on WhatsApp. Tambi Clinic is at 21 Champa Nagar, Gurjar Ki Thadi, Jaipur. See clinic and store timings, and a map.',
});

const phones = ['+91 76657 16791', '+91 76657 34226'];
const address = '21 Champa Nagar, Gurjar Ki Thadi, Jaipur, Rajasthan';
// Built from the address. Replace the link with your Google Business Profile if you have one.
const mapLink =
  'https://www.google.com/maps/search/?api=1&query=21%20Champa%20Nagar%2C%20Gurjar%20Ki%20Thadi%2C%20Jaipur';
const mapEmbed =
  'https://www.google.com/maps?q=21%20Champa%20Nagar%2C%20Gurjar%20Ki%20Thadi%2C%20Jaipur&z=16&output=embed';

export default function Contact() {
  const cards = [
    { icon: Phone, title: 'Call us', tint: 'bg-tint-green', body: phones.map((phone) => <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`} className={`${link} mr-5`}>{phone}</a>) },
    { icon: WhatsAppIcon, title: 'WhatsApp', tint: 'bg-tint-amber', body: <a href={bookingHref()} target="_blank" rel="noreferrer" className={link}>+91 76657 16791</a> },
    { icon: Mail, title: 'Email', tint: 'bg-tint-clay', body: <a href={mailHref()} className={link}>tambimedicalstore@gmail.com</a> },
    {
      icon: Clock,
      title: 'Opening hours',
      tint: 'bg-canvas',
      body: <div className="grid gap-2 py-2"><p>Clinic: 10 AM to 2 PM, <span className="whitespace-nowrap">5 PM to 9 PM</span></p><p>Store: 7:30 AM to 10 PM</p></div>,
    },
  ];
  return (
    <>
      <JsonLd />
      <PageHero
        title="Contact Tambi Clinic"
        text="Call us, send a WhatsApp message or visit us at Gurjar Ki Thadi, Jaipur."
        image={{
          src: 'https://images.unsplash.com/photo-1671493229048-4dddd00ca84a',
          alt: 'Two amber medicine bottles standing in soft daylight',
        }}
      >
        <BookButton />
      </PageHero>
      <section className="py-section">
        <div className="shell">
          <h2 className="sr-only">Contact details</h2>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(({ icon: Icon, title, tint, body }, i) => (
              <Reveal as="li" effect="lift" key={title} index={i} className={`rounded-card p-7 ${tint}`}>
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-brand text-white"><Icon className="size-6" strokeWidth={1.75} /></span>
                <h3 className="mt-8 mb-1 text-h5">{title}</h3>
                {body}
              </Reveal>
            ))}
          </ul>
          <div className="mt-5 grid overflow-hidden rounded-card bg-canvas lg:grid-cols-[0.7fr_1.3fr]">
            <div className="p-7 lg:p-10">
              <h2 className="text-h3">Find us</h2>
              <address className="mt-5 flex gap-3 text-lead text-muted not-italic"><MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" /> {address}</address>
              <Button href={mapLink} className="mt-8">Open in Google Maps</Button>
              <SettleImage
                src="/photos/clinic-street.webp"
                alt="The row of shops where the clinic is located, seen from the street"
                position="20% 80%"
                className="mt-8 h-56 sm:h-72 lg:h-60"
              />
            </div>
            <iframe title={`Map showing Tambi Clinic at ${address}`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full border-0 lg:h-full" />
          </div>
        </div>
      </section>
      <AppointmentSection />
    </>
  );
}
