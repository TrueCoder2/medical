/** Full-width rounded section. Its background widens gently as it scrolls into view (`panel-grow` in globals.css). */
export default function Panel({ id, tint, className = '', children }) {
  return (
    <section id={id} className={`px-2 sm:px-3 ${className}`}>
      <div className="panel-track relative py-section">
        <div aria-hidden="true" className={`panel-grow absolute inset-0 origin-top rounded-panel ${tint}`} />
        <div className="relative">{children}</div>
      </div>
    </section>
  );
}
