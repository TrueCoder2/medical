const widths = [400, 640, 900, 1200, 1600, 2400];

/**
 * Returns ready-to-spread <img> props.
 * `src` is a file in `public`, such as '/photos/store-shelves.webp', or an Unsplash image address.
 * Unsplash photos are requested in several sizes, so phones download a smaller one.
 */
export function imageProps({ src, alt, position, sizes = '100vw' }) {
  const style = position ? { objectPosition: position } : undefined;
  if (!src.startsWith('https://images.unsplash.com/')) return { src, alt, style };
  const url = (w) => `${src.split('?')[0]}?auto=format&fit=max&q=70&w=${w}`;
  return { src: url(900), srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '), sizes, alt, style };
}
