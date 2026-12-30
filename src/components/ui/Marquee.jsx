'use client';

import { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { Pause, Play } from 'lucide-react';

/** Slow endless row. Becomes a normal scrollable row when reduced motion is on. */
export default function Marquee({ label, seconds = 60, gap = 'gap-6', inline = false, className = '', children }) {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  // Rests while off screen, so it costs nothing as the rest of the page scrolls.
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '100px 0px' });

  if (reduced) {
    return (
      <div role="region" aria-label={label} tabIndex={0} className={`overflow-x-auto ${className}`}>
        <div className={`flex w-max px-5 ${gap}`}>{children}</div>
      </div>
    );
  }
  return (
    <div ref={ref} className={`marquee relative ${inline ? 'flex items-center gap-2 pr-3 sm:pr-5' : ''}`} data-paused={paused || !inView}>
      <div role="region" aria-label={label} tabIndex={0} className={`fade-edges min-w-0 flex-1 overflow-hidden ${className}`}>
        <div className="marquee-track flex w-max animate-marquee will-change-transform" style={{ '--marquee-time': `${seconds}s` }}>
          {[0, 1].map((copy) => (
            // Each half repeats the content so wide screens never show a gap.
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1 || undefined}>
              {[0, 1].map((n) => (
                <div key={n} className={`flex shrink-0 pr-6 ${gap}`} aria-hidden={n === 1 || undefined}>{children}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className={`grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-ink ${inline ? '' : 'absolute right-3 bottom-1 z-10 sm:right-5'}`}
        aria-label={`${paused ? 'Play' : 'Pause'} moving row: ${label}`}
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
