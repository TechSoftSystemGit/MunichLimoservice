# Phase 5 – Trust & E-E-A-T fixes (issues #22–#27)

Date: 2026-12-30
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
Phase 4 snapshot: `docs/seo/backup/phase5-before/phase4-complete.patch`, `source-snapshot.tar.gz`

## Summary

Phase 5 changes are content and structured-data only. No routes, posts, prices, dependencies, legal text or Google Business Profile data were changed. Unsupported marketing claims were removed or softened. Confirmed identity data was added to JSON-LD and the About page. Fleet capacity numbers were removed from the airport FAQ and left as owner-confirmation items. Legal policy text was not rewritten.

## #22 Privacy policy and third-party disclosures

Status: REQUIRES LEGAL REVIEW (non-legal code fix PARTIALLY RESOLVED)

Problem: The audit found privacy-policy statements that do not match the codebase, plus missing disclosures.

Still exists: Yes, in `lib/legal-documents.json` (untouched). The privacy text still contains editor instructions and claims that need legal review.

Evidence and inventory:
- Cookie banner/Google Ads/Consent Mode: no CMP, Google Analytics, Google Tag Manager or Google Ads tag is present in the codebase.
- ETO booking embed loads only after explicit consent (`Buchungssystem laden`). No third-party request is made before consent (QA checks this).
- GTranslate is optional and starts only after a language click; it stores the selected language in `localStorage` under `__GT_TRANSLATE_LANGS`.
- Google Maps is used as external links only.
- Google Reviews are rendered from a static snapshot in `lib/reviews.ts`; no review schema is emitted.
- Booking API stores receipts locally and uses Hostinger SMTP, Resend and Twilio adapters that are not configured locally.
- `sessionStorage` keys `mls-event:*` are used for event-state only, with analytics and consent gating.

Changes made:
- None to legal text. This is deliberate, because legal review is required.

Open legal items:
- Remove or correct the cookie-settings instruction line.
- Add payment-provider names.
- Add disclosures for ETO booking, GTranslate, hosting, SMTP, Resend, Twilio, Google Reviews and booking storage/retention.
- Correct the claims about a consent banner, Google Ads and Consent Mode.

## #23 Company identity and NAP

Status: PARTIALLY RESOLVED

Master company record (from `lib/business.ts`, used in JSON-LD and About page):
- Brand: Munich Limo Service
- Legal entity: HeyDriver GmbH
- Address: Carl-Zeiss-Ring 15a, 85737 Ismaning, Germany
- Phone: +49 89 37049601
- Email: info@munichlimoservice.com
- Website: https://munichlimoservice.com/
- Register: Amtsgericht München, HRB 230515
- VAT ID: DE310380320
- Tax number: 143/145/91926
- Managing director: Rached Chaabane
- Hours: Monday–Sunday, 24 hours

Problem: The audit mentioned `Guldeinstr. 24 München`. This address was not found in source, docs or the live site on 2026-12-30. All live and source references use Carl-Zeiss-Ring 15a. Status: NOT REPRODUCED.

Changes made:
- `components/ui.tsx`: added `vatID: business.vatId` to Organization/LocalBusiness JSON-LD. Production renders `"vatID":"DE310380320"`, `"legalName":"HeyDriver GmbH"`, `"streetAddress":"Carl-Zeiss-Ring 15a"`.
- `app/[slug]/page.tsx`: added an About section titled "ANBIETER & KONTAKT / Wer hinter Munich Limo Service steht." It states the legal provider, Ismaning location, Impressum link, phone, email and contact form link.

Remaining legal review:
- Legal texts use "handelnd unter der Geschäftsbezeichnung Munich Limo" and the AGB heading "HeyDriver GmbH – Munich Limo", while the brand is "Munich Limo Service". This wording needs legal review.

## #24 Fleet accuracy

Status: PARTIALLY RESOLVED (owner confirmation pending)

Problem: Conflicting numeric capacities and unsupported equipment claims.

Changes made:
- `app/limousinenservice-flughafen-munchen/copy.ts`: removed the FAQ sentence with fixed capacities ("1 bis 3 Personen mit 2 Koffern", "bis zu 7 Personen mit 7 Koffern") and replaced it with confirmation wording. Removed the WLAN claim and royal-family/parliament/Quintessentially claim.
- `lib/fleet-capacity.ts` was not changed. Its values are marked as typical values, not confirmed inventory.

Master fleet capacity table (typical values, not confirmed):
| Vehicle class | Passengers | Suitcases | Hand luggage |
|---|---:|---:|---:|
| Business Class | 3 | 2 | 1 |
| First Class | 3 | 2 | 1 |
| Electric Premium | 3 | 3 | 2 |
| Business Van | 6 | 5 | 4 |
| Group Van | 16 | 10 | 5 |

Owner confirmation still needed:
- Actual vehicle models and counts.
- Confirmed passenger, suitcase and hand-luggage capacities.
- Equipment such as WLAN, child seats, wheelchair access and accessibility.
- Real vehicle photos.

Illustrative-image disclosures are preserved.

## #25 Credibility and About page

Status: PARTIALLY RESOLVED

Problem: Unsupported history, team, qualification and permit claims.

Changes made:
- Added verified provider information to the About page only.
- No founding year, team size, chauffeur count, languages, permits, insurance or training claims were invented.
- Existing blog author data (`TeamSEOTSS`, `tdim8`) and Organization author attribution were preserved.

## #26 Unsupported marketing claims

Status: RESOLVED for the claims listed below; remaining generic claims are intentional.

Removed or softened claims:
- `app/page.tsx`: removed "10+ Jahre Erfahrung", "Seit mehr als zehn Jahren", "versicherter Betrieb" and "erforderlichen Fahrerlaubnisse". Changed the quality panel to "24/7 Anfragen möglich". Changed "Erfahrene Chauffeure" benefit to "Ortskenntnis". Changed the maintenance FAQ and fleet-care text to neutral wording. Changed the arrival-time sentence to confirmation wording.
- `app/limousinenservice-flughafen-munchen/copy.ts`: removed 10-year claims, WLAN claim, royal/parliament/Quintessentially claim, "Über 10 Jahre Erfahrung" trust highlight, and fixed capacity numbers.
- `app/limousine-mieten-munchen/copy.ts`: removed 10-year claims; changed "lizenzierter Chauffeur" to "Professioneller Chauffeur".
- `app/chauffeurservice-stundenweise-munchen/copy.ts`: removed 10-year and "seit vielen Jahren" claims; removed licence/training/multilingual claim; softened the long-term customer loyalty claim.
- `app/limousinenservice-munchen-salzburg/copy.ts`: removed 10-year claims; removed trained/licensed/multilingual claims; removed royal/private-jet/parliament claim; changed "Stammkunden" to "Wiederkehrende Fahrten"; changed the trust statement.
- `app/event-chauffeur-munchen/copy.ts`: changed `10+ Jahre` fact to `Ismaning | Standort bei München`; removed 10-year claim; removed private-jet claim and prominent-guest experience; removed licence/training standards and FAQ; removed CEO/diplomat/royal-family FAQ claim.
- `app/privater-fahrer-munchen/copy.ts`: removed "modernster Technik", "bestens geschult", "besten Routen", "gut ausgebildet" and "garantieren".
- `lib/blog-posts.json`: 5 replacements in 2 older posts:
  - "garantierte Zuverlässigkeit" → planned pickup wording.
  - "gründlich überprüft/geschult" → defensive-driving wording.
  - "Kunden König" → customer wishes wording.
  - "London führende Chauffeure" → provider listing wording.
  - "Reise garantiert" → planning wording.

Kept intentionally:
- Generic service statements such as "erfahrene Chauffeure", "Zuverlässigkeit" and "Pünktlichkeit" as service aims.
- 24/7 availability, because `hoursConfirmed: true`.
- Target-audience mentions (CEOs, diplomats) as audience descriptions, not experience claims.

## #27 Google reviews

Status: PARTIALLY RESOLVED

Problem: Review snapshot and self-serving review schema.

Changes made:
- No change. The existing snapshot was checked against the live site on 2026-12-30 and matches: rating 5.0, 12 reviews, "Stand 4. November 2026", 4 genuine review texts, place ID `ChIJBePyaD1znkcR4upqlRtUG0Y`.
- No review schema is emitted. This is intentional.
- Google Business Profile was not touched.

## Third-party integration inventory

- ETO booking embed: active, consent-gated, iframe from `app.munichlimoservice.com`.
- GTranslate: optional, language click, `localStorage` key `__GT_TRANSLATE_LANGS`.
- Google Maps: external links only.
- Google Reviews: static snapshot in `lib/reviews.ts`, no review schema.
- Google Fonts, GA4, GTM, Google Ads: not present.
- Booking API: local receipt storage; Hostinger SMTP, Resend and Twilio adapters are not configured locally.
- `sessionStorage` keys `mls-event:*`: used for event state, with analytics and consent gating.

## Modified files in Phase 5

- `app/page.tsx`
- `app/limousinenservice-flughafen-munchen/copy.ts`
- `app/limousine-mieten-munchen/copy.ts`
- `app/chauffeurservice-stundenweise-munchen/copy.ts`
- `app/limousinenservice-munchen-salzburg/copy.ts`
- `app/event-chauffeur-munchen/copy.ts`
- `app/privater-fahrer-munchen/copy.ts`
- `lib/blog-posts.json`
- `components/ui.tsx`
- `app/[slug]/page.tsx`
- `docs/seo/backup/phase5-before/phase4-complete.patch`
- `docs/seo/backup/phase5-before/source-snapshot.tar.gz`
- `docs/qa/phase5-after/*` (screenshots)

## Build and QA results

- `npm run typecheck`: passed (exit 0).
- Staging build (`SITE_READY=false npm run build`): passed (exit 0).
- Staging QA (`QA_URL=http://127.0.0.1:3001 npm run qa`): passed. "PASS: 43 canonical pages (preview-noindex-gated), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404."
- Production build (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build`): passed (exit 0).
- Production QA (`QA_URL=http://127.0.0.1:3002 npm run qa`): passed. "PASS: 43 canonical pages (production-index), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404."
- `git diff --check`: passed (no whitespace errors).

Visual checks:
- Desktop 1440px and mobile 390px screenshots were captured for all modified routes. Horizontal overflow was 0 and no page errors occurred on any route.
- Screenshots: `docs/qa/phase5-after/`.

Production spot checks:
- Sitemap: 40 URLs.
- Robots: `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`, sitemap URL present.
- `/ueber-uns/`: title "Über Munich Limo Service | Chauffeurservice in München", canonical `https://munichlimoservice.com/ueber-uns/`, `index, follow`.
- `/impressum/`: `noindex, follow`.
- JSON-LD on `/ueber-uns/`: `"legalName":"HeyDriver GmbH"`, `"streetAddress":"Carl-Zeiss-Ring 15a"`, `"vatID":"DE310380320"`.

## Local preview URLs

- Staging: `http://127.0.0.1:3001/` (run `SITE_READY=false npm run build && npx next start -p 3001`)
- Production-index: `http://127.0.0.1:3002/` (run `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build && npx next start -p 3002`)

## Git status

- No commits, pushes, merges or deploys were made.
- Working tree contains uncommitted modifications and untracked phase backup/screenshot directories.
- Restored generated files: `AGENTS.md`, `next-env.d.ts`, `docs/qa`.

## Open items (owner / legal)

Legal review required:
- Privacy policy corrections (cookie line, payment providers, processor/retention list, CMP/Ads/Consent Mode claims).
- Brand wording in legal texts ("Munich Limo" vs "Munich Limo Service").

Owner confirmation required:
- Founding year and company history.
- Team, chauffeurs, qualifications and languages.
- PBefG permit/licence and insurance.
- Fleet capacities, equipment and actual models.
- Real vehicle and chauffeur photos.
- Hosting AVV, email/WhatsApp destination configuration.
- Google review live re-verification.

Unchanged open items from earlier phases:
- Pricing (#09) awaits owner.
- Production build environment variables.
- ETO English UI.
- Service-page inline CTAs.
- Oktoberfest 2025 article.
- CrUX/INP.