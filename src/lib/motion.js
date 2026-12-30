/**
 * Reveals animate `opacity` and a whole `transform` string, never separate x / y / scale values.
 * The browser can then run them on its graphics thread, so they stay smooth while the page is busy.
 */
export const ease = [0.25, 0.6, 0.3, 1];
export const duration = 0.9;
export const viewport = { once: true, margin: '0px 0px -8% 0px' };

const reveal = (from, to) => ({
  hidden: { opacity: 0, transform: from },
  show: (delay = 0) => ({ opacity: 1, transform: to, transition: { duration, ease, delay } }),
});

/** Text and small blocks: fade in while rising. */
export const rise = reveal('translateY(32px)', 'translateY(0px)');

/** Cards: rise a little further and grow very slightly into place. */
export const lift = reveal('translateY(48px) scale(0.97)', 'translateY(0px) scale(1)');

/** Heading words sliding up from behind a hidden edge. */
export const word = {
  hidden: { transform: 'translateY(115%)' },
  show: (delay = 0) => ({ transform: 'translateY(0%)', transition: { duration, ease, delay } }),
};
