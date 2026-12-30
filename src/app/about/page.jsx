import { RefreshCw, ShieldCheck, Stethoscope } from 'lucide-react';
import { Counters, FounderPhoto, StoreFrontPhoto } from '@/components/home/AboutSection.jsx';
import DoctorsSection from '@/components/home/DoctorsSection.jsx';
import Statement from '@/components/home/Statement.jsx';
import CallToAction from '@/components/ui/CallToAction.jsx';
import IconBadge from '@/components/ui/IconBadge.jsx';
import PageHero from '@/components/ui/PageHero.jsx';
import Reveal from '@/components/ui/Reveal.jsx';
import SettleImage from '@/components/ui/SettleImage.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import { tints } from '@/lib/links.js';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Us | Tambi Clinic, Jaipur',
  description:
    'Tambi Clinic is a homeopathy clinic and medical store at Gurjar Ki Thadi, Jaipur. Read about our founder, our three doctors and how we work with patients.',
});

const approach = [
  { icon: Stethoscope, title: 'Time for your history', text: 'Your doctor goes through your symptoms, past illnesses and reports before suggesting anything.' },
  { icon: ShieldCheck, title: 'No promise of a cure', text: 'If another kind of care would suit you better, we will tell you.' },
  { icon: RefreshCw, title: 'Your other treatment continues', text: 'Keep taking what your doctor has prescribed, and let every doctor know about the others you see.' },
];

export default function About() {
  return (
    <>
      <JsonLd />
      <PageHero
        title="About Tambi Clinic"
        text="We run a homeopathy clinic and a medical store together at Gurjar Ki Thadi, Jaipur."
        image={{
          src: '/photos/brand-banner.webp',
          alt: 'Tambi Homeopathy Store and Clinic logo with a mortar, green leaves and bottles of white globules',
        }}
      />
      <section className="py-section">
        <div className="shell">
          <Statement className="max-w-5xl text-h3 font-semibold">
            Aman Tambi founded the clinic, and three doctors see patients here. They take a full history before suggesting a plan, and they explain it in simple words so you can follow it at home.
          </Statement>
          <Counters className="mt-14" />
          <div className="mt-14 grid gap-4 sm:grid-cols-[0.85fr_1.15fr] sm:gap-5 lg:grid-cols-[0.8fr_1.1fr_1.1fr]">
            <FounderPhoto className="h-96 xl:h-[28rem]" />
            <StoreFrontPhoto className="h-80 sm:h-96 xl:h-[28rem]" />
            <div className="group sm:max-lg:col-span-2">
              <SettleImage
                src="/photos/consultation-room.webp"
                alt="Consultation desk and chairs beside shelves of homeopathic bottles and medicines"
                position="50% 40%"
                className="h-72 sm:h-96 xl:h-[28rem]"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="pb-section">
        <div className="shell">
          <SectionHeading center title="What you can expect from us" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
            {approach.map((a, i) => (
              <Reveal as="li" effect="lift" key={a.title} index={i} className={`rounded-card p-7 lg:p-8 ${tints[i]}`}>
                <IconBadge icon={a.icon} />
                <h3 className="mt-10 text-h5">{a.title}</h3>
                <p className="mt-3 text-lead text-muted">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <DoctorsSection />
      <CallToAction />
    </>
  );
}
