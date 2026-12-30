import Counter from '../ui/Counter.jsx';
import Reveal from '../ui/Reveal.jsx';
import SettleImage from '../ui/SettleImage.jsx';
import Statement from './Statement.jsx';

// To show a real figure, replace null with the number, for example value: 12.
const counters = [
  { value: 30, suffix: '+', label: 'Years of practice' },
  { value: 5000, suffix: '+', label: 'Patients seen' },
  { value: 3, suffix: '', label: 'Qualified doctors' },
];

const founder = { name: 'Aman Tambi', role: 'Founder' };

export function Counters({ className = '' }) {
  return (
    <dl className={`grid gap-x-6 gap-y-8 sm:grid-cols-[repeat(3,auto)] ${className}`}>
      {counters.map((c, i) => (
        <Reveal key={c.label} index={i} className="flex flex-col-reverse justify-end border-t border-line pt-5">
          <dt className="mt-1 text-muted">{c.label}</dt>
          <dd className="flex min-h-[1.2em] items-center text-h2 font-semibold">
            <Counter {...c} className={c.value == null ? 'text-h5 tracking-normal' : ''} />
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

/** Founder portrait with name, for the Home and About pages. */
export function FounderPhoto({ className = '' }) {
  return (
    <figure className={`group relative ${className}`}>
      <SettleImage
        src="/photos/founder-aman-tambi.webp"
        alt={`Portrait of ${founder.name}, ${founder.role.toLowerCase()} of Tambi Clinic`}
        position="50% 0%"
        drift={false}
        className="size-full"
      />
      <figcaption className="absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-white px-4 py-3">
        <span className="block font-semibold">{founder.name}</span>
        <span className="block text-muted">{founder.role}</span>
      </figcaption>
    </figure>
  );
}

/** Front of the store, for the Home and About pages. */
export function StoreFrontPhoto({ className = '' }) {
  return (
    <div className={`group ${className}`}>
      <SettleImage
        src="/photos/store-front.webp"
        alt="Front of Tambi Homoeo Store and Clinic, with its red and blue signboard above glass doors"
        position="5% 0%"
        drift={false}
        className="size-full"
      />
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="py-section">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
          <Reveal as="h2" className="text-h4 lg:pt-1.5">Homeopathy clinic in Jaipur</Reveal>
          <Statement className="text-h3 font-semibold">
            Our doctors ask about your health history, sleep, food and daily routine before they suggest anything. Then they explain the plan in simple words, so you know what to do at home.
          </Statement>
        </div>
        <div className="mt-14 grid items-end gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-12">
          <Counters />
          <div className="grid gap-4 sm:grid-cols-[0.75fr_1.25fr] sm:gap-5">
            <FounderPhoto className="h-96 sm:h-80" />
            <StoreFrontPhoto className="h-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
