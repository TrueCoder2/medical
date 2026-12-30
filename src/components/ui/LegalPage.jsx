import { formatDate } from '../../lib/links.js';
import JsonLd from './JsonLd.jsx';
import PageHero from './PageHero.jsx';
import Text from './Text.jsx';

/** Shared layout for the privacy policy and the terms. */
export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <>
      <JsonLd />
      <PageHero title={title} text={intro} />
      <div className="mx-auto max-w-3xl px-5 py-section">
        <p className="text-muted">Last updated <time dateTime={updated}>{formatDate(updated)}</time></p>
        {sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-h4">{s.h}</h2>
            <p className="mt-3 text-lead text-muted"><Text>{s.p}</Text></p>
          </section>
        ))}
      </div>
    </>
  );
}
