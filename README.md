# College Website — Northbridge Institute of Engineering & Technology (sample)

A modern, responsive, accessible website for a college, built with **Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript** and exported as a fully static site.

> "Northbridge Institute of Engineering & Technology", its people, recruiters and figures are **fictional placeholder content**. Replace them with your institution's real details before going live.

## Run it

Requires Node.js 18.18+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out locally
```

Deploy the `out/` folder to any static host (Netlify, Vercel, GitHub Pages, S3, cPanel).

## Folder structure

```
src/
  app/                    # One folder per page (App Router)
    page.tsx              # Home
    about/ academics/ admissions/ faculty/ placements/
    campus-life/ news/ news/[slug]/ contact/
    layout.tsx            # Fonts, SEO defaults, JSON-LD, ticker, navbar, footer, floating button
    sitemap.ts robots.ts  # Generated sitemap.xml and robots.txt
    globals.css           # Theme colours, fonts and shared component classes
  components/
    layout/               # Ticker, Navbar, Footer, EnquireButton
    forms/                # EnquiryForm, ContactForm, shared Field + useForm hook
    home/                 # Stats counter, Testimonials, RecruiterStrip
    ui/                   # Icon, Reveal (scroll animation), Section/PageHeader, Avatar
    FacultyGrid, Gallery (lightbox), NewsList, NewsCard, PlacementChart
  data/                   # ← ALL CONTENT LIVES HERE
  lib/forms.ts            # Validation + the backend hook for forms
  lib/seo.ts              # Per-page metadata helper, date/currency formatting
public/
  images/                 # Placeholder SVGs, to be replaced with real photos
  syllabus/               # Placeholder syllabus PDFs
scripts/generate-placeholders.mjs
```

## Editing content (no component changes needed)

| What | File |
|---|---|
| College name, address, phone, email, socials, map, navigation menu | `src/data/site.ts` |
| Ticker notices | `src/data/announcements.ts` |
| Home stats and highlights | `src/data/stats.ts` |
| Testimonials | `src/data/testimonials.ts` |
| History, vision, mission, principal, accreditations, leadership | `src/data/about.ts` |
| Departments and programmes (duration, eligibility, intake, syllabus link) | `src/data/departments.ts` |
| Faculty | `src/data/faculty.ts` |
| Admission steps, dates, fees, scholarships, FAQ | `src/data/admissions.ts` |
| Placement stats, year-wise chart, recruiters, placement cell | `src/data/placements.ts` |
| Facilities, clubs, gallery | `src/data/campus.ts` |
| News & events (each item gets its own page at `/news/<slug>/`) | `src/data/news.ts` |

**Images:** drop real photos into `public/images/` and update the paths in the data files (`.jpg` and `.webp` work too). Faculty photos are optional (`photo: "/images/faculty/name.jpg"`). Without one, a card shows the person's initials.
**Syllabus PDFs:** replace the files in `public/syllabus/` and keep the paths in `departments.ts` in sync.
**Colours and fonts:** edit the `@theme` block in `src/app/globals.css` and the font imports in `src/app/layout.tsx`.

## Forms: connecting a backend

Both forms (the enquiry form in the floating button and on Admissions, and the contact form) validate in the browser and show success and error states. To receive submissions, set environment variables (copy `.env.example` to `.env.local`):

```
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://formspree.io/f/xxxx
NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/yyyy
```

Each form POSTs JSON to its endpoint. If no endpoint is set, the site runs in **demo mode** and only simulates success. To send email with an API or a CRM instead, change `submitForm()` in `src/lib/forms.ts`. A hidden honeypot field filters out simple bots.

## SEO

- Per-page `<title>`, description, canonical URL, Open Graph and Twitter tags (`src/lib/seo.ts`)
- `CollegeOrUniversity` JSON-LD on every page, `FAQPage` on Admissions, and `NewsArticle` or `Event` on each news page
- `/sitemap.xml` and `/robots.txt` generated at build time
- Set `NEXT_PUBLIC_SITE_URL` to your real domain before building
- Replace `public/images/og-image.svg` with a 1200×630 **PNG or JPG**, because most social networks don't render SVG previews. Then update its path in `layout.tsx` and `lib/seo.ts`.

## Accessibility and performance

- Semantic landmarks, a skip link, labelled forms with `aria-invalid` and error descriptions, visible focus rings
- Dropdown menus, the mobile menu, the FAQ accordion, the enquiry dialog and the gallery lightbox (arrow keys and Esc) all work with the keyboard
- The ticker has a pause button. All animations respect `prefers-reduced-motion`, and content stays visible without JavaScript.
- The colour palette is chosen for WCAG AA contrast. Gold (`gold-500`) is used only as a background behind dark text, and `gold-700` is used for gold text on light backgrounds.
- Images below the fold are lazy-loaded, the map iframe is lazy-loaded, the site is fully static, and there are no chart or UI libraries

## Notes

- The "Important dates" timeline marks dates as past when the site is **built**, so rebuild after the dates change.
- The project pins TypeScript 5, because Next.js 15 doesn't support TypeScript 7.
