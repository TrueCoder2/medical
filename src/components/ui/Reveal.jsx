'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { lift, rise, viewport } from '../../lib/motion.js';

const effects = { rise, lift };

/** Reveals content once as it scrolls into view. Use `effect="lift"` for cards and `index` to stagger siblings. */
export default function Reveal({ as = 'div', effect = 'rise', index = 0, className, children, ...rest }) {
  const reduced = useReducedMotion();
  if (reduced) {
    const Tag = as;
    return <Tag className={className} {...rest}>{children}</Tag>;
  }
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={effects[effect]}
      custom={index * 0.12}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      {...rest}
    >
      {children}
    </Tag>
  );
}
