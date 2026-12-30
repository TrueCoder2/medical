import { Check, TriangleAlert } from 'lucide-react';
import TreatmentCard from '@/components/home/TreatmentCard.jsx';
import BookButton from '@/components/ui/BookButton.jsx';
import CallToAction from '@/components/ui/CallToAction.jsx';
import PageHero from '@/components/ui/PageHero.jsx';
import Reveal from '@/components/ui/Reveal.jsx';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';
import { treatments } from '../treatments.js';

// Only the treatments listed in ../treatments.js have a page. Anything else shows the 404 page.
export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  return pageMetadata({
    path: `/treatments/${slug}`,
    title: `${t.title} Consultation in Jaipur | Tambi Clinic`,
    description: `${t.summary} Homeopathy consultation at Tambi Clinic, Gurjar Ki Thadi, Jaipur.`,
  });
}

export default async function Treatment({ params }) {
  const { slug } = await params;
  const index = treatments.findIndex((t) => t.slug === slug);
  const t = treatments[index];
  const parent = { label: 'Treatments', to: '/treatments' };
  const others = [1, 2, 3].map((n) => (index + n) % treatments.length);

  return (
    <>
      <JsonLd crumbs={[parent, { label: t.title, to: `/treatments/${slug}` }]} />
      <PageHero title={t.title} text={t.intro} image={t.image} imageClass="aspect-4/3" crumbs={[parent]}>
        <BookButton treatment={t.title} />
      </PageHero>
      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-h3">Common reasons to consult us</h2>
            <ul className="mt-7 grid gap-1">
              {t.reasons.map((r) => (
                <li key={r} className="flex gap-4 border-b border-line py-4 text-lead">
                  <Check className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" /> {r}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal index={1}>
            <h2 className="text-h3">What the doctor will ask you</h2>
            <p className="mt-7 text-lead text-muted">{t.ask}</p>
            <p className="mt-5 text-lead text-muted">
              Homeopathic care can support you alongside your usual treatment. It does not replace medicines or tests advised by your doctor.
            </p>
            <p className="mt-5 text-lead text-muted">
              Doctors see patients at 21 Champa Nagar, Gurjar Ki Thadi, Jaipur, from 10 AM to 2 PM and 5 PM to 9 PM.
            </p>
          </Reveal>
        </div>
        <div className="shell mt-14 lg:mt-20">
          <Reveal className="rounded-card bg-tint-clay p-6 sm:p-10">
            <h2 className="flex items-center gap-3 text-h4"><TriangleAlert className="size-7 shrink-0 text-danger" aria-hidden="true" /> When to get urgent medical help</h2>
            <p className="mt-4 text-lead">
              Do not wait for an appointment. Contact local emergency services or go to a hospital if you notice:
            </p>
            <ul className="mt-4 grid list-disc gap-2 pl-6 text-lead marker:text-danger">{t.urgent.map((u) => <li key={u}>{u}</li>)}</ul>
          </Reveal>
        </div>
      </section>
      <section className="pb-section">
        <div className="shell">
          <h2 className="text-h3">Other consultation areas</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((n, i) => (
              <Reveal as="li" effect="lift" key={treatments[n].slug} index={i} className={i === 2 ? 'sm:max-lg:hidden' : ''}><TreatmentCard treatment={treatments[n]} index={n} /></Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction treatment={t.title} />
    </>
  );
}
