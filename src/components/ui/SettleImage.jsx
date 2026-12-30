'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';
import { imageProps } from '../../lib/image.js';
import { ease, viewport } from '../../lib/motion.js';

const frame = 'relative overflow-hidden rounded-card bg-tint-green';
const picture = 'size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]';

/** Image at the top of a page: loads first and settles with CSS, before JavaScript is ready. */
function EagerImage({ className, delay, ...image }) {
  return (
    <div className={`${frame} ${className}`}>
      <div className="absolute inset-0 animate-settle" style={{ animationDelay: `${delay}s` }}>
        <img {...imageProps(image)} loading="eager" fetchPriority="high" decoding="async" className={picture} />
      </div>
    </div>
  );
}

/** Starts slightly zoomed, settles once in view, then drifts gently against the scroll (`image-drift` in globals.css). */
function ScrollImage({ className, drift = true, ...image }) {
  const reduced = useReducedMotion();
  const photo = <img {...imageProps(image)} loading="lazy" decoding="async" className={picture} />;

  return (
    <div className={`image-track ${frame} ${className}`}>
      {reduced ? (
        <div className="absolute inset-0">{photo}</div>
      ) : (
        <motion.div
          className="absolute inset-0"
          initial={{ transform: 'scale(1.14)' }}
          whileInView={{ transform: 'scale(1)' }}
          viewport={viewport}
          transition={{ duration: 1.3, ease }}
        >
          <div className={drift ? 'image-drift absolute inset-x-0 -inset-y-[5%]' : 'absolute inset-0'}>{photo}</div>
        </motion.div>
      )}
    </div>
  );
}

/** Rounded image frame. Needs `src` and `alt`; `position` sets which part stays visible. Use `eager` only for the main image at the top of a page, and `drift={false}` when the edges of the photo must not be cut off. */
export default function SettleImage({ eager = false, className = '', delay = 0, ...rest }) {
  return eager ? <EagerImage className={className} delay={delay} {...rest} /> : <ScrollImage className={className} {...rest} />;
}
