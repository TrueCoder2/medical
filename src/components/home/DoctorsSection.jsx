import { ExternalLink } from 'lucide-react';
import { tints } from '../../lib/links.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Text from '../ui/Text.jsx';

const doctors = [
  {
    name: 'Dr. Hemlata Bharti',
    initials: 'HB',
    role: 'Physician',
    qualification: 'BHMS',
    qualificationFull: 'Bachelor of Homeopathic Medicine and Surgery,(वरिष्ठ चिकित्सा अधिकारी)',
    hours: ['10 AM to 2 PM', '5 PM to 9 PM'],
    photo: { src: '/photos/dr-hemlata-bharti.webp', alt: 'Illustrated portrait of Dr. Hemlata Bharti' },
    links: [], // e.g. [{ label: 'LinkedIn', href: 'https://...' }]
  },
  {
    name: 'Dr. Prerna',
    initials: 'P',
    role: 'Physician',
    qualification: 'BHMS',
    qualificationFull: 'Bachelor of Homeopathic Medicine and Surgery',
    hours: ['10 AM to 2 PM', '5 PM to 9 PM'],
    photo: { src: '/photos/dr-prerna.webp', alt: 'Illustrated portrait of Dr. Prerna' },
    links: [],
  },
  {
    name: 'Dr. Anil Sharma',
    initials: 'AS',
    role: 'Physician',
    qualification: 'MBBS, MD',
    qualificationFull: 'Doctor of Medicine, (वरिष्ठ चिकित्सा अधिकारी)',
    hours: ['10 AM to 2 PM', '5 PM to 9 PM'],
    photo: { src: '/photos/dr-anil-sharma.webp', alt: 'Illustrated portrait of Dr. Anil Sharma' },
    links: [],
  },
];

function DoctorCard({ doctor, index }) {
  return (
    <article className={`group flex h-full flex-col rounded-card p-2.5 transition-transform duration-500 ease-soft hover:-translate-y-1.5 ${tints[index % tints.length]}`}>
      <div className="relative h-72 overflow-hidden rounded-3xl lg:h-80">
        {doctor.photo ? (
          <img src={doctor.photo.src} alt={doctor.photo.alt} loading="lazy" decoding="async" className="size-full object-cover object-[50%_12%] transition-transform duration-700 ease-soft group-hover:scale-[1.04]" />
        ) : (
          <div className="grid size-full place-items-center">
            <svg viewBox="0 0 32 40" aria-hidden="true" className="absolute top-3 h-[82%] w-auto fill-white transition-transform duration-700 ease-soft group-hover:scale-[1.04]">
              <path d="M16 1.500C25.500 11.500 31 18.800 31 25a15 14 0 0 1-30 0C1 18.800 6.500 11.500 16 1.500Z" />
            </svg>
            <span aria-hidden="true" className="relative text-h2 font-semibold text-brand">{doctor.initials}</span>
            <p className="absolute bottom-3 text-sm"><Text>{`[Photo of ${doctor.name}]`}</Text></p>
          </div>
        )}
      </div>
      <div className="mt-2.5 flex-1 rounded-3xl bg-white p-6">
        <h3 className="text-h5">{doctor.name}</h3>
        <p className="mt-1 text-lead text-muted">{doctor.role}</p>
        <p className="mt-3 font-semibold text-brand">{doctor.qualification}</p>
        <p className="text-muted"><Text>{doctor.qualificationFull}</Text></p>
        <dl className="mt-5 grid gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1"><dt className="text-muted">Available</dt><dd className="font-semibold">{doctor.hours.map((h) => <span key={h} className="block">{h}</span>)}</dd></div>
        </dl>
        {doctor.links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {doctor.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" aria-label={`${doctor.name} on ${l.label}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-tint-green px-4 font-semibold text-brand">
                  <ExternalLink className="size-4" aria-hidden="true" /> {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function DoctorsSection() {
  return (
    <section id="doctors" className="pb-section">
      <div className="shell">
        <SectionHeading center title="Meet our doctors" text="All three see patients at our clinic in Gurjar Ki Thadi, Jaipur." />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {doctors.map((d, i) => (
            <Reveal as="li" effect="lift" key={d.name} index={i}><DoctorCard doctor={d} index={i} /></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
