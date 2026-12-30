import BookButton from './BookButton.jsx';
import Heading from './Heading.jsx';
import Panel from './Panel.jsx';
import Reveal from './Reveal.jsx';

/** Closing prompt used at the end of inner pages. */
export default function CallToAction({ treatment }) {
  return (
    <Panel tint="bg-tint-green" className="pb-2 sm:pb-3">
      <Reveal className="shell text-center">
        <Heading className="mx-auto max-w-3xl text-h2">Request an appointment</Heading>
        <p className="mx-auto mt-5 max-w-xl text-lead text-muted">
          Tell us your name, your concern and a time that suits you. WhatsApp will open with a message for you to complete and send.
        </p>
        <div className="mt-8">
          <BookButton treatment={treatment} />
        </div>
      </Reveal>
    </Panel>
  );
}
