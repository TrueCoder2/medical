import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Heading from './Heading.jsx';
import SettleImage from './SettleImage.jsx';

/** Shared opening section for inner pages. `image` is { src, alt, position }. `imageClass` sets the size of its frame. */
export default function PageHero({ title, text, image, imageClass = 'h-72 sm:h-96 lg:h-[28rem]', crumbs = [], children }) {
  return (
    <section className="p-2 sm:p-3">
      <div className="rounded-panel bg-canvas">
        <div className={`shell grid items-center gap-x-12 gap-y-10 pt-32 pb-10 lg:pt-36 lg:pb-14 ${image ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''}`}>
          <div className="min-w-0 max-w-4xl">
            {crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-x-2 text-muted">
                  {[{ label: 'Home', to: '/' }, ...crumbs].map((c) => (
                    <li key={c.to} className="flex items-center gap-2">
                      <Link href={c.to} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{c.label}</Link>
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <Heading as="h1" eager>{title}</Heading>
            {text && <p className="mt-6 max-w-2xl animate-enter text-lead text-muted [animation-delay:0.15s]">{text}</p>}
            {children && <div className="mt-8 flex animate-enter flex-wrap gap-3 [animation-delay:0.25s]">{children}</div>}
          </div>
          {image && (
            <SettleImage {...image} eager sizes="(min-width: 1024px) 40vw, 92vw" className={imageClass} />
          )}
        </div>
      </div>
    </section>
  );
}
