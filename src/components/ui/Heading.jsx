'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { viewport, word } from '../../lib/motion.js';

/** Large heading whose words slide up one after another. `eager` is for page titles: it needs no JavaScript. */
export default function Heading({ as = 'h2', className = 'text-h2', eager = false, children }) {
  const reduced = useReducedMotion();
  if (reduced && !eager) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const Tag = eager ? as : motion[as];
  const reveal = eager ? {} : { initial: 'hidden', whileInView: 'show', viewport };
  return (
    <Tag className={className} {...reveal}>
      {children.split(' ').map((text, i, all) => (
        <span key={i}>
          {/* The extra bottom padding keeps letters such as g and y from being cut off. */}
          <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top">
            {eager ? (
              <span className="inline-block animate-word" style={{ animationDelay: `${i * 0.05}s` }}>{text}</span>
            ) : (
              <motion.span className="inline-block" variants={word} custom={i * 0.05}>{text}</motion.span>
            )}
          </span>
          {i < all.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
