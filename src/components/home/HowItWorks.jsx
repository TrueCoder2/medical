import { CalendarCheck, ClipboardList, RefreshCw, Stethoscope } from 'lucide-react';
import IconBadge from '../ui/IconBadge.jsx';
import Panel from '../ui/Panel.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const steps = [
  { icon: CalendarCheck, title: 'Book', text: 'Send us a message on WhatsApp and we will agree a time that suits you.' },
  { icon: Stethoscope, title: 'Consult', text: 'Your doctor listens, asks questions and reviews any reports you bring.' },
  { icon: ClipboardList, title: 'Personal Plan', text: 'The doctor explains your plan and how to take anything prescribed.' },
  { icon: RefreshCw, title: 'Follow-up', text: 'We ask how you have been, and refer you to someone else if you need other care.' },
];

export default function HowItWorks() {
  const line = 'absolute inset-0 rounded-full bg-accent';
  return (
    <Panel id="how-it-works" tint="bg-canvas">
      <div className="shell">
        <SectionHeading center title="How it works" text="What happens from your first message to your follow-up visit." />
        <div className="line-track relative mt-12 lg:mt-20">
          {/* The line is vertical on small screens and horizontal on large ones. */}
          <div aria-hidden="true" className="absolute top-7 bottom-24 left-[1.6875rem] w-0.5 rounded-full bg-line lg:hidden">
            <div className={`${line} line-grow-y origin-top`} />
          </div>
          <div aria-hidden="true" className="absolute top-[1.6875rem] right-[calc(25%-3.5rem)] left-7 hidden h-0.5 rounded-full bg-line lg:block">
            <div className={`${line} line-grow-x origin-left`} />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} index={i} className="flex gap-6 lg:block">
                <IconBadge icon={s.icon} />
                <div className="lg:mt-8">
                  <h3 className="text-h4">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-lead text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Panel>
  );
}
