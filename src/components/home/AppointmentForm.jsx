'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CircleAlert } from 'lucide-react';
import { mainTreatments } from '@/app/treatments/treatments.js';
import { whatsappHref } from '../../lib/links.js';
import Button from '../ui/Button.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

const times = ['Morning', 'Afternoon', 'Evening', 'Any time'];

const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const rules = {
  firstName: (v) => !v.trim() && 'Enter your first name.',
  lastName: (v) => !v.trim() && 'Enter your last name.',
  phone: (v) =>
    !v.trim()
      ? 'Enter a phone number so we can confirm your appointment.'
      : !/^\+?[\d\s()-]+$/.test(v.trim()) || !/^\d{10,15}$/.test(v.replace(/\D/g, ''))
        ? 'Enter a valid phone number with at least 10 digits.'
        : false,
  email: (v) => v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Enter a valid email, such as name@example.com.',
  treatment: (v) => !v && 'Choose the area you would like help with.',
  date: (v) => (!v ? 'Choose a preferred date.' : v < today() && 'Choose today or a later date.'),
  time: (v) => !v && 'Choose a preferred time.',
  consent: (v) => !v && 'Tick the box so we can contact you about your appointment.',
};
const check = (name, value) => rules[name]?.(value) || '';

const control =
  'w-full min-h-13 rounded-field border bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus-visible:outline-offset-0';

function Field({ name, label, optional, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className="mb-2 block font-semibold">
        {label}{optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

function FieldError({ name, error }) {
  return (
    <p id={`e-${name}`} aria-live="polite" className={error ? 'mt-2 flex gap-2 text-danger' : ''}>
      {error && <><CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />{error}</>}
    </p>
  );
}

const summary = (v) =>
  [
    'Hello Tambi Clinic, I would like to book an appointment.',
    '',
    `Name: ${v.firstName.trim()} ${v.lastName.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
    `Treatment: ${v.treatment}`,
    `Preferred date: ${v.date}`,
    `Preferred time: ${v.time}`,
    v.message.trim() ? `Message: ${v.message.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

export default function AppointmentForm() {
  const [values, setValues] = useState({
    firstName: '', lastName: '', phone: '', email: '', treatment: '', date: '', time: '', message: '', consent: false,
  });
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);
  const [minDate, setMinDate] = useState();
  const formRef = useRef(null);
  // Set in the browser, so the built page never carries an old date.
  useEffect(() => setMinDate(today()), []);
  const panelRef = useRef(null);

  useEffect(() => {
    if (opened) panelRef.current?.focus();
  }, [opened]);

  const bind = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    required: name in rules && name !== 'email',
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': `e-${name}`,
    onChange: (e) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) setErrors((x) => ({ ...x, [name]: check(name, value) }));
    },
    onBlur: (e) => {
      const value = e.target.value;
      setErrors((x) => ({ ...x, [name]: check(name, value) }));
    },
    className: `${control} ${errors[name] ? 'border-danger' : 'border-field'}`,
  });

  const chatHref = whatsappHref(summary(values));

  function submit(e) {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(rules).map((n) => [n, check(n, values[n])]));
    setErrors(found);
    const firstBad = Object.keys(rules).find((n) => found[n]);
    if (firstBad) {
      formRef.current.elements[firstBad].focus();
      return;
    }
    window.open(chatHref, '_blank', 'noopener,noreferrer');
    setOpened(true);
  }

  // We cannot see whether the patient pressed send, so this never claims the request was received.
  if (opened) {
    return (
      <div ref={panelRef} tabIndex={-1} role="status" className="rounded-card bg-white p-6 shadow-soft outline-none sm:p-10">
        <WhatsAppIcon className="size-10 text-whatsapp" />
        <h3 className="mt-5 text-h4">Press send in WhatsApp to finish</h3>
        <p className="mt-3 text-lead text-muted">
          WhatsApp should now be open with the message below. We receive your request only after you press send there.
        </p>
        <p className="mt-6 rounded-field bg-canvas p-5 whitespace-pre-wrap [overflow-wrap:anywhere]">{summary(values)}</p>
        <Button href={chatHref} icon={WhatsAppIcon} className="mt-6">Open WhatsApp again</Button>
        <button type="button" onClick={() => setOpened(false)} className="mt-6 block min-h-11 font-semibold text-brand underline underline-offset-4">
          Edit my details
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label="Appointment request" className="rounded-card bg-white p-5 shadow-soft sm:p-8 xl:p-10">
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field name="firstName" label="First name" error={errors.firstName}><input type="text" autoComplete="given-name" {...bind('firstName')} /></Field>
        <Field name="lastName" label="Last name" error={errors.lastName}><input type="text" autoComplete="family-name" {...bind('lastName')} /></Field>
        <Field name="phone" label="Phone" error={errors.phone}><input type="tel" autoComplete="tel" inputMode="tel" {...bind('phone')} /></Field>
        <Field name="email" label="Email" optional error={errors.email}><input type="email" autoComplete="email" {...bind('email')} /></Field>
        <Field name="treatment" label="Treatment type" error={errors.treatment} className="sm:col-span-2">
          <select {...bind('treatment')}>
            <option value="">Choose an area</option>
            {mainTreatments.map((t) => <option key={t.slug}>{t.title}</option>)}
            <option>Something else</option>
          </select>
        </Field>
        <Field name="date" label="Preferred date" error={errors.date}><input type="date" min={minDate} {...bind('date')} /></Field>
        <Field name="time" label="Preferred time" error={errors.time}>
          <select {...bind('time')}>
            <option value="">Choose a time</option>
            {times.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field name="message" label="Message" optional className="sm:col-span-2">
          <textarea data-lenis-prevent rows={3} maxLength={600} {...bind('message')} className={`${control} resize-y border-field`} />
        </Field>
        <div className="sm:col-span-2">
          <label htmlFor="f-consent" className="flex cursor-pointer gap-3 py-1">
            <input
              type="checkbox"
              id="f-consent"
              name="consent"
              required
              checked={values.consent}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby="e-consent"
              onChange={(e) => {
                const consent = e.target.checked;
                setValues((v) => ({ ...v, consent }));
                setErrors((x) => ({ ...x, consent: check('consent', consent) }));
              }}
              className="mt-0.5 size-6 shrink-0 accent-brand"
            />
            <span>I agree that Tambi Clinic may use these details to contact me about my appointment.</span>
          </label>
          <FieldError name="consent" error={errors.consent} />
          <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-brand underline underline-offset-4">Read our privacy policy</Link>
        </div>
      </div>

      <Button type="submit" icon={WhatsAppIcon} className="mt-4">Request Appointment</Button>
      <p className="mt-4 text-muted">Opens WhatsApp with your details filled in. You press send.</p>
    </form>
  );
}
