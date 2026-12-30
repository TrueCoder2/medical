import { Clock, PackageSearch, Pill } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Heading from '../ui/Heading.jsx';
import IconBadge from '../ui/IconBadge.jsx';
import Reveal from '../ui/Reveal.jsx';
import SettleImage from '../ui/SettleImage.jsx';
import Text from '../ui/Text.jsx';

const points = [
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

export default function StoreSection() {
  return (
    <section className="py-section">
      <div className="shell grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-5">
        <div className="group">
          <SettleImage
            src="/photos/store-shelves.webp"
            alt="Glass-fronted shelves filled with medicines in the medical store"
            position="45% 50%"
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="h-80 sm:h-[28rem] lg:h-full"
          />
        </div>
        <div className="rounded-card bg-canvas p-6 sm:p-10 xl:p-14">
          <Reveal>
            <Heading>Our in-house medical store</Heading>
            <p className="mt-5 max-w-xl text-lead text-muted">
              The store is part of the clinic, so you can collect your medicine after your consultation and ask about it before you leave.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-7 border-t border-line pt-8">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} index={i} className="flex gap-5">
                <IconBadge icon={p.icon} className="bg-white text-brand" />
                <div>
                  <h3 className="text-h5">{p.title}</h3>
                  <p className="mt-1 max-w-lg text-muted"><Text>{p.text}</Text></p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10"><Button to="/medical-store#ask">Ask about a medicine</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
