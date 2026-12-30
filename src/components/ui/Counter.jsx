'use client';

import { useRef, useSyncExternalStore } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { ease } from '../../lib/motion.js';
import Text from './Text.jsx';

const noSubscribe = () => () => {};

/**
 * Rolls each digit vertically to its final value. Shows a placeholder when there is no verified value.
 * The page's HTML holds the plain number, so search engines never read the rolling digits.
 */
export default function Counter({ value, suffix = '', placeholder, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  if (value == null) return <span className={className}><Text>{placeholder}</Text></span>;

  const text = value.toLocaleString('en-IN');
  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className}`}>
      <span className="sr-only">{text}{suffix}</span>
      <span aria-hidden="true" className="inline-flex">
        {reduced || !inBrowser
          ? text
          : [...text].map((char, i) =>
              /\d/.test(char) ? (
                <span key={i} className="inline-block h-[1.2em] overflow-hidden leading-[1.2]">
                  <motion.span
                    className="block"
                    initial={{ y: '0%' }}
                    animate={{ y: inView ? `-${Number(char) * 10}%` : '0%' }}
                    transition={{ duration: 0.8, ease, delay: i * 0.08 }}
                  >
                    {Array.from({ length: 10 }, (_, n) => <span key={n} className="block h-[1.2em]">{n}</span>)}
                  </motion.span>
                </span>
              ) : (
                <span key={i} className="leading-[1.2]">{char}</span>
              ),
            )}
        <span className="leading-[1.2]">{suffix}</span>
      </span>
    </span>
  );
}
