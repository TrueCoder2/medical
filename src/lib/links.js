// Every booking and WhatsApp button uses this number, except the round icon (see FloatingWhatsApp.jsx). Keep the 91 country code: wa.me links do not work without it.
const whatsappNumber = '917665716791';
const email = 'tambimedicalstore@gmail.com';

/** Message that opens in WhatsApp from every Book Appointment and WhatsApp button. */
const bookingMessage = (treatment = '') =>
  `Hello Tambi Clinic, I would like to book an appointment.

Name:
Treatment or concern: ${treatment}
Preferred date:
Preferred time:
Contact Number: 
City:

Please let me know when a doctor is available. Thank you.`;

export const whatsappHref = (text, number = whatsappNumber) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** WhatsApp chat with the booking template filled in. */
export const bookingHref = (treatment, number) => whatsappHref(bookingMessage(treatment), number);

export const mailHref = (subject, body) => {
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`]
    .filter(Boolean)
    .join('&');
  return `mailto:${email}${query ? `?${query}` : ''}`;
};

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const tints = ['bg-tint-green', 'bg-tint-amber', 'bg-tint-clay'];

/** True when a menu item matches the current page or one of its child pages. */
export const isActive = (to, pathname) => (to === '/' ? pathname === '/' : `${pathname}/`.startsWith(`${to}/`));
