'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { bookingHref } from '../../lib/links.js';
import { ease } from '../../lib/motion.js';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

// Only this round icon uses this number. Keep the 91 country code.
const iconNumber = '917665734226';

/** Round WhatsApp button fixed to the bottom right. Sits above the quick bar on phones. */
export default function FloatingWhatsApp() {
  const reduced = useReducedMotion();
  return (
    <motion.a
      href={bookingHref('', iconNumber)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp, opens in a new tab"
      className="group fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-float md:right-6 md:bottom-6 md:size-16"
      {...(!reduced && {
        initial: { opacity: 0, scale: 0.6, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 0.7, ease, delay: 1.2 },
      })}
    >
      <WhatsAppIcon className="size-7 transition-transform duration-500 ease-soft group-hover:scale-110 md:size-8" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 rounded-full bg-white px-5 py-2.5 font-semibold whitespace-nowrap text-ink opacity-0 shadow-float transition duration-300 ease-soft group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
