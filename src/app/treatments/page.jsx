import TreatmentCard from '@/components/home/TreatmentCard.jsx';
import CallToAction from '@/components/ui/CallToAction.jsx';
import PageHero from '@/components/ui/PageHero.jsx';
import Reveal from '@/components/ui/Reveal.jsx';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';
import { treatments } from './treatments.js';

export const metadata = pageMetadata({
  path: '/treatments',
  title: 'Treatments and Consultations | Tambi Clinic',
  description:
    'Homeopathic consultations in Jaipur for skin, allergy, digestion, women’s and child health, joint and knee pain, diabetes, PCOD and more.',
});

export default function Treatments() {
  return (
    <>
      <JsonLd />
      <PageHero
        title="Treatments and consultations"
        text="Pick the concern closest to yours to see what a consultation covers. If you are not sure which one fits, message us and we will guide you."
        image={{
          src: 'https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d',
          alt: 'A box of corked glass vials holding labelled homeopathic remedies',
        }}
      />
      <section className="py-section">
        <div className="shell">
          <h2 className="sr-only">All consultation areas</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t, i) => <Reveal as="li" effect="lift" key={t.slug} index={i % 3}><TreatmentCard treatment={t} index={i} /></Reveal>)}
          </ul>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
