'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { mainTreatments } from '@/app/treatments/treatments.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import TreatmentCard from './TreatmentCard.jsx';

export default function TreatmentsSection() {
  const track = useRef(null);
  const reduced = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const move = (direction) => {
    const el = track.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    el.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  };
  // aria-disabled keeps keyboard focus on the arrow when the end is reached.
  const arrow = (label, Icon, direction, off) => (
    <button
      type="button"
      aria-label={label}
      aria-disabled={off}
      onClick={() => !off && move(direction)}
      className="grid size-13 place-items-center rounded-full border border-line bg-white text-ink transition-transform duration-300 hover:scale-105 aria-disabled:cursor-default aria-disabled:text-ink/35 aria-disabled:hover:scale-100"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );

  return (
    <section className="overflow-x-clip py-section" aria-roledescription="carousel" aria-label="Treatments">
      <div className="shell">
        <SectionHeading
          center
          title="Health concerns we see"
          text="These are the areas people most often ask us about. Open one to see what the doctor will ask you, and when to go to a hospital instead."
        />
        <ul ref={track} className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-3 lg:mt-14">
          {mainTreatments.map((t, i) => (
            <Reveal as="li" effect="lift" key={t.slug} index={i % 3} className="shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]">
              <TreatmentCard treatment={t} index={i} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-7 flex justify-center gap-3">
          {arrow('Previous treatments', ArrowLeft, -1, edges.start)}
          {arrow('Next treatments', ArrowRight, 1, edges.end)}
        </div>
      </div>
    </section>
  );
}
