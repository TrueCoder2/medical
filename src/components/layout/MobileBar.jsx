import { CalendarCheck } from 'lucide-react';
import { bookingHref } from '../../lib/links.js';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

const item = 'flex min-h-13 flex-1 items-center justify-center gap-2 rounded-full text-base font-semibold';

/** Quick actions fixed to the bottom of small screens. */
export default function MobileBar() {
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="flex gap-1.5">
        <a href={bookingHref()} target="_blank" rel="noreferrer" className={`${item} text-ink`}>
          <WhatsAppIcon className="size-4.5 text-brand" aria-hidden="true" /> WhatsApp
        </a>
        <a href={bookingHref()} target="_blank" rel="noreferrer" className={`${item} bg-brand text-white`}>
          <CalendarCheck className="size-4.5" aria-hidden="true" /> Book
        </a>
      </div>
    </nav>
  );
}
