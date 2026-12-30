import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { tints } from '../../lib/links.js';

export default function TreatmentCard({ treatment, index }) {
  const { slug, title, image, summary } = treatment;
  return (
    <article className={`group relative flex h-full flex-col rounded-card p-2.5 transition-transform duration-500 ease-soft hover:-translate-y-1.5 ${tints[index % tints.length]}`}>
      <div className="aspect-4/3 overflow-hidden rounded-3xl bg-white">
        <img src={image.src} alt={image.alt} width={1000} height={750} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <h3 className="text-h5">
          <Link href={`/treatments/${slug}`} className="rounded-lg after:absolute after:inset-0 after:rounded-card">{title}</Link>
        </h3>
        <p className="mt-3 text-lead text-muted">{summary}</p>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-brand">
          Learn more
          <ArrowUpRight className="size-4.5 transition-transform duration-500 ease-soft group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </article>
  );
}
