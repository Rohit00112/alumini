# पूर्व विद्यार्थी मञ्च landing page

Next.js App Router landing page for श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च (PKMBAA), based on the supplied committee letter.

## Run locally

```bash
cd /Users/sujansubedi/dev/alumini
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Files

- `app/layout.tsx`: Nepali fonts and page metadata.
- `app/page.tsx`: the `/` route.
- `components/Landing.tsx`: bilingual copy, language switch, section-tracking nav, mobile menu, publication chapter index and drafting desk.
- `app/globals.css`: palette, typography, dhaka-inspired bands, responsive layout and motion.
- `DESIGN.md`: design direction, dials and the reason behind each decision.

## Replace before launch

1. Footer contact line currently reads `सम्पर्क विवरण: [थप्नुहोस्]`. Add the real phone number or email in `components/Landing.tsx`.
2. If the committee has a logo, replace the `.brand-mark` and `.brand-text` markup in `components/Landing.tsx` with an image that has a real `alt` value.
3. If official brand colors exist, update the CSS variables at the top of `app/globals.css`. Current values are an interpretation of an institutional letter, documented in `DESIGN.md`.
4. Add remaining committee members only when their names and roles are confirmed. The page currently shows the two signatories from the letter.

## Deploy

Standard Next.js deployment. Push the repository to a host that supports Next.js, or run `npm run build` and `npm start` on a Node server. The page is prerendered as static content by `next build`.

## Features

- Sticky header with active-section tracking and a bilingual switch.
- Publication chapter index: selecting a chapter and using its action opens the writing desk with that topic preselected.
- Writing desk with quick topic chips, live word and character counts, validation, reset, and a manuscript preview.
- Prepared drafts can be copied, downloaded as a `.txt` file or printed. Nothing is submitted to a server.

## Languages

The default language is Nepali. The header switch offers नेपाली and English. The choice is saved in `localStorage` and updates `html lang`, the page title and the meta description. All page copy, form validation, topic selections and draft output translate with it.

## Content source

Names, date, location, formation year, publication details, topics and page count come from the supplied letter. English text is a faithful translation of the Nepali copy. The drafting tool prepares a local draft and never submits data anywhere.
