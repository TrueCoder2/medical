import { ClipboardList, GraduationCap, RefreshCw } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Heading from '../ui/Heading.jsx';
import IconBadge from '../ui/IconBadge.jsx';
import Panel from '../ui/Panel.jsx';
import Reveal from '../ui/Reveal.jsx';
import SettleImage from '../ui/SettleImage.jsx';

const reasons = [
  {
    icon: ClipboardList,
    title: 'A detailed first conversation',
    text: 'We ask about your history, sleep, diet, routine and current medicines.',
  },
  {
    icon: GraduationCap,
    title: 'Qualified doctors',
    text: 'Two of our doctors hold a BHMS degree, and one holds an MBBS and MD.',
  },
  {
    icon: RefreshCw,
    title: 'Regular follow-up',
    text: 'At each follow-up we ask what has changed and adjust your plan if needed.',
  },
];

const notes = [
  {
    text: 'First time here? See what happens at each step, from booking to follow-up.',
    button: 'See how it works',
    to: '/#how-it-works',
  },
  {
    text: 'Read about our three doctors and their timings before you book.',
    button: 'Meet the team',
    to: '/about#doctors',
  },
];

const noteTints = ['bg-tint-amber', 'bg-tint-clay'];

export default function WhyChooseUs() {
  return (
    <Panel tint="bg-tint-green">
      <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] xl:gap-14">
        <div className="flex flex-col justify-between gap-10">
          <Reveal>
            <Heading>Why people choose us</Heading>
            <p className="mt-5 max-w-lg text-lead text-muted">
              This is how our doctors work with every patient, from the first visit onwards.
            </p>
          </Reveal>
          <ul className="grid gap-4">
            {reasons.map((r, i) => (
              <Reveal as="li" effect="lift" key={r.title} index={i} className="flex items-center gap-5 rounded-card bg-white p-4 pr-6">
                <IconBadge icon={r.icon} />
                <div>
                  <h3 className="text-h5">{r.title}</h3>
                  <p className="mt-1 text-muted">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr] xl:gap-5">
          <div className="group">
            <SettleImage
              src="https://images.unsplash.com/photo-1758691462878-6edc3d3da1be"
              alt="A practitioner in glasses listening closely during a consultation"
              position="46% 50%"
              // The photo is wide and the frame is tall, so the browser needs a wider file than the frame to stay sharp.
              sizes="(min-width: 1280px) 1300px, max(92vw, 750px)"
              className="h-96 xl:h-full xl:min-h-[36rem]"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-5">
            {notes.map((n, i) => (
              <Reveal effect="lift" key={n.button} index={i} className={`flex flex-col items-start justify-between gap-8 rounded-card p-6 ${noteTints[i]}`}>
                <p className="text-lead">{n.text}</p>
                <Button to={n.to} variant="light" className="text-left leading-tight">{n.button}</Button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
