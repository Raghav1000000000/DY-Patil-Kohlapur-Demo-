# DY Patil University Website — Claude Code Instructions

## Stack
Next.js 14 + TypeScript + Tailwind CSS 3 + Lucide React icons

## Brand Colors
- Navy: #1B2A4A (hero backgrounds, headers, footer)
- Gold: #C9982A (accents, CTAs, dividers, highlights)
- Cream: #F9F7F2 (section backgrounds)

## Key Files
- `lib/data.ts` — ALL content lives here. Edit here to update colleges, accreditations, contact info, stats.
- `app/layout.tsx` — Root layout. Navbar + Footer + WhatsApp button on every page.
- `components/Navbar.tsx` — Sticky navigation with mobile menu
- `components/Footer.tsx` — Full footer
- `components/WhatsAppButton.tsx` — Floating green WhatsApp button

## Pages
- `/` → Homepage
- `/colleges` → All 10 colleges grid with fees + degrees
- `/admissions` → How to apply, programmes table, documents needed
- `/accreditations` → NAAC A++, QS, NIRF, rankings
- `/contact` → Phone, WhatsApp, address, statutory committees
- `/hospital` → 1,400-bed teaching hospital — departments, facilities, contact
- `/privacy` → DPDP Act 2023 compliant privacy policy

## CSS Classes (globals.css)
- `.btn-gold` — Primary CTA button (gold background)
- `.btn-outline` — Secondary outlined button

## Commands
```bash
npm run dev      # Dev server at http://localhost:3000
npm run build    # Check for TypeScript errors
npm run lint     # Lint check
```

## Next Steps to Build
- [x] Individual college pages: app/colleges/[slug]/page.tsx
- [x] Search/filter on colleges page (use useState client component)
- [x] News/Events section on homepage
- [x] Photo gallery (Student Life section)
- [x] Google Analytics 4: add <Script> in layout.tsx
- [x] Sitemap: install next-sitemap, add next-sitemap.config.js
- [x] robots.txt: create public/robots.txt
- [x] Hospital page: /hospital

## Environment & Tracking

- **GA4 Measurement ID**: defined as `GA_MEASUREMENT_ID` constant at the top of `app/layout.tsx`
- To activate tracking, replace `G-XXXXXXXXXX` with the real ID from:
  Google Analytics → Admin → Data Streams → Web stream → Measurement ID (looks like `G-ABC123DEF4`)
- Scripts use `strategy="afterInteractive"` — loads after hydration, no impact on LCP

## Sitemap & robots.txt

- Config: `next-sitemap.config.js` — siteUrl defaults to `https://dypatilunikop.org` (override with `SITE_URL` env var)
- Generated automatically on `npm run build` via the `postbuild` script
- Outputs `public/sitemap.xml`, `public/sitemap-0.xml`, and `public/robots.txt`
- Dynamic `/colleges/[slug]` paths are listed in `additionalPaths` — update the slugs array there if colleges change
- **Do not** commit generated sitemap/robots files — add them to `.gitignore` if using CI/CD

## Patterns for New Pages
Every page follows this structure:
1. Navy hero section with page title + gold divider
2. Alternating white/cream content sections
3. Navy CTA section at the bottom

## How to Add a New College
Edit lib/data.ts → colleges array. Copy an existing entry and change the values.
Slug must be unique and URL-safe (lowercase, hyphens only).
