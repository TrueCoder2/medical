import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';

export default function SectionHeading({ title, text, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto max-w-4xl text-center' : 'max-w-3xl'} ${className}`}>
      <Heading>{title}</Heading>
      {text && <Reveal as="p" index={2} className={`mt-5 max-w-xl text-lead text-muted ${center ? 'mx-auto' : ''}`}>{text}</Reveal>}
    </div>
  );
}
