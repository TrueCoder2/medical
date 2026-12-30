import { MapPin, Phone } from 'lucide-react';
import Heading from '../ui/Heading.jsx';
import Panel from '../ui/Panel.jsx';
import Reveal from '../ui/Reveal.jsx';
import AppointmentForm from './AppointmentForm.jsx';

const phones = ['+91 76657 16791', '+91 76657 34226'];

export default function AppointmentSection() {
  return (
    <Panel id="appointment" tint="bg-canvas" className="pb-2 sm:pb-3">
      <div className="shell grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* From tablet width up, this side stays in place while the form scrolls. */}
        <div className="md:sticky md:top-32 md:self-start">
          <Heading className="text-h2 md:max-lg:text-h3">Request an appointment</Heading>
          <Reveal>
            <p className="mt-5 max-w-md text-lead text-muted">
              Fill in your details and a time that suits you. WhatsApp will open with the message ready, and you press send.
            </p>
            <ul className="mt-8 grid gap-4 text-lead">
              {phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replaceAll(' ', '')}`} className="inline-flex min-h-11 items-center gap-3 font-semibold hover:underline">
                    <Phone className="size-5 text-brand" aria-hidden="true" /> {phone}
                  </a>
                </li>
              ))}
              <li className="flex gap-3 text-muted"><MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" /> 21 Champa Nagar, Gurjar Ki Thadi, Jaipur, Rajasthan</li>
            </ul>
          </Reveal>
        </div>
        <Reveal effect="lift"><AppointmentForm /></Reveal>
      </div>
    </Panel>
  );
}
