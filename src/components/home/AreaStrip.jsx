import { Baby, Bone, Droplets, Flower2, HeartPulse, Leaf, Salad, Wind } from 'lucide-react';
import Marquee from '../ui/Marquee.jsx';
import Reveal from '../ui/Reveal.jsx';

const areas = [
  { label: 'Skin concerns', icon: Droplets },
  { label: 'Hair and scalp', icon: Leaf },
  { label: 'Allergies', icon: Flower2 },
  { label: 'Respiratory health', icon: Wind },
  { label: 'Digestive health', icon: Salad },
  { label: 'Women’s health', icon: HeartPulse },
  { label: 'Child health', icon: Baby },
  { label: 'Joint and muscle pain', icon: Bone },
];

export default function AreaStrip() {
  return (
    <section aria-label="Consultation areas" className="py-8 lg:py-10">
      <Reveal>
        <Marquee label="Consultation areas" seconds={80} gap="gap-12" inline className="py-3">
          {areas.map(({ label, icon: Icon }) => (
            <span key={label} className="flex items-center gap-3 text-h5 font-medium whitespace-nowrap last:mr-6">
              <Icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden="true" />
              {label}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
