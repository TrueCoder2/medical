import Accordion from '../ui/Accordion.jsx';
import Heading from '../ui/Heading.jsx';
import Reveal from '../ui/Reveal.jsx';

const questions = [
  {
    q: 'How do I book an appointment?',
    a: 'Press any Book Appointment button to message us on WhatsApp, fill in the form on our Contact page, or call +91 76657 16791. A message is not a confirmed booking. Your appointment is fixed once our team has agreed a time with you.',
  },
  {
    q: 'What are the clinic and medical store timings?',
    a: 'Doctors see patients from 10 AM to 2 PM and from 5 PM to 9 PM. The medical store is open from 7:30 AM to 10 PM.',
  },
  {
    q: 'What should I expect at my first visit?',
    a: 'Your doctor will ask about your main concern, medical history, sleep, diet, daily routine and current medicines. Please bring recent test reports, old prescriptions and a list of anything you take, including supplements.',
  },
  {
    q: 'Can I consult a doctor online?',
    a: '[Online consultation availability to be confirmed.] Please message us before booking if you cannot travel. Some concerns need a physical examination, and your doctor may ask you to come in or to visit a hospital.',
  },
  {
    q: 'Should I continue my current medicines?',
    a: 'Yes. Do not stop, skip or change any prescribed medicine because of a homeopathic consultation. Tell us everything you take, and speak to the doctor who prescribed it before making any change.',
  },
  {
    q: 'How much does a consultation cost?',
    a: 'The consultation fee is [Consultation fee]. Medicines from our store are charged separately. You are welcome to ask about costs before you book.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-section">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Heading>Common questions</Heading>
          <p className="mt-5 max-w-sm text-lead text-muted">If your question is not here, ask us on WhatsApp.</p>
        </Reveal>
        <Reveal index={1}><Accordion items={questions} /></Reveal>
      </div>
    </section>
  );
}
