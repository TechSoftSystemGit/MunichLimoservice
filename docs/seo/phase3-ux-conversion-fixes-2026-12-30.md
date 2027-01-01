# Phase 3 — UX, Design and Conversion Fixes (Audit 29 Dec 2026)

Date: 30 December 2026
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
State: changes are uncommitted. Nothing was committed, pushed, merged or deployed.

This report closes Phase 3 issues #13–#17. It assumes the Phase 1 and Phase 2 work in the same worktree and does not change approved service-page URLs, metadata, blog content, redirects, legal documents, prices, DNS or the ETO provider configuration.

No analytics data exists for this period. This report makes no claim about higher conversion or booking numbers. It reports layout, interaction and QA measurements only.

---

## 1. Issue status summary

| # | Issue | Status |
|---|-------|--------|
| #13 | Homepage structure and length | RESOLVED |
| #14 | Booking CTA hierarchy | RESOLVED |
| #15 | Enquiry form usability | RESOLVED |
| #16 | Airport transfer hero link | RESOLVED |
| #17 | Accessibility and mobile experience | RESOLVED (automated checks; see limitations) |

Public pricing (#09) and legal review remain open from Phase 2. Nothing in Phase 3 changes them.

---

## 2. Baseline and safety

- Branch and working tree verified before any edit: `seo-phase1-audit-fixes`, 30 modified tracked files (Phase 1 + Phase 2), untracked `docs/seo/`. All existing uncommitted work was preserved.
- Phase 1 and Phase 2 reports reviewed (`docs/seo/phase1-audit-2026-12-29.md`, `docs/seo/phase2-content-fixes-2026-12-29.md`).
- Recoverable snapshot of the Phase 2 end state was created before editing:
  - `docs/seo/backup/phase3-before/phase2-complete.patch` (full diff of the 30 Phase 1+2 files)
  - `docs/seo/backup/phase3-before/source-snapshot.tar.gz` (copies of the files changed in Phase 3)
- Local staging build (`SITE_READY=false`), server on `127.0.0.1:3001` and Chromium (installed Chrome via Playwright) used for baseline measurement and screenshots.
- Baseline check showed that all five issues were still present after Phase 2:
  - #13: 17 visible homepage blocks, 12,377 px page height at 1440 px and 19,134 px at 390 px.
  - #14: hero primary button "Fahrt anfragen" pointed to the manual form anchor `#anfrage`; header button said "Online buchen"; bottom CTA pointed to `/kontakt/#anfrage`; manual form was labelled "Jetzt Limousinenservice buchen / Fahrt anfragen".
  - #15: 13 form fields plus consent were visible at once on desktop and mobile.
  - #16: the Flughafentransfer tile in the homepage quick-access strip linked to `/kontakt/#anfrage` instead of the airport page.
  - #17: mobile header, mobile select clipping and general accessibility were checked; see section 7.

---

## 3. #13 — Homepage structure and length

### Original problem
The audit found an excessively long homepage with repeated booking, service, fleet, review, FAQ and enquiry blocks. Phase 2 reduced the rendered word count by 36 %, but the number of full-height sections and the page length were still high.

### Reproduced
Yes. Baseline at 1440 px: 12,377 px page height, 17 main blocks. Baseline word count in `<main>`: 1,582.

### Changes implemented
- Reordered the homepage to follow the recommended journey: hero → quick service access → primary ETO booking → Google reviews → fleet → core services → company/service information → FAQ → special-request enquiry → final CTA.
- Consolidated genuine duplicates without removing approved information or internal links:
  - **`hero-introduction` removed.** Its unique local content (Schwabing, Bogenhausen, Ismaning, Messe, Allianz Arena link, airport proximity) is merged into the existing image-led `intro` section. The three highlight items are covered by the trust benefits below.
  - **`service-features` (3 teaser cards) removed.** The same services are already presented in the detailed `service-editorial` panels, the quick-access strip and the service directory.
  - **`local-section` removed.** Its six-link `service-directory` is kept, inside the core services section. The generic heading and paragraph were duplicate service copy.
  - **`values` merged into `quality-section`.** The section now uses the "Warum Munich Limo Service?" heading and keeps the waiting-time/10+ years/planning/safety panels plus the four benefit points (Mercedes fleet, experienced chauffeurs, fixed price after confirmation, 24/7 availability) as a compact row.
  - **`process` (3 steps) removed.** The same steps are already described in the ETO booking area, the enquiry form and the FAQs.
  - The FAQ section (8 questions, matching schema) is unchanged.
- CSS: soft background for the merged intro section, spacing for the service directory and the compact trust-benefit row (4 columns desktop, 2 tablet, 1 mobile). Responsive rules for the new elements. No colours, fonts, photos or branding were changed.
- No prices, discounts or promotional claims were added.

### Affected components and URLs
- `app/page.tsx` (homepage `/`)
- `app/globals.css` (homepage-only additions; hero/booking styles unchanged)

### Homepage section order before and after

| Before (17 blocks) | After (12 blocks) |
|--------------------|-------------------|
| 1. Hero | 1. Hero |
| 2. Quick-book strip | 2. Quick-book strip (links fixed, see #16) |
| 3. Hero introduction (copy + highlights) | 3. ETO online booking (primary booking) |
| 4. ETO online booking | 4. Google reviews |
| 5. Google reviews | 5. Fleet |
| 6. Intro "Ihr Chauffeurservice in München" | 6. Core services (editorial panels + all-services directory) |
| 7. Service feature cards | 7. Company intro (merged copy, image, /ueber-uns/) |
| 8. City-to-city routes | 8. City-to-city routes |
| 9. Fleet | 9. "Warum Munich Limo Service?" (quality + values merged) |
| 10. Values | 10. FAQ (8 questions) |
| 11. Quality section | 11. Special-request enquiry (manual form + contacts) |
| 12. Service editorial panels | 12. Final CTA |
| 13. Booking process steps | |
| 14. Service directory | |
| 15. FAQ | |
| 16. Manual enquiry form | |
| 17. Final CTA | |

### Measurements before and after

| Metric | Before | After | Change |
|--------|--------|-------|--------|
| Homepage height at 1920 px | 12,466 px | 10,304 px | −17.3 % |
| Homepage height at 1440 px | 12,377 px | 10,279 px | −17.0 % |
| Homepage height at 1024 px | 12,407 px | 10,383 px | −16.3 % |
| Homepage height at 768 px | 13,257 px | 11,249 px | −15.1 % |
| Homepage height at 430 px | 18,444 px | 15,432 px | −16.3 % |
| Homepage height at 390 px | 19,134 px | 15,971 px | −16.5 % |
| Homepage height at 320 px | 20,899 px | 17,328 px | −17.1 % |
| Rendered words in `<main>` | 1,582 | 1,342 | −240 (−15.2 %) |
| vs. original pre-Phase 2 homepage | 2,475 | 1,342 | −45.8 % |
| Main blocks | 17 | 12 | −5 sections |

### Screenshots
- Before: `docs/qa/phase3-before/home-1440.png`, `home-768.png`, `home-390.png`
- After: `docs/qa/phase3-after/home-1440.png`, `home-768.png`, `home-390.png`, `home-320.png`
- After per section (1440 px): `docs/qa/phase3-after/section-01-hero-1440.png` … `section-12-cta-1440.png`

### Functional testing outcomes
- All homepage internal links and fragments verified by `npm run qa`: 43 internal link paths / 291 fragments pass, including `/ueber-uns/`, all six service pages, `/agb/`, `/kontakt/#anfrage`, `#anfrage`, `#leistungen`.
- FAQ count and FAQ schema match (QA). Heading order: one H1, then H2 sections with H3 subsections.
- No horizontal overflow at any tested width.

### Remaining limitations
- The homepage is still a content-rich page (10,279 px at 1440 px). Further shortening would require removing approved editorial content; that needs owner approval.

---

## 4. #14 — Booking CTA hierarchy

### Original problem
Several equally prominent actions competed: ETO online booking, manual form, WhatsApp, telephone, e-mail and contact page. The main hero button led to the manual enquiry form, not to the online booking journey.

### Reproduced
Yes. Baseline links: hero "Fahrt anfragen" → `#anfrage`; header "Online buchen" → `/book-online/`; bottom CTA "Fahrt anfragen" → `/kontakt/#anfrage`. The manual form was presented as the main booking option.

### Changes implemented
Clear three-level hierarchy:

1. **Primary action (standard journeys):** `Preis berechnen & buchen` → `/book-online/` (the page with the ETO booking system).
   Used in the header, mobile menu, hero, `<CTA/>` component and footer link.
2. **Secondary action:** WhatsApp for personal help. Used in hero, CTA, contact list and footer. Telephone and e-mail remain available on every page (header contact, footer, booking section, form fallback states).
3. **Special requests:** manual enquiry form, clearly labelled `Individuelles Angebot anfragen` with copy explaining that it is for special requests, complex routes with several stops or individually planned journeys. The hero has a small text link "Sonderwunsch? Individuelles Angebot anfragen" (not a second primary button); the CTA component has a tertiary text link "Individuelles Angebot anfragen"; the homepage form section is headed "Individuelles Angebot anfragen" and links to the online booking for standard trips.

Form wording: the shared form is now titled "Anfrage vorbereiten." with the eyebrow "INDIVIDUELLES ANGEBOT" and the note "Unverbindliches Angebot".

ETO integration was not replaced or reconfigured. The existing ETO iframe, consent gate and provider URL are unchanged. A clearly labelled fallback was added to `BookingEmbed` (see below).

### Booking CTA hierarchy before and after

| Position | Before | After |
|----------|--------|-------|
| Header | "Online buchen" → `/book-online/` | "Preis berechnen & buchen" → `/book-online/` |
| Mobile menu | "Online buchen" → `/book-online/` | "Preis berechnen & buchen" → `/book-online/` |
| Hero primary | "Fahrt anfragen" → `#anfrage` (manual form) | "Preis berechnen & buchen" → `/book-online/` (ETO) |
| Hero secondary | "WhatsApp" | "WhatsApp" (unchanged) |
| Hero special | none | Text link "Sonderwunsch? Individuelles Angebot anfragen" → `#anfrage` |
| Online booking section | ETO widget | ETO widget (unchanged); help text now says "Individuelles Angebot anfragen" |
| Final CTA primary | "Fahrt anfragen" → `/kontakt/#anfrage` | "Preis berechnen & buchen" → `/book-online/` |
| Final CTA secondary | "Per WhatsApp anfragen" | "Per WhatsApp anfragen" (unchanged) |
| Final CTA special | none | Tertiary link "Individuelles Angebot anfragen" → `/kontakt/#anfrage` |
| Manual form | "Jetzt Limousinenservice buchen" / "Fahrt anfragen." | "Individuelles Angebot anfragen" / "Anfrage vorbereiten." + special-request explanation |

### External booking provider (ETO) check — 30 December 2026
- `https://app.munichlimoservice.com/booking?site_key=…` returned HTTP 200 in about 1.5 s.
- `https://app.munichlimoservice.com/assets/plugins/iframe-resizer/iframeResizer.min.js` returned HTTP 200.
- No DNS problem was found. No provider configuration was changed.
- On the homepage the ETO iframe loads and resizes (QA: `iframeLoaded: true`, `resized: true`, 309 px in staging, 406 px in production-index).
- On `/book-online/` the consent gate still blocks third-party requests until the visitor clicks "Buchungssystem laden" (QA: 0 third-party requests before consent).
- **New fallback:** if the ETO booking system does not complete its resize handshake within 12 seconds, `BookingEmbed` shows a labelled panel "Buchungssystem gerade nicht erreichbar" with:
  - "Direkt bei ETO öffnen" (same provider URL, new window),
  - "Individuelles Angebot anfragen" → `/kontakt/#anfrage`,
  - the telephone number.
  The fallback hides automatically when the handshake succeeds. Tested by blocking all `app.munichlimoservice.com` requests: fallback appeared after 12 s with the three actions. Normal (unblocked) load: fallback stayed hidden.
- **Limitation:** the ETO iframe interface itself is in English ("BOOKING ITINERARY", "Enter a pickup location", "Book Now"). This is supplied by the external provider and was not changed without approval.

### Affected components and URLs
- `components/Hero.tsx`, `components/StickyHeader.tsx`, `components/ui.tsx` (`CTA`, footer), `components/BookingQuick.tsx`, `components/BookingForm.tsx`, `components/BookingEmbed.tsx`, `app/page.tsx`
- Shared header/CTA/footer/form are used on all 43 canonical routes; behaviour was re-checked by QA on every route.

### Screenshots
- Before: `docs/qa/phase3-before/quick-book-1440.png`, `home-eto-1440.png`, `home-1440.png`
- After: `docs/qa/phase3-after/section-01-hero-1440.png`, `section-03-booking-1440.png`, `section-12-cta-1440.png`, `home-eto-1440.png`, `eto-fallback-1440.png`

### Functional testing outcomes
- All primary booking CTAs resolve to `/book-online/` (header, mobile menu, hero, final CTA, footer).
- Hero special link resolves to `#anfrage` on the homepage; CTA special link resolves to `/kontakt/#anfrage`.
- ETO homepage iframe: loads, resizes, no fallback shown. QA `/book-online/`: consent gate works, iframe loads and resizes after consent.
- Blocked-provider test: fallback visible with working links (verified `href` values).
- No real booking, e-mail or WhatsApp message was sent.

### Remaining limitations
- Service-page inline hero buttons (for example on the airport page) still say "Fahrt anfragen" and lead to the page's enquiry form. They were left unchanged to avoid rewriting approved service-page copy. Recommend an owner decision on aligning these inline labels.
- The brief's example wording included "Preis berechnen & buchen"; this was used consistently. If the owner prefers "Jetzt Fahrt buchen", it is a single shared wording change.

---

## 5. #15 — Enquiry form usability

### Original problem
The audit found about twelve form fields plus consent, creating unnecessary friction on mobile.

### Reproduced
Yes. Baseline `/kontakt/`: 14 controls visible (13 fields + consent): Fahrzeugklasse, Service, Abholort, Ziel, Datum, Uhrzeit, Personen, Gepäckstücke, Flugnummer, Name, Telefon, E-Mail, Nachricht, Datenschutz.

### Changes implemented
Progressive form structure inside the existing shared `BookingForm`:

**Step 1 — "Schritt 1 · Ihre Fahrt" (always visible):**
- Service
- Abholort
- Ziel (optional for Stundenbuchung, as before)
- Datum
- Uhrzeit
- Flugnummer (only for Flughafentransfer)
- Gewünschte Stunden (only for Stundenbuchung, required, 1–72)
- Ihr Name
- Telefon
- E-Mail

**Step 2 — "Weitere Angaben" (collapsed by default, opened with a toggle button):**
- Fahrzeugklasse
- Personen (default 1, required)
- Gepäckstücke (default 0, required)
- Ihre Nachricht (optional)

Design decisions:
- Conditional required fields (Flugnummer, Gewünschte Stunden) stay visible in Step 1 when applicable, so they are never missed.
- Step 2 is opened automatically when `?klasse=` prefills a vehicle class (and the "Gewünschte Fahrzeugklasse: …" banner stays visible).
- If a required Step 2 value is invalid while Step 2 is closed, submitting reopens Step 2 and focuses that field (tested with Personen).
- The toggle uses `aria-expanded` and `aria-controls`; the chevron rotates only on screen; keyboard Enter/Space works; focus outline is visible.
- Step fieldsets are grouped with `role="group"` and `aria-labelledby`; all labels remain associated with their fields.
- Mobile: Service select now spans the full form width at ≤560 px so the option text is not clipped; number inputs use `inputMode="numeric"`; date/time/email/tel input types are unchanged.
- Existing loading state ("Wird gesendet …", disabled fieldset/buttons, `aria-busy`) and success/error/unknown summaries (`role="status"` / `role="alert"`, focus moved to the summary) are preserved. Error text and WhatsApp fallback are unchanged.
- All existing field `name`s, the POST payload shape, honeypot, consent checkbox, validation rules, API route, e-mail and WhatsApp delivery logic are unchanged.
- Form field order was not changed in the payload; only visual grouping/order in HTML changed.

### Form fields before and after

| Before (all visible) | After — Step 1 default (Flughafentransfer) | After — Step 2 (when opened) |
|----------------------|--------------------------------------------|------------------------------|
| Fahrzeugklasse | Service | Fahrzeugklasse |
| Service | Abholort | Personen (default 1) |
| Abholort | Ziel | Gepäckstücke (default 0) |
| Ziel | Datum | Ihre Nachricht (optional) |
| Datum | Uhrzeit | |
| Uhrzeit | Flugnummer | |
| Personen | Ihr Name | |
| Gepäckstücke | Telefon | |
| Flugnummer | E-Mail | |
| Ihr Name | Datenschutz (consent) | |
| Telefon | | |
| E-Mail | | |
| Nachricht | | |
| Datenschutz (consent) | | |

Visible controls on load: **14 → 10** (9 fields + consent). For Stundenbuchung: Gewünschte Stunden replaces Flugnummer. All 13 fields are still submitted.

### Affected components and URLs
- `components/BookingForm.tsx`, `app/globals.css`
- Used on `/`, `/kontakt/`, `/limousinenservice-flughafen-munchen/`, `/business-chauffeur-munchen/`, `/chauffeurservice-stundenweise-munchen/`, `/limousine-mieten-munchen/`, `/limousinenservice-munchen-salzburg/`, `/event-chauffeur-munchen/`, `/privater-fahrer-munchen/`.

### Screenshots
- Before: `docs/qa/phase3-before/home-form-1440.png`, `home-form-390.png`, `kontakt-form-1440.png`
- After: `docs/qa/phase3-after/home-form-1440.png`, `home-form-expanded-1440.png`, `home-form-390.png`, `home-form-expanded-390.png`, `home-form-320.png`, `kontakt-form-1440.png`, `kontakt-form-expanded-1440.png`, `airport-form-1440.png`, `airport-form-390.png`

### Functional testing outcomes
- Step 2 hidden on load; toggle opens it (`aria-expanded` false → true); all four extra fields become visible.
- Stundenbuchung: "Gewünschte Stunden" visible, Ziel not required, Flugnummer absent.
- Flughafentransfer: "Flugnummer" visible, "Gewünschte Stunden" absent.
- Empty submit: blocked by native validation, focus lands on Abholort, no POST request.
- Invalid hidden extra field (Personen cleared, Step 2 closed): Step 2 reopens, focus lands on Personen, no POST request.
- `?klasse=First%20Class`: select value is "First Class", banner shows "Gewünschte Fahrzeugklasse: First Class", Step 2 opens automatically.
- QA form checks pass (staging and production-index): conditional fields, prepared/error state, WhatsApp link contains the entered route, booking POST is intercepted (no real enquiry), `?klasse=` prefill.
- Keyboard: toggle reachable, Enter opens it, visible outline; field tab order follows Step 1 → Step 2 toggle → Step 2 fields → consent → submit.

### Remaining limitations
- Step 2 fields remain in the DOM while closed and are submitted with their defaults (1 person, 0 luggage, no vehicle preference) unless the visitor opens Step 2. This matches the previous defaults.
- The form remains a request form, not an instant confirmation; the success message continues to state that a trip is booked only after personal confirmation.

---

## 6. #16 — Airport transfer hero link

### Original problem
The homepage Flughafentransfer quick-access tile opened the contact form instead of the airport transfer landing page.

### Reproduced
Yes. Baseline `.quick-book` first link: "Flughafentransfer" → `/kontakt/#anfrage`.

### Changes implemented
- Changed the tile target to `/limousinenservice-flughafen-munchen/`.
- Verified the other two quick-access tiles:
  - "Stundenweise" → `/chauffeurservice-stundenweise-munchen/` (correct, unchanged)
  - "Businessfahrt" → `/business-chauffeur-munchen/` (correct, unchanged)
- Verified the service directory (moved into the services section) lists all six approved service URLs; all are correct.
- The separate enquiry path remains available via the hero text link, the CTA, the header contact link and the booking section.

### Affected components and URLs
- `app/page.tsx` (`/`)
- Target: `/limousinenservice-flughafen-munchen/` (unchanged URL)

### Screenshots
- Before: `docs/qa/phase3-before/quick-book-1440.png`
- After: `docs/qa/phase3-after/section-02-quick-1440.png`, `quick-book-1440.png`

### Functional testing outcomes
- Link inspection after change: Flughafentransfer → `/limousinenservice-flughafen-munchen/`.
- QA link/fragment crawl passes for all internal links (43 paths / 291 fragments).
- Service-page URLs, metadata and content were not changed.

### Remaining limitations
None.

---

## 7. #17 — Accessibility and mobile experience

### Original problem
The brief asks for an accessibility and mobile result for #17 but does not include separate audit detail text. The criteria in section 9 of the brief and the delivered Phase 3 changes were audited: no horizontal scrolling, no text clipping, usable navigation, keyboard operation, accessible form states and validation.

### Reproduced / findings addressed
- The longer primary CTA label caused header overflow at narrow breakpoints that were tested manually: exactly 701 px and 1151–1176 px. Fixed with responsive header rules (compact nav gaps at 1051–1240 px; hidden button arrow at 701–780 px where the booking button is still visible). Re-tested at 701, 720, 740, 760, 768, 780, 781, 800, 850, 900, 960, 1000, 1024, 1050, 1051, 1080, 1100, 1120, 1150, 1151, 1180, 1200, 1220, 1240, 1241, 1280, 1440, 1920 px, unscrolled and scrolled: no header overflow, page scrollWidth equals viewport width at all widths.
- On mobile, the Service select was half-width and clipped "Flughafentransfer". Fixed: Service spans the full form width at ≤560 px (checked at 390 and 320 px).
- Step 2 toggle follows button semantics (`aria-expanded`, `aria-controls`, keyboard operation, visible focus).
- Invalid hidden extra field reopens and focuses correctly (see #15).

### Testing results

**Viewports tested in a real browser (Chrome):** 1920, 1440, 1024, 768, 430, 390, 320 px (QA additionally checks 1280 and 375 px).

| Width | Horizontal overflow | Page height after | Notes |
|-------|---------------------|-------------------|-------|
| 1920 px | none | 10,304 px | header, hero, sections balanced |
| 1440 px | none | 10,279 px | desktop layout checked with screenshots |
| 1024 px | none | 10,383 px | menu layout, header fits |
| 768 px | none | 11,249 px | tablet, header CTA fits, forms 2 columns |
| 430 px | none | 15,432 px | mobile menu used, header CTA hidden in menu |
| 390 px | none | 15,971 px | form checked collapsed/expanded, Service select full width |
| 320 px | none | 17,328 px | no clipping, form single column |

- Mobile menu: opens, contains 12 links, closes on Escape, focus returns to the button (QA).
- Fleet tabs: keyboard arrow/Home/End support unchanged; QA fleet interaction check passes.
- FAQ accordions: first item starts closed, opens and closes on click (QA); all 8 visible FAQs match schema.
- Language selector: 7 options, Escape closes, focus returns (QA); GTranslate untouched.
- ETO fallback: see #14.
- No horizontal scrolling on `/`, `/kontakt/`, `/limousinenservice-flughafen-munchen/`, `/book-online/` at 390 and 320 px in manual checks.

**Accessibility (automated):**
- Full QA axe run on all 43 canonical pages: 0 violations (host page; third-party `#eto-booking-frame` excluded, same scope as Phase 2).
- Additional axe run in this phase on `/` and `/kontakt/`: 0 violations.
- Skip link present and focusable ("Zum Inhalt springen" → `#main`).
- Keyboard focus order on the homepage: skip link → logo → navigation → Leistungen → Flotte → Blog → Über uns → Kontakt → DE → "Preis berechnen & buchen" (header) → "Preis berechnen & buchen" (hero) → WhatsApp → "Sonderwunsch? Individuelles Angebot anfragen" → fleet control.
- Form: labels linked to inputs, required fields marked `required`, native validation focuses the first invalid field, error/success summaries use `role="alert"` / `role="status"` and receive focus, `aria-busy` during send.
- `prefers-reduced-motion` respected for the new toggle animation.

### Remaining limitations
- The ETO iframe content is third-party and excluded from host-page axe scans; its internal English labels and accessibility were not audited or changed.
- Testing used Chromium and automated axe-core plus manual screenshot review. No manual screen-reader session or Safari/Firefox run was performed.

---

## 8. Build and QA results

| Check | Result |
|-------|--------|
| `npm run typecheck` | PASS (exit 0) |
| `npm run build` — webpack, staging `SITE_READY=false` | PASS (exit 0) |
| `npm run build` — production-index `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` | PASS (exit 0) |
| `npm run qa` — staging preview | PASS: 43 canonical pages (preview-noindex-gated), 21 blog posts, 176 redirects (301 + final 200), 43 internal links / 291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404 |
| `npm run qa` — production-index | PASS: 43 canonical pages, 21 blog posts, 176 redirects, 40 sitemap URLs with 21 lastmod entries, robots references sitemap, 0 axe violations |
| `git diff --check` | PASS (exit 0, no output) |
| 43 canonical routes | Confirmed by QA |
| 21 blog articles | Confirmed by QA |
| 176 permanent redirects | Confirmed (all 301 + final 200) |
| 40 indexable production sitemap URLs | Confirmed by QA (sitemap `urlCount: 40`) |
| Staging noindex | Confirmed by staging QA mode `preview-noindex-gated` (sitemap gated, robots without sitemap reference) |
| Production indexing mode | Confirmed by production QA: sitemap reference present, 40 URLs |
| ETO provider reachable | HTTP 200 for booking page and resizer; iframe loaded and resized in QA |
| No real enquiry sent | QA intercepts `POST /api/booking/` and returns 503 (`bookingPostAttempted: true` is expected); local delivery credentials are not configured |

Notes:
- QA-generated files in `docs/qa/*` were restored after the runs; only the new `docs/qa/phase3-before/` and `docs/qa/phase3-after/` folders remain.
- `AGENTS.md` and `next-env.d.ts` were restored after Next.js builds.
- Staging and production servers were stopped after verification.

---

## 9. Modified files (Phase 3)

Code:
- `app/page.tsx` — homepage section order, consolidation, quick-book airport link, special-request enquiry copy, CTA copy.
- `app/globals.css` — Phase 3-only additions (trust benefits row, service directory spacing, intro background, form step/toggle/extra panel, ETO fallback overlay, hero-special/CTA-special links, responsive header and Service select fixes).
- `components/Hero.tsx` — primary CTA to `/book-online/`, special-request text link.
- `components/BookingQuick.tsx` — help text "Individuelles Angebot anfragen".
- `components/BookingForm.tsx` — progressive Step 1 / Step 2 structure, toggle, conditional logic preserved, wording, focus/validation handling.
- `components/BookingEmbed.tsx` — 12-second fallback panel when ETO does not complete the resize handshake.
- `components/ui.tsx` — CTA hierarchy (primary ETO, secondary WhatsApp, tertiary enquiry link), footer link label.
- `components/StickyHeader.tsx` — header and mobile-menu primary CTA label.

Documentation and evidence (new, untracked):
- `docs/seo/phase3-ux-conversion-fixes-2026-12-30.md` — this report.
- `docs/seo/backup/phase3-before/phase2-complete.patch`, `docs/seo/backup/phase3-before/source-snapshot.tar.gz` — recoverable snapshots.
- `docs/qa/phase3-before/` — homepage and form screenshots before changes.
- `docs/qa/phase3-after/` — homepage, section, form and ETO fallback screenshots after changes.

All Phase 1 and Phase 2 modified files remain uncommitted in the same worktree; they were not reverted or reformatted.

---

## 10. Local preview

To view the staging preview (noindex) locally:

```bash
SITE_READY=false npm run build
SITE_READY=false npm start -- --port 3001
```

Preview URL: `http://127.0.0.1:3001/`

The preview server was stopped after verification. Do not use `next dev` through `127.0.0.1` for hydration-sensitive checks; use the build + start sequence above (same note as Phase 2).

---

## 11. Git branch and working tree status

- Branch: `seo-phase1-audit-fixes`
- Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
- Modified tracked files: 34 (the 30 files from Phase 1/2 plus `app/globals.css`, `components/BookingEmbed.tsx`, `components/StickyHeader.tsx`, and the Phase 3 edits to files already modified in earlier phases).
- Untracked: `docs/seo/` (Phase 1/2/3 reports and backup), `docs/qa/phase3-before/`, `docs/qa/phase3-after/`.
- `git diff --check`: clean.
- No commit, push, merge or deploy was performed.

---

## 12. Outstanding items requiring owner approval

1. **Public pricing (#09, from Phase 2):** still awaiting approved prices, VAT treatment, waiting/surcharge rules, validity and written approval. No prices were added.
2. **Legal review (from Phase 2):** review marketing-to-AGB wording alignment.
3. **ETO iframe language:** the external ETO booking form appears in English. Changing this needs a provider setting or approval; the integration was not modified.
4. **Service-page inline CTA wording:** shared header/CTA/footer/form now follow the new hierarchy. Inline hero buttons on service pages still say "Fahrt anfragen" (they lead to the enquiry form). Align them only if the owner approves editing approved service-page copy.
5. **Oktoberfest article (from Phase 2):** owner decision on refreshing the dated 2025 guide.
6. **Phase 3 snapshots:** `docs/seo/backup/phase3-before/` contains the before-state patch and source archive. Keep or remove before committing, per owner preference.

Phase 3 ends here. Stop for owner review before any commit, push, merge or deploy.
