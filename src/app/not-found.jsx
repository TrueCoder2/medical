import Link from 'next/link';
import Button from '@/components/ui/Button.jsx';
import PageHero from '@/components/ui/PageHero.jsx';

export const metadata = {
  title: 'Page not found | Tambi Clinic',
  description: 'The link may be old or mistyped. Here are some places to go next.',
};

const links = [
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Medical Store', to: '/medical-store' },
  { label: 'Contact', to: '/contact' },
];

export default function NotFound() {
  return (
    <>
      <PageHero
        title="We could not find that page"
        text="The link may be old or mistyped. Here are some places to go next."
        image={{
          src: 'https://images.unsplash.com/photo-1768198566219-17af2152bdfb',
          alt: 'Delicate white wildflowers in soft morning light',
        }}
      >
        <Button to="/">Back to home</Button>
      </PageHero>
      <nav aria-label="Suggested pages" className="shell py-14">
        <ul className="flex flex-wrap gap-3">
          {links.map((n) => (
            <li key={n.to}><Link href={n.to} className="inline-flex min-h-12 items-center rounded-full bg-tint-green px-6 font-semibold">{n.label}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
