# Phase 2 Content Fixes — Verification & Closure (Audit 29 Dec 2026)

Verification date: 30 December 2026
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
State: changes are uncommitted. Nothing was committed, pushed, merged or deployed.

This report closes the Phase 2 content-quality issues #07 to #12 of the audit of 29 December 2026. It also records the final verification evidence, the QA investigation and the items that still need owner confirmation.

---

## 1. Issue status summary

| # | Issue | Status |
|---|-------|--------|
| #07 | AGB check, multiple-stop FAQ, misleading pricing claims | RESOLVED |
| #08 | Waiting-time and flight-delay facts, AGB alignment | RESOLVED |
| #09 | No invented prices, pricing table for owner approval | AWAITING OWNER CONFIRMATION |
| #10 | Homepage editorial refinement and word count | RESOLVED |
| #11 | Six English blog articles translated; all 21 reviewed | RESOLVED |
| #12 | German interface labels | RESOLVED |

No prices were invented and no pricing section was created. Issue #09 stays open until approved company prices are supplied.

---

## 2. #07 — AGB check and multiple-stop FAQ

- AGB source verified: `lib/legal-documents.json` (Stand 28 July 2026). The legal documents were not edited.
- Homepage multiple-stop FAQ now reads exactly:
  „Ja. Bitte nennen Sie alle Zwischenstopps bei der Anfrage. Je nach Route und Dauer können zusätzliche Kosten entstehen."
- Misleading pricing claims were softened. "Festpreise ohne versteckte Kosten" became "Festpreis nach Bestätigung".
- The homepage quote panel no longer says a customer paid no extra fee after a two-hour delay. It now states the waiting-time rule (see #08).
- Evidence: `app/page.tsx` (FAQ array, quality quote panel, editorial pricing text); `app/limousinenservice-flughafen-munchen/copy.ts` (`prices`).

## 3. #08 — Waiting-time and flight-delay facts vs. AGB

Approved AGB facts used (no legal edits):

| Topic | AGB rule |
|-------|----------|
| Airport waiting time | §9.1: up to 60 minutes included (meet-and-greet, initial parking fees) |
| Start of waiting time | §9.2: correct flight number → actual recorded landing time; §9.3: no/false flight number → confirmed pickup time |
| Extra airport time | §9.4: EUR 25.00 per commenced 15 minutes |
| Other pickup points | §10.1: 15 minutes included; §10.2: EUR 25.00 per commenced 15 minutes |
| No unlimited waiting | §10.7: no right to unlimited waiting |
| Flight monitoring | §11.1: provider *endeavours* (bemüht sich) to monitor public flight information |
| Customer notification | §9.6, §11.2: customer must inform immediately of delays, cancellation, rerouting, flight-number or airport changes |
| Diversion | §11.4: no automatic pickup at an alternate airport; §11.5: alternate pickup only by confirmation, adjusted fare and extra costs |
| Late notification | §11.6: cancellation/diversion reported under 2 hours before confirmed pickup → 100 % of booking price |
| Hourly cancellation | §14.1: hourly bookings free to cancel up to 24 hours before confirmed start |

Marketing alignment applied (no contradiction with AGB):

- Where marketing promised flight monitoring, wording now reflects the AGB duty to *endeavour*: "bemühen wir uns, die Ankunft anhand öffentlich verfügbarer Fluginformationen zu verfolgen" (homepage FAQ and editorial, airport copy, airport FAQ, waiting-time article, event page, Salzburg page, limousine page, hourly page).
- Homepage FAQ and airport FAQ now also state the false/missing flight-number rule (§9.3).
- Alternate-airport pickup is stated as "nur nach Bestätigung möglich" (§11.4/§11.5) in homepage editorial, airport copy and the waiting-time article.
- Removed "ohne Wartezeiten" from airport copy (now "ohne langes Warten").
- Unlimited free waiting is no longer promised anywhere. The waiting-time article states: "Eine unbegrenzte Wartezeit ist nicht vereinbart."
- Contextual links to `/agb/` are present in homepage copy, airport copy (linked "AGB" tokens) and the waiting-time article.

Files: `app/page.tsx`, `app/limousinenservice-flughafen-munchen/copy.ts`, `app/limousinenservice-flughafen-munchen/page.tsx`, `lib/blog-posts.json` (`chauffeurservice-wartezeit`), `app/event-chauffeur-munchen/copy.ts`, `app/limousinenservice-munchen-salzburg/copy.ts`, `app/limousine-mieten-munchen/copy.ts`, `app/chauffeurservice-stundenweise-munchen/copy.ts`.

## 4. #09 — Pricing (pending owner)

- No prices exist in the repository. No prices were invented and no pricing section was added.
- Public wording now says "Festpreis nach Bestätigung" and "Der Preis wird vor der Fahrt schriftlich bestätigt."
- Status: **AWAITING OWNER CONFIRMATION**.
- Needed from the owner before publishing prices: approved price list per service (airport transfer, hourly, business, event, city-to-city), per vehicle class, VAT statement, included waiting time and surcharges, validity date, and written approval to publish.

## 5. #10 — Homepage editorial

- Rendered word count in `<main>` (1440 px, Chromium innerText): **2,475 words before → 1,582 words after**. That is 893 words removed (-36 %), which meets the ~40 % guideline.
- No sections were removed. FAQ count remains 8; FAQ schema count matches the visible FAQ count (checked by QA).
- FAQs were rewritten in formal German and keep the term "Limousinenservice München".
- Repeated stock phrases were removed from the editorial blocks. Hero, header, footer, booking widget, fleet carousel, photos, animations, reviews, ETO, GTranslate and WhatsApp are unchanged in structure and design.

## 6. #11 — Blog translation and review

- Six English/mixed articles were translated to professional German:
  1. `chauffeur-kosten-pro-stunde`
  2. `chauffeurservice-fur-fuhrungskrafte`
  3. `transport-fur-geschaftsgaste`
  4. `geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise`
  5. `wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt`
  6. `wie-funktioniert-die-buchung-eines-limousinenservices`
- During final visual inspection, the `excerpt` fields of these six articles were still English (shown on blog cards and article headers, while meta descriptions in `lib/blog.ts` were already German). All six excerpts were translated to German in `lib/blog-posts.json`. Re-scan: no English-like body sentences and no English excerpts remain in the six articles; the other 15 excerpts were checked and are German.
- No invented experiences, fares or testimonials were added. Example cases in articles that are illustrative are marked as such (for example "Das Beispiel ist erfunden und dient nur zur Erklärung.").
- The Oktoberfest article (`oktoberfest-munchen-termine-tipps-infos`, dated 2025) was classified as a historical event guide, not evergreen content. Recommendation only: keep it as a dated guide and review it before each season. It was not rewritten, merged or removed.
- Recommendation only for the remaining 15 articles: they were reviewed and stay unchanged except for the AGB wording alignment on waiting/flight topics where needed.

## 7. #12 — German interface labels

| Before | After |
|--------|-------|
| View Details | Details ansehen |
| Fleet entdecken | Flotte entdecken |
| Other Fleet | Weitere Fahrzeuge |
| FIRST CLASS. FIRST IMPRESSION. | Erste Klasse. Ein bleibender Eindruck. |
| Book Now | Jetzt buchen |
| Read More | Weiterlesen |
| Learn More | Mehr erfahren |
| Fleet (visible label) | Fahrzeugklasse |
| Gewünschte Fleet: … | Gewünschte Fahrzeugklasse: … |

- The form field `name="Fleet"` was kept so the booking API mapping is unchanged.
- Labels were checked in buttons, navigation, fleet cards/tabs, headings, FAQs, forms, blog cards, accessibility labels, footer and validation messages.
- ETO UI and GTranslate were not touched. No English pages or new landing pages were created.
- `scripts/qa.mjs` now checks the new visible text "Gewünschte Fahrzeugklasse: First Class".

## 8. QA investigation: "Hourly conditional field not visible"

Result: **not a booking form defect**. It was an unreliable automated test.

What was checked:

1. Code review: `components/BookingForm.tsx` renders `Gewünschte Stunden` when `service === 'Stundenbuchung'`, sets `required` on it, and removes `required` from `Ziel`. `Flugnummer` only renders for `Flughafentransfer`.
2. Manual browser check on the production build (Chromium, 1440 px and 390 px):
   - Selecting "Stundenbuchung" shows "Gewünschte Stunden" (required, visible).
   - "Flugnummer" is absent.
   - "Ziel" is not required.
   - Mobile form has no overflow (scrollWidth 328 = clientWidth 328).
   - Switching back to "Flughafentransfer" shows "Flugnummer" and removes "Gewünschte Stunden".
   - Screenshots reviewed at desktop and mobile.
3. Cause of the intermittent failure: the old assertion used Playwright `isVisible()`, which returns at once and does not wait for React to render. In addition, `selectOption` can run before React hydration has attached the change handler. In that case the selected value is not sent to React state and the conditional field never appears. On a `next dev` server reached through `127.0.0.1`, Next.js blocks dev resources for that origin, so hydration did not happen at all and the failure became permanent (12/12). On the production build with a clean server, hydration completes and the form works.
4. Fix in `scripts/qa.mjs` (no assertion was removed or weakened):
   - Wait for `networkidle` after loading `/kontakt/`.
   - Retry the `selectOption('Stundenbuchung')` until hydration has attached the handler.
   - Use `waitFor({ state: 'visible' })` for "Gewünschte Stunden" and "Flugnummer".
   - The test still fails if the hourly field is missing or the airport field is shown for hourly service.

Test environment note: a stale `next start` process from an earlier build caused HTTP 500 for JS chunks after a rebuild. That was a test-server issue, not an app issue. Final QA runs used a freshly built build and a freshly started server on a free port.

## 9. Changes to `scripts/qa.mjs` and why they were necessary

1. Expected counts updated to the approved post-consolidation state: 21 blog posts (was 23), 176 redirects (was 174), 43 canonical routes (was 45), 40 indexable routes (was 42). The blog consolidation removed two posts and added two redirects, so the old hard-coded counts no longer matched the site.
2. Header comment updated from 42 to 40 production sitemap URLs.
3. Hourly/airport conditional field assertion hardened against hydration timing (see section 8).
4. Klasse-prefill message updated to the new visible German label "Gewünschte Fahrzeugklasse: First Class" and changed to an auto-waiting assertion.

The script still checks every route, redirect, sitemap/robots rule, canonical, H1, structured data, axe rules, overflow at 9 widths, form safety (booking POST intercepted, never sent), FAQ, fleet tabs, language selector, mobile menu and 404 responses.

## 10. Whitespace warnings (`git diff --check`)

- Warnings were caused by the added lines ending with `\r` in CRLF files, because the added lines carried CRLF while git treats `\r` as trailing whitespace.
- Only the lines reported by `git diff --check` were changed: the trailing `\r` was removed from those added lines. No unrelated lines were reformatted and no repository-wide line-ending setting was changed.
- Final `git diff --check`: exit 0, no output.

## 11. Visual browser inspection

Screenshots were taken from the production build (Chromium) at 1440 px and 390 px and reviewed. Pages inspected:

- Homepage (desktop and mobile): hero, editorial, FAQ and footer render correctly; no overflow, no clipping.
- Munich Airport Transfer page (desktop and mobile): layout and copy render correctly.
- Waiting-time article (desktop and mobile): renders correctly; TOC is collapsed by default on mobile.
- Six translated articles (desktop and mobile): German titles, excerpts and body render correctly after the excerpt fix.
- Fleet overview and First Class detail (desktop and mobile): German labels ("Details ansehen", "Weitere Fahrzeuge", "Diese Fahrzeugklasse anfragen", "Für jeden Reiseanlass die passende Anfrage.") render correctly; gallery thumbnail track scrolls inside its own container (intended).
- Contact page booking form with "Stundenbuchung" selected (desktop and mobile): all fields render, "Gewünschte Stunden" is visible, no overflow, sticky header does not cover focused fields.

Automated layout checks on these pages found no document horizontal overflow (scrollWidth equals innerWidth). The ETO booking area shows its loading placeholder while the external iframe loads; that is the existing third-party embed behaviour and was not changed. Lazy-loaded images below the fold were not loaded in the viewport check; no broken image responses were seen.

## 12. Final checks (final code state)

| Check | Result |
|-------|--------|
| `npm run typecheck` | PASS (exit 0) |
| `npm run build` (webpack, staging `SITE_READY=false`) | PASS (exit 0, 48 static outputs) |
| `npm run build` (production-index `SITE_READY=true`, `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`) | PASS (exit 0) |
| `npm run qa` (staging preview) | PASS — 43 canonical pages (preview-noindex-gated), 21 blog posts, 176 redirects (301 + final 200), 43 internal link paths / 291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404 |
| `npm run qa` (production-index) | PASS — 43 canonical pages (production-index), 21 blog posts, 176 redirects, 40 sitemap URLs (lastmod 21), robots references sitemap, axe 0 violations |
| `git diff --check` | PASS (exit 0, no output) |
| 43 canonical routes | Confirmed by QA |
| 21 blog articles | Confirmed by QA |
| 176 permanent redirects | Confirmed (all 301 + final 200) |
| 40 production sitemap URLs | Confirmed (includes `/book-online/`, excludes legal pages and `/privater-fahrer-munchen/`) |
| Staging remains noindex | Confirmed: `<meta name="robots" content="noindex, follow">`, sitemap empty, robots without sitemap reference |
| Booking functionality preserved | Confirmed: conditional fields, `?klasse=` prefill, prepared state, WhatsApp link, booking POST intercepted and never sent, ETO consent gate |
| No unintended design changes | Confirmed by diff review and visual inspection |
| No unrelated content modifications | Confirmed: only audit items, AGB wording alignment and QA counts |
| QA-generated files | `docs/qa/*` restored after runs to avoid committing generated artifacts |
| `AGENTS.md`, `next-env.d.ts` | Restored after Next.js CLI rewrote them during dev/build |

Known QA output detail: the production QA reported `bookingPostAttempted: true` because the test intentionally clicks the submit button while POST is intercepted and answered with HTTP 503 by the test itself. No real enquiry was sent. QA's API capability reported `email: false`, `whatsapp: false` because no delivery credentials are configured in this local environment.

## 13. Files in this Phase 2 change

- `app/page.tsx` — homepage FAQ, editorial, labels, waiting-time quote.
- `app/limousinenservice-flughafen-munchen/copy.ts`, `page.tsx` — waiting-time and flight wording, AGB link tokens.
- `app/event-chauffeur-munchen/copy.ts`, `app/limousine-mieten-munchen/copy.ts`, `app/limousinenservice-munchen-salzburg/copy.ts`, `app/chauffeurservice-stundenweise-munchen/copy.ts`, `app/business-chauffeur-munchen/copy.ts` — flight/waiting wording alignment and label updates.
- `app/[slug]/page.tsx`, `app/blog/[slug]/page.tsx`, `app/blog/page.tsx`, `app/fuhrpark/[vehicle]/page.tsx`, service page files — German labels and dates.
- `components/BookingForm.tsx`, `FleetTabs.tsx`, `Hero.tsx`, `HeroCars.tsx`, `OtherFleet.tsx`, `OtherServices.tsx`, `PageIntro.tsx`, `ServicesMenu.tsx`, `ui.tsx` — German interface labels.
- `lib/blog-posts.json` — six translations, excerpt translations, waiting-time article update, recomputed `toc`/`words` where applied.
- `lib/blog.ts` — German post descriptions and service links.
- `lib/redirects.mjs` — 176 redirects (from the approved blog consolidation).
- `scripts/qa.mjs` — counts, German label assertion, hydration-safe form check.
- `docs/seo/phase2-content-fixes-2026-12-29.md` — this report.

## 14. Remaining owner-confirmation requirements

1. **Public pricing (#09):** supply approved prices per service and vehicle class, VAT treatment, included waiting time and surcharges, validity, and written approval to publish. Until then the site keeps "Festpreis nach Bestätigung" and no price table.
2. **Legal review (recommended):** review the marketing-to-AGB alignment wording (waiting time, flight monitoring, alternate-airport pickup, late-notification costs) with the responsible legal contact. The AGB itself was not changed.
3. **Oktoberfest article:** decide whether the dated 2025 guide should be refreshed for the next season. Recommendation only; no change made.

## 15. Local preview

To view the staging preview locally:
`SITE_READY=false npm run dev -- --port 3011` then open `http://127.0.0.1:3011/`.
The preview server was stopped after verification.

Phase 2 verification ends here. No commit, push, merge or deploy was performed.
