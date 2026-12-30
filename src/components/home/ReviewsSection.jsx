import { Quote } from 'lucide-react';
import Marquee from '../ui/Marquee.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

// These are samples that show how the section will look. Nobody wrote them.
// Replace `text` and `name` with a real review (with the patient's consent), then delete `sample: true` to remove its tag.
const reviews = [
  { sample: true, name: 'Sunita Sharma', text: 'The doctor listened patiently and did not rush me. She asked about my sleep, food and daily routine before suggesting anything.' },
  { sample: true, name: 'Rakesh Meena', text: 'Booking on WhatsApp was easy, and I got a reply with a time the same day.' },
  { sample: true, name: 'Pooja Agarwal', text: 'Everything was explained in simple language, including how to take the medicine and when to come back. I never felt silly for asking questions.' },
  { sample: true, name: 'Imran Qureshi', text: 'It helps that the medical store is in the same place. The staff explained the label before I left.' },
  { sample: true, name: 'Neha Joshi', text: 'I went with my son. The doctor was gentle with him, and also asked me to continue with our regular paediatrician.' },
];

export default function ReviewsSection() {
  return (
    <section className="overflow-x-clip pb-section">
      <div className="shell"><SectionHeading title="What our patients say" text="What it is like to visit our clinic and medical store." /></div>
      <Reveal effect="lift" className="mt-10 lg:mt-14">
        <Marquee label="Patient reviews" seconds={90} gap="gap-5" className="pt-1 pb-16">
          {reviews.map((r, i) => (
            <figure key={i} className={`flex w-72 shrink-0 flex-col rounded-card bg-canvas p-7 sm:w-96 ${i % 2 ? 'self-end' : 'self-start'}`}>
              <Quote className="size-7 fill-accent text-accent" aria-hidden="true" />
              <blockquote className="mt-5 text-lead">{r.text}</blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5">
                <span className="font-semibold">{r.name}</span>
                {/* {r.sample && <span className="text-sm text-muted">Sample review</span>} */}
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
