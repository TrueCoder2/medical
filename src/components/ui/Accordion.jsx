'use client';

import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { ease } from '../../lib/motion.js';
import Text from './Text.jsx';

function Item({ q, a, open, onToggle, reduced }) {
  const id = useId();
  return (
    <motion.div layout={reduced ? false : 'position'} transition={{ duration: 0.5, ease }} className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-h5"
        >
          {q}
          <span aria-hidden="true" className={`relative grid size-11 shrink-0 place-items-center rounded-full ${open ? 'bg-brand text-white' : 'bg-tint-green text-brand'}`}>
            <span className="absolute h-0.5 w-4 rounded-full bg-current" />
            <span className={`absolute h-4 w-0.5 rounded-full bg-current transition-transform duration-500 ease-soft ${open ? 'scale-y-0' : ''}`} />
          </span>
        </button>
      </h3>
      {/* Closed answers stay in the page, so search engines can read them. */}
      <div id={id} hidden={!open} className="animate-fade">
        <p className="max-w-2xl pr-4 pb-7 text-lead text-muted"><Text>{a}</Text></p>
      </div>
    </motion.div>
  );
}

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduced = useReducedMotion();
  return (
    <LayoutGroup>
      <div className="border-t border-line">
        {items.map((item, i) => (
          <Item key={item.q} {...item} reduced={reduced} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </LayoutGroup>
  );
}
