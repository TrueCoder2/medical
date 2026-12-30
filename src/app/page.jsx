import Hero from '@/components/home/Hero.jsx';
import AreaStrip from '@/components/home/AreaStrip.jsx';
import AboutSection from '@/components/home/AboutSection.jsx';
import TreatmentsSection from '@/components/home/TreatmentsSection.jsx';
import WhyChooseUs from '@/components/home/WhyChooseUs.jsx';
import StoreSection from '@/components/home/StoreSection.jsx';
import DoctorsSection from '@/components/home/DoctorsSection.jsx';
import ReviewsSection from '@/components/home/ReviewsSection.jsx';
import HowItWorks from '@/components/home/HowItWorks.jsx';
import FaqSection from '@/components/home/FaqSection.jsx';
import JsonLd from '@/components/ui/JsonLd.jsx';
import { pageMetadata } from '@/lib/seo.js';

export const metadata = pageMetadata({
  path: '/',
  title: 'Tambi Clinic | Homeopathy Clinic and Medical Store in Jaipur',
  description:
    'Tambi Clinic is a homeopathy clinic with its own medical store at Gurjar Ki Thadi, Jaipur. See our doctors, treatments and timings, and book on WhatsApp.',
});

/** Each section's text is at the top of its own file in src/components/home. */
export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <AreaStrip />
      <AboutSection />
      <TreatmentsSection />
      <WhyChooseUs />
      <StoreSection />
      <DoctorsSection />
      <ReviewsSection />
      <HowItWorks />
      <FaqSection />
    </>
  );
}
