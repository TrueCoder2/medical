'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { pauseScroll, resumeScroll } from '../../lib/scroll.js';

function Dialog({ onClose, label, className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal();
    pauseScroll();
    return () => {
      dialog.close();
      resumeScroll();
      opener?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed inset-0 m-0 h-dvh w-screen ${className}`}
    >
      {children}
    </motion.dialog>
  );
}

/** Full-screen native dialog: focus stays inside, Escape closes it, focus returns on close. */
export default function Modal({ open, ...props }) {
  return <AnimatePresence>{open && <Dialog {...props} />}</AnimatePresence>;
}
