import { bookingHref } from '../../lib/links.js';
import Button from './Button.jsx';

/** Opens WhatsApp with the booking message ready to send. */
export default function BookButton({ treatment, children = 'Book Appointment', ...rest }) {
  return (
    <Button href={bookingHref(treatment)} {...rest}>
      {children}
      <span className="sr-only"> on WhatsApp, opens in a new tab</span>
    </Button>
  );
}
