import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { mainTreatments } from '@/app/treatments/treatments.js';
import { bookingHref, mailHref } from '../../lib/links.js';
import Logo from '../ui/Logo.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import Reveal from '../ui/Reveal.jsx';
import Year from '../ui/Year.jsx';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Medical Store', to: '/medical-store' },
  { label: 'Contact', to: '/contact' },
];

const phones = ['+91 76657 16791', '+91 76657 34226'];

const link = 'inline-flex min-h-11 items-center text-white/85 underline-offset-4 hover:text-white hover:underline';

function Column({ title, index, children }) {
  return (
    <Reveal index={index}>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </Reveal>
  );
}

function Contact({ icon: Icon, children }) {
  return (
    <li className="flex gap-3 py-1.5 text-white/85">
      <Icon className="mt-1 size-4.5 shrink-0 text-accent" aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </li>
  );
}

export default function Footer() {
  const external = { target: '_blank', rel: 'noreferrer' };
  const contactLink = 'inline-block py-1 underline-offset-4 hover:text-white hover:underline [overflow-wrap:anywhere]';
  return (
    <footer className="on-dark px-2 pb-24 sm:px-3 md:pb-3">
      <div className="rounded-panel bg-brand text-white">
        <div className="shell py-14 lg:py-20">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_0.65fr_1fr_1.35fr] lg:gap-8">
            <div>
              <Link href="/" aria-label="Tambi Clinic, home" className="inline-block rounded-lg"><Logo onDark /></Link>
              <p className="mt-5 max-w-xs text-white/85">Homeopathy clinic with an in-house medical store in Jaipur.</p>
            </div>
            <Column index={1} title="Quick links">
              <ul>{quickLinks.map((n) => <li key={n.to}><Link href={n.to} className={link}>{n.label}</Link></li>)}</ul>
            </Column>
            <Column index={2} title="Treatments">
              <ul>{mainTreatments.map((t) => <li key={t.slug}><Link href={`/treatments/${t.slug}`} className={link}>{t.title}</Link></li>)}</ul>
            </Column>
            <Column index={3} title="Visit or contact us">
              <ul>
                <Contact icon={MapPin}>
                  <address className="not-italic">21 Champa Nagar, Gurjar Ki Thadi, Jaipur, Rajasthan</address>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=21%20Champa%20Nagar%2C%20Gurjar%20Ki%20Thadi%2C%20Jaipur"
                    {...external}
                    className={`${contactLink} font-semibold text-white`}
                  >
                    Open in Google Maps
                  </a>
                </Contact>
                <Contact icon={Phone}>
                  {phones.map((phone) => <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`} className={`${contactLink} mr-4`}>{phone}</a>)}
                </Contact>
                <Contact icon={WhatsAppIcon}>
                  <a href={bookingHref()} {...external} className={contactLink}>WhatsApp +91 76657 16791</a>
                </Contact>
                <Contact icon={Mail}><a href={mailHref()} className={contactLink}>tambimedicalstore@gmail.com</a></Contact>
                <Contact icon={Clock}>
                  <p className="py-1">Clinic: 10 AM to 2 PM, 5 PM to 9 PM</p>
                  <p className="py-1">Store: 7:30 AM to 10 PM</p>
                </Contact>
              </ul>
            </Column>
          </div>
          <div className="mt-12 border-t border-white/20 pt-8 text-white/85">
            
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8">
              <p>© <Year /> Tambi Clinic. All rights reserved.</p>
              <div className="flex flex-wrap gap-x-6">
                <Link href="/privacy-policy" className={link}>Privacy Policy</Link>
                <Link href="/terms-and-conditions" className={link}>Terms and Conditions</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
