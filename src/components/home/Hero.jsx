import { CalendarCheck, Clock, Store } from 'lucide-react';
import BookButton from '../ui/BookButton.jsx';
import SettleImage from '../ui/SettleImage.jsx';

const headline = ['Gentle care,', 'made personal']; // one entry per line

/** Each part of the hero rises in shortly after the one before it. */
const enter = (order) => ({ style: { animationDelay: `${order * 0.1}s` } });

function FloatingCard({ icon: Icon, label, value, className, order, drift }) {
  return (
    <div className={`absolute z-10 animate-enter ${className}`} {...enter(order)}>
      <div className="flex animate-drift items-center gap-3 rounded-3xl bg-white py-3 pr-5 pl-3 shadow-float" style={{ '--drift': `${drift}px` }}>
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-tint-green text-brand">
          <Icon className="size-5" />
        </span>
        <span>
          <span className="block text-sm text-muted">{label}</span>
          <span className="block font-semibold">{value}</span>
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="p-2 sm:p-3">
      <div className="rounded-panel bg-canvas">
        <div className="shell grid items-center gap-x-10 gap-y-12 pt-28 pb-8 sm:pt-32 lg:min-h-[min(56rem,calc(100dvh-1.5rem))] lg:grid-cols-[1.15fr_0.85fr] lg:pt-28 lg:pb-10 xl:gap-x-16">
          <div className="min-w-0">
            <h1 className="text-h1">
              {headline.map((line, i) => (
                <span key={line} className="animate-enter block" {...enter(i)}>{line}{' '}</span>
              ))}
            </h1>
            <p className="animate-enter mt-6 max-w-lg text-lead text-muted" {...enter(2)}>
              Tambi Clinic is a homeopathy clinic at Gurjar Ki Thadi, Jaipur. See a doctor here, then collect your prescribed medicines from our in-house store.
            </p>
            <div className="animate-enter mt-8 flex flex-wrap gap-3" {...enter(3)}>
              <BookButton />
            </div>
            <dl className="animate-enter mt-10 flex max-w-lg flex-wrap rounded-card border border-line bg-white p-2 shadow-soft lg:mt-14" {...enter(4)}>
              <div className="flex-1 basis-52 p-4">
                <dt className="flex items-center gap-2 text-muted"><Clock className="size-4.5 text-brand" aria-hidden="true" /> Clinic hours</dt>
                <dd className="mt-2 text-lg leading-snug font-semibold">10 AM to 2 PM<br />5 PM to 9 PM</dd>
              </div>
              <div className="flex flex-1 basis-44 flex-row-reverse items-center justify-end gap-3 rounded-3xl bg-tint-green p-4">
                <dt className="max-w-24 leading-snug text-ink">qualified doctors</dt>
                <dd className="text-h3 font-semibold text-brand">3</dd>
              </div>
            </dl>
          </div>

          <div className="animate-enter relative mx-auto w-full max-w-md lg:mr-0 lg:max-w-none" {...enter(5)}>
            <SettleImage
              // src="https://images.unsplash.com/photo-1757125736482-328a3cdd9743"
              src="/photos/doc.png"
              alt="A practitioner in a light clinic coat smiling in a leafy garden"
              position="50% 22%"
              eager
              delay={0.4}
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 28rem, 92vw"
              className="aspect-4/5 w-full rounded-panel lg:aspect-auto lg:h-[min(44rem,calc(100dvh-10rem))] lg:min-h-[34rem]"
            />
            <FloatingCard label="Next available slot" value="Ask on WhatsApp" icon={CalendarCheck} order={6} drift={-7} className="-top-6 left-3 lg:top-14 lg:-left-10" />
            <FloatingCard label="In-house medical store" value="Dispensed on site" icon={Store} order={7} drift={7} className="right-3 bottom-5 lg:right-6 lg:bottom-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
