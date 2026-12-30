'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useInView } from 'motion/react';
import { Menu } from 'lucide-react';
import { isActive } from '../../lib/links.js';
import BookButton from '../ui/BookButton.jsx';
import Logo from '../ui/Logo.jsx';
import MobileMenu from './MobileMenu.jsx';

// Menu links, on large screens and in the phone menu.
const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Medical Store', to: '/medical-store' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  // Watches the first few pixels of the page, so nothing runs on every scroll frame.
  const pageTop = useRef(null);
  const scrolled = !useInView(pageTop, { initial: true });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div ref={pageTop} aria-hidden="true" className="pointer-events-none absolute top-0 h-6 w-px" />
      <header className="fixed inset-x-0 top-0 z-40 pt-3">
        <div className="shell">
          <div
            data-scrolled={scrolled || undefined}
            className="group/bar relative flex items-center justify-between gap-3 px-3 py-2.5 transition-transform duration-500 ease-soft data-scrolled:-translate-y-1 data-scrolled:scale-[0.97] sm:px-4"
          >
            {/* No background blur: it would be redrawn on every frame while scrolling. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-full border border-line bg-white/97 opacity-0 shadow-soft transition-opacity duration-400 group-data-scrolled/bar:opacity-100"
            />
            <Link href="/" aria-label="Tambi Clinic, home" className="rounded-full py-1">
              <Logo />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link
                      href={item.to}
                      aria-current={isActive(item.to, pathname) ? 'page' : undefined}
                      className="group relative flex min-h-11 items-center rounded-full px-2 text-base whitespace-nowrap text-muted hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink xl:px-4"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-soft group-hover:scale-x-100 group-aria-[current=page]:scale-x-100 xl:inset-x-4"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <BookButton className="hidden! lg:inline-flex!" />
            <button
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="grid size-12 place-items-center rounded-full bg-brand text-white lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <MobileMenu nav={nav} open={menuOpen} onClose={() => setMenuOpen(false)} />
      </header>
    </>
  );
}
