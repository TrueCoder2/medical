import localFont from 'next/font/local';
import './globals.css';
import { siteUrl } from '../lib/siteUrl.js';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import MobileBar from '../components/layout/MobileBar.jsx';
import FloatingWhatsApp from '../components/layout/FloatingWhatsApp.jsx';
import PageFade from '../components/layout/PageFade.jsx';
import SmoothScroll from '../components/layout/SmoothScroll.jsx';

const manrope = localFont({
  src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  display: 'swap',
  variable: '--font-manrope',
});

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: 'Tambi Clinic',
  description: 'Homeopathy clinic with an in-house medical store in Jaipur.',
  // Stops phones from restyling the numbers we already link.
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#F7F6F1', viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Without JavaScript, show everything that would normally animate in. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY"],[style*="blur"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-brand px-6 py-3 font-semibold text-white focus:translate-y-0">
          Skip to main content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="min-h-dvh overflow-x-clip">
          <PageFade>{children}</PageFade>
        </main>
        <Footer />
        <MobileBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
