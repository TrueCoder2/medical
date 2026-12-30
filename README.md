# Tambi Clinic website

Next.js (App Router, JavaScript), Tailwind CSS and Motion.

## Run

- `npm install`
- `npm run dev` opens the site at http://localhost:3000
- `npm run build` creates the `out/` folder with the finished site. It is not source code, so you can delete it at any time.

## Edit content

Text, lists and photos are written in the page or component that shows them. Open the file and edit it there. Lists sit at the top of the file.

| To change | Open |
| --- | --- |
| Home page sections | `src/components/home/`: `Hero`, `AreaStrip`, `AboutSection`, `TreatmentsSection`, `WhyChooseUs`, `StoreSection`, `DoctorsSection`, `ReviewsSection`, `HowItWorks`, `FaqSection` |
| Order of the home page sections | `src/app/page.jsx` |
| About page | `src/app/about/page.jsx` (figures, founder and store front photos: `AboutSection`, doctors: `DoctorsSection`) |
| Treatments list page | `src/app/treatments/page.jsx` |
| The treatments themselves | `src/app/treatments/treatments.js` (`mainTreatments` also appear on Home, in the footer and in the form; `moreTreatments` only on the Treatments page) |
| Wording shared by all treatment pages | `src/app/treatments/[slug]/page.jsx` |
| Medical Store page | `src/app/medical-store/page.jsx` |
| Contact page | `src/app/contact/page.jsx` |
| Appointment form | `src/components/home/AppointmentSection.jsx` and `AppointmentForm.jsx` |
| Privacy Policy, Terms | `src/app/privacy-policy/page.jsx`, `src/app/terms-and-conditions/page.jsx` |
| Menu | `src/components/layout/Header.jsx` |
| Footer | `src/components/layout/Footer.jsx` |
| Logo | `src/components/ui/Logo.jsx` |
| WhatsApp number and booking message for all buttons | `src/lib/links.js` (keep the 91 country code) |
| WhatsApp number for the round icon | `src/components/layout/FloatingWhatsApp.jsx` |

Each page's SEO title and description are in `metadata` at the top of its `page.jsx`. The clinic details that Google reads are in `src/components/ui/JsonLd.jsx`. Add a new page's address to `src/app/sitemap.js`.

Anything in `[square brackets]` is a missing fact and is highlighted on the site until you replace it.

The reviews in `ReviewsSection` are samples that nobody wrote, and their "Sample review" tag is switched off. Replace them with real ones before going live.

### Details that appear in more than one file

Use search and replace across the whole `src` folder (Ctrl+Shift+H in VS Code) when one of these changes:

- **Phone numbers:** search `76657 16791` and `76657 34226`, then `917665716791` for the WhatsApp and Google versions.
- **Email:** search `tambimedicalstore@gmail.com`.
- **Address:** search `21 Champa Nagar`, and `21%20Champa` for the map links.
- **Clinic hours:** the `Hero`, `Footer`, `DoctorsSection`, `FaqSection`, Contact and `treatments/[slug]` page files.
- **Store hours:** the `StoreSection`, `Footer`, `FaqSection`, Medical Store and Contact page files.

## Photos

The clinic's photos are in `public/photos`. To change one, put the new file there and edit `src` and `alt` where the photo is used. The full-size files are in `original-photos`, which is not published. Do not keep files in `out`: every build empties it.

## Go live

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your full website address. Without it there are no canonical links, sitemap entries or social preview images.
2. Run `npm run build`.
3. Upload everything inside `out/` to any web host, or connect the project to Vercel.
4. Submit `/sitemap.xml` in Google Search Console.
