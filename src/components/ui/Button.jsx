import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const base =
  'group/button relative isolate inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden rounded-full font-semibold transition-transform duration-300 ease-soft active:scale-[0.98]';

const variants = {
  primary: 'bg-brand py-1.5 pr-1.5 pl-6 text-white',
  light: 'bg-white py-1.5 pr-1.5 pl-6 text-ink shadow-soft',
  outline: 'border border-ink/25 bg-white px-6 text-ink',
};
const fills = { primary: 'bg-accent', light: 'bg-accent', outline: 'bg-tint-green' };

/** Pill button. Renders a router link, a plain link or a button depending on its props. */
export default function Button({ variant = 'primary', to, href, icon: Icon, className = '', children, ...rest }) {
  const hasArrow = variant !== 'outline';
  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ease-soft group-hover/button:scale-x-100 ${fills[variant]}`}
      />
      {Icon && !hasArrow && <Icon aria-hidden="true" className="size-4.5" />}
      <span className={variant === 'primary' ? 'whitespace-nowrap group-hover/button:text-ink' : ''}>
        {children}
      </span>
      {hasArrow && (
        <span
          aria-hidden="true"
          className={`relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full ${
            variant === 'primary' ? 'bg-white text-brand' : 'bg-brand text-white'
          }`}
        >
          {Icon ? (
            <Icon className="size-4.5" />
          ) : (
            <>
              <ArrowUpRight className="absolute size-4.5 transition-transform duration-500 ease-soft group-hover/button:translate-x-8 group-hover/button:-translate-y-8" />
              <ArrowUpRight className="absolute size-4.5 -translate-x-8 translate-y-8 transition-transform duration-500 ease-soft group-hover/button:translate-0" />
            </>
          )}
        </span>
      )}
    </>
  );
  const classes = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link href={to} className={classes} {...rest}>{content}</Link>;
  if (href) {
    const external = href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {};
    return <a href={href} className={classes} {...external} {...rest}>{content}</a>;
  }
  return <button type="button" className={`${classes} disabled:pointer-events-none disabled:opacity-75`} {...rest}>{content}</button>;
}
