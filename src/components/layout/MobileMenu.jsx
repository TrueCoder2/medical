'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { X } from 'lucide-react';
import { isActive } from '../../lib/links.js';
import { rise } from '../../lib/motion.js';
import BookButton from '../ui/BookButton.jsx';
import Logo from '../ui/Logo.jsx';
import Modal from '../ui/Modal.jsx';

export default function MobileMenu({ nav, open, onClose }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const enter = (i) => ({
    variants: rise,
    custom: 0.05 + i * 0.06,
    initial: reduced ? false : 'hidden',
    animate: 'show',
  });
  return (
    <Modal open={open} onClose={onClose} label="Menu" className="on-dark overflow-y-auto bg-brand text-white">
      <div className="shell flex min-h-full flex-col pt-3 pb-8">
        <div className="flex items-center justify-between px-3 py-2.5">
          <Logo onDark />
          <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-full bg-white text-brand">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="my-auto px-3 py-8">
          <ul>
            {nav.map((item, i) => (
              <motion.li key={item.to} {...enter(i)}>
                <Link
                  href={item.to}
                  aria-current={isActive(item.to, pathname) ? 'page' : undefined}
                  onClick={onClose}
                  className="flex min-h-14 items-center gap-4 text-h3 font-semibold before:size-2.5 before:scale-0 before:rounded-full before:bg-accent aria-[current=page]:before:scale-100"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
        <motion.div {...enter(nav.length)} className="px-3">
          <BookButton variant="light" onClick={onClose} />
        </motion.div>
      </div>
    </Modal>
  );
}
