# डिजाइन दिशा / Design direction

Reading this as: an editorial Nepali commemorative alumni-committee and publication showcase for former students, teachers, parents and well-wishers of Shree Panchakanya Madhyamik Bidhyalaya, Bhojpur, in an archival Nepali printmaking and *dhaka*-framed editorial style.

Dials: **ENERGY 3 / RHYTHM 3 / MOTION 2**

## Source of direction

The supplied reference is a letter from श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च (PKMBAA), dated २०८३/०८/०३. It names the committee, its location (`पौवादुङमा ३, च्याङ्ग्रे, भोजपुर`), its formation year `२०८०`, the `विद्यालय दर्पण` publication, its eight subject areas, an approximate page count (`करिब ३५० पृष्ठ`), and two office bearers (`लक्ष्मण कार्की` and `काजीमान थापा`). The page uses that document as its identity and evidence. Colors, geometric framing and bookbinding craft are an interpretation of an institutional letter and eastern Nepali commemorative printmaking, not a supplied brand guide.

Implementation: Next.js App Router with TypeScript. Fonts load through `next/font/google`; interaction lives in `components/Landing.tsx`.

## Decisions and reasons

- **Palette (3 cores + 1 accent, WCAG AA verified):** Warm lokta-ivory ground (`#fbf6ec`), crisp cotton-paper sheets (`#fffdf9`) and warm parchment band (`#f1e6d2`) paired with deep Himalayan pine ink (`#13211a` / `#16241d`) for readability and tonal layering; Dhaka maroon (`#7d2020`, hover `#5c1515`) for primary institutional actions and marks; Himalayan brass gold (`#e0a94f` on pine/maroon, `#855510` on light paper) as the single deliberate accent highlighting key editorial focal moments.
- **Typography (`Noto Serif Devanagari` + `Noto Sans Devanagari`):** Serif weights `400`–`800` give display headlines, book cover lettering and official headings authoritative Nepali literary character; sans weights `400`–`700` keep long Nepali and English copy crisp and scannable across screens.
- **Identity motif (Nepali *dhaka* geometric border & double archival rule):** A fine geometric *dhaka* diamond-chevron border band frames the commemorative publication showcase, while double hairline rules and square-cornered stamp borders echo official Nepali school letterheads.
- **Rhythm & composition variation (RHYTHM 3):**
  1. Sticky refined header with live section tracking and accessible Nepali/English switch.
  2. Asymmetric Hero pairing expressive display typography with a stacked two-sheet archival letter folio and stamp seal.
  3. Section 01 (`#about`): Monumental `२०८०` founding plaque alongside a stepped community directory where the namesake alumni tier leads cleanly above the remaining three groups.
  4. Section 02 (`#darpan`): Deep pine showcase centering a tactile 3D clothbound hardcover visual of `विद्यालय दर्पण` (`करिब ३५० पृष्ठ`) paired with an interactive 2×4 chapter index that connects directly to the writing desk.
  5. Section 03 (`#committee`): Editorial signatory gallery with brass-ringed monogram medallions and documented notice provenance.
  6. Section 04 (`#contribute`): Split writing-desk studio with quick-pick topic chips, live word/character counter, accessible validation, and a live manuscript sheet preview with copy, `.txt` download and print actions.
- **Selective elevation:** Shadows lift only tactile physical artifacts off the page (the stacked hero letter folio, the 3D Darpan hardcover book, and the prepared manuscript preview sheet) while structural bands sit grounded.
- **Honest assets:** No fabricated photographs, portraits, testimonials or invented counts. Initial monograms represent the two named signatories, and the Darpan hardcover displays only real document facts.
- **Purposeful motion (MOTION 2):** One-shot intersection reveals, subtle 3D book hover pivot, active section tracking, and crisp form state transitions. All motion stops under `prefers-reduced-motion: reduce`, and all content stays visible without JavaScript.

## Placeholders to replace with real information

- Contact details in the footer are marked `[थप्नुहोस्]` / `[add here]`. No phone number or email was present in the supplied document.
- Additional committee members are not shown because only two names appear in the source.
