'use client';

import { useEffect } from 'react';
import { settleScroll, scrollToTarget, startSmoothScroll } from '../../lib/scroll.js';

const clean = (path) => path.replace(/\/+$/, '') || '/';

/**
 * Smooth wheel scrolling plus smooth jumps to #sections on the same page.
 * Next.js handles scrolling to the top and restoring the position on Back.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const stop = startSmoothScroll();

    const onClick = (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.target === '_blank' || link.origin !== window.location.origin) return;
      const samePage = clean(link.pathname) === clean(window.location.pathname);
      const target = samePage && link.hash && document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) {
        settleScroll();
        // Drop the #section before leaving, so Back returns to where the visitor was, not to that section.
        if (!samePage && window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        return;
      }
      if (link.hash === '#main') return;
      event.preventDefault();
      window.history.pushState(null, '', link.hash);
      scrollToTarget(target);
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', settleScroll);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', settleScroll);
      stop?.();
    };
  }, []);
  return null;
}
