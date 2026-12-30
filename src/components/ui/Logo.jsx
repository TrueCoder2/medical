/** Original mark: a leaf held inside a drop. */
function LogoMark({ className = '', leaf = 'fill-white', drop = 'fill-brand' }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden="true">
      <path className={drop} d="M16 1.500C25.500 11.500 31 18.800 31 25a15 14 0 0 1-30 0C1 18.800 6.500 11.500 16 1.500Z" />
      <path className={leaf} d="M9 30.800C7.600 21.300 13 15.300 24 15c.500 10.700-4.900 16.700-15 15.800Z" />
      <path className="stroke-accent" d="M7.600 32.600 18 21.600" strokeWidth="2.400" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Logo({ onDark = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xl font-bold tracking-tight whitespace-nowrap ${onDark ? 'text-white' : 'text-ink'}`}>
      <LogoMark className="h-9 w-auto" {...(onDark && { drop: 'fill-white', leaf: 'fill-brand' })} />
      Tambi Clinic
    </span>
  );
}
