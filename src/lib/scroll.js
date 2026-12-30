import Lenis from 'lenis';

let lenis = null;

/**
 * Only a real mouse wheel needs easing: it moves in large steps of 120 units.
 * Touchpads already glide, and easing them a second time feels laggy, so they scroll natively.
 * The first event of each movement decides, so one movement never mixes both.
 */
function createWheelFilter() {
  let last = 0;
  let isMouse = true;
  return ({ event }) => {
    if (event.type !== 'wheel') return true;
    if (event.timeStamp - last > 250) {
      const wholeSteps = event.wheelDeltaY !== 0 && event.wheelDeltaY % 120 === 0;
      // Some browsers report 120 for touchpads too, so the distance has to be large as well.
      isMouse = event.deltaMode !== 0 || (wholeSteps && Math.abs(event.deltaY) >= 40);
      if (!isMouse) settleScroll();
    }
    last = event.timeStamp;
    return isMouse;
  };
}

/** Eases mouse-wheel scrolling. Touchpad, touch, keyboard and reduced-motion users keep native scrolling. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  lenis = new Lenis({ lerp: 0.11, autoRaf: true, virtualScroll: createWheelFilter() });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

/** Ends any leftover glide, so it cannot carry over into the next page. */
export function settleScroll() {
  if (!lenis || lenis.isStopped) return;
  lenis.stop();
  lenis.start();
}

/** Scrolls smoothly to an element. Space for the header comes from scroll-padding in globals.css. */
export function scrollToTarget(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.1, force: true });
  else target.scrollIntoView();
}
