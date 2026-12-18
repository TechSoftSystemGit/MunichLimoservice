# Munich Limo Service · recovery and migration

Updated 16 December 2026. Active outer checkout at ~/Documents/MunichLimoservice on seo-homepage-content. [Local development preview](http://localhost:3001/). Changes remain local. No commit, push, merge, deployment, dependency update, credential change or live submission.

## Recovery

Before website edits, a private 318 MB backup was made at ~/Documents/MLS-Recovery-3UwA6jqw (directory mode 0700). Both Git repositories including history and configuration, tracked and untracked sources, public assets, legal content, booking code, inventories, AGENTS.md, previous migration notes and .env.example are preserved. No local production environment file was visible. node_modules, .next and *.tsbuildinfo were excluded. Checksum dry run returned no differences. Both git fsck --full commands exited 0 with dangling trees reported. Restore into a separate empty directory and compare before replacing anything. No restore over the working tree was attempted.

Both repositories have the same origin URL and same single reachable commit 33b2d43. Outer main tracks origin/main, the active development branch has no upstream, and nested MunichLimoservice/ is clean on main tracking origin/main. The nested baseline has no unique tracked implementation or missing service page. Its Git configuration and metadata are independent. It remains untouched. TypeScript initially compiled nested sources against outer aliases and failed. Excluding MunichLimoservice from the outer tsconfig fixed the conflict.

Initial state was 117 modified, one deletion and 86 untracked entries. Of 118 tracked differences, 102 disappear ignoring CR at EOL. The remaining 16 accounted for 788 additions and 82 removals including generated route types. Initial index had 285 regular 100644 files. The 284 present tracked files were mode 0700 on disk. Outer core.filemode is false, nested true. No project .gitattributes or effective core.autocrlf setting was found. 107 tracked files were CRLF against LF, nine LF and globals.css mixed. No mode or line-ending normalization performed.

After separate approval, preserve substantive changes first, specify LF for source text and binary exclusions in a project .gitattributes, review a separate normalization diff against the backup, verify permissions separately and rerun QA. Avoid global settings and bulk staging while the duplicate checkout is inside the root.

## Service recovery decision

The earlier statement that Privater Fahrer München was implemented was incorrect. Neither checkout, searched dangling trees, accessible backup search nor the migration export supplied the previous Next.js implementation. Missing route app/privater-fahrer-munchen/page.tsx and associated content and styles remain unrecovered. The original German website is available. See [source inventory](docs/migration/reports/private-source.md) and [design and approval brief](docs/migration/reports/private-proposal.md).

Keep /privater-fahrer-munchen/ as a planned canonical. The existing HTTP 301 to /limousine-mieten-munchen/ remains active pending separate approval and testing. It is a permanent HTTP response despite its interim purpose. The six completed services appear in the registry. The private route is absent from menus and the sitemap. Four references use the rental page directly and the rental page uses its enquiry anchor. No private page implementation has begun.

## Verification and corrections

- Next.js 16.4.2 production build completed with exit 0, 49/49 static outputs including framework and metadata routes. The chained npm run typecheck also exited 0. This is the recovery build. Follow-up work only produced review documents.
- [Runtime URL inventory](docs/migration/reports/phase1-urls.csv) records all 172 exported URLs, comprising 162 redirected and ten retained, plus 12 legacy Berlin redirect sources. All 174 slashed rules returned their exact 301 and the destination returned 200. No loop or intermediate redirect for those requests. The other ten returned 200. All 183 non-root slashless variants first returned 308 to the slash form. Old slashless paths therefore add one hop. 183 HTML destinations declared German and one was sitemap XML. No translation parity claim. Eight homepage aliases map to /. The FAQ and services fragments are separate. A legacy corporate page at /leisure-chauffeur-service-german/ now targets the business service based on its source title. Raw exports remain historical.
- 347 unique rendered internal paths or fragments checked without a failed destination. HTTP results do not establish search-intent equivalence. Review city-specific routes consolidated into limousine rental, Berlin source aliases, former English variants and the temporary private-driver mapping before launch.
- Production Chrome check at 1280 and 375 opened the service menus with the keyboard. Both included airport, event, all six services and blog. Header booking and mobile booking lead to /book-online/. Footer includes six services, blog, booking, AGB, Impressum and Datenschutz. Fleet detail links now point directly to hourly chauffeur. Fleet overview and five detail titles and descriptions use Munich branding. Shared metadata propagates social descriptions. The detail disclaimer uses Munich Limo Service.
- /faqs/ reached /#faq with the section in view. Enter expanded the first native disclosure. The FAQ section now has an accessible heading and scroll margin. Homepage vehicle query prefilled First Class. ArrowRight selected First Class. A synthetic local enquiry reached the prepared summary with external and non-GET browser requests blocked. No submission was delivered.
- Homepage horizontal overflow check passed at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. At 390px axe reported one serious/critical-filter result, label-content-name-mismatch on .language-trigger. Resolve and retest. Full site responsive inspection, accessibility, keyboard coverage and mobile Lighthouse remain open.
- [Branding scan](docs/migration/reports/phase1-branding.csv) is a Phase 1 text snapshot. Retained Berlin items include 12 legacy sources, stylesheet selector/comment, registry comment, the hourly hero filename chauffeur-berlin-studio.webp (neutral car cutout), older docs, QA, scripts and the nested baseline. MRD Drive remains in lockfile package naming, unused mrd-drive-logo.svg and mrd-drive-logo-light.svg filenames and historical material. Review scripts before reuse. No current BER label, inherited booking default or Berlin contact was found in the active source scan.
- Visual follow-up found the Brandenburg Gate in public/images/limousinenservice-muenchen.webp used by app/page.tsx, limousinenservice-berlin.webp and service-limousine.webp. The latter is referenced in lib/service-media.ts. Review replacements separately. Renaming alone does not resolve geographic imagery. No existing page redesign.
- Sitemap still depends on SITE_READY and NEXT_PUBLIC_SITE_URL. No production indexing was enabled or live sitemap contents verified. Check production canonicals, social cards, JSON-LD, robots, Search Console, analytics, DNS, hosting and crawler behavior before release.
- ETO consent embed on /book-online/ retains app.munichlimoservice.com. BookingForm and Resend/Twilio adapters are unchanged. Local GET /api/booking/ returned email=false and whatsapp=false. Required configuration groups are incomplete or unavailable locally. Confirm Resend key, sender, recipient, Twilio account, token, WhatsApp sender and approved template, ETO ownership, mobile, WhatsApp and operating hours. Individual secrets and production delivery remain unverified.
- Blog data and 38 WebP files matched backup. 23 unique posts, six categories, three archive pages. No missing local image references or broken rendered internal article destinations detected. External statuses below warrant manual review, especially directory links. No article or date edits.
- [Framework advisory review](docs/migration/reports/next-advisories.md) lists 15 explicitly affected ranges. Review a patched version and dependency tree with separate approval. No upgrade or warning suppression.

## Files changed since the backup

Checksum comparison excludes caches and Git internals. next.config.ts and generated next-env.d.ts had timestamp differences only.

- app/globals.css
- app/fuhrpark/page.tsx and app/fuhrpark/[vehicle]/page.tsx
- app/business-chauffeur-munchen/page.tsx
- app/chauffeurservice-stundenweise-munchen/page.tsx
- app/event-chauffeur-munchen/page.tsx
- app/limousine-mieten-munchen/page.tsx
- app/limousinenservice-munchen-salzburg/page.tsx
- components/StickyHeader.tsx and components/ui.tsx
- lib/services.ts and lib/redirects.ts
- docs/migration/redirect-map.csv and tsconfig.json
- MIGRATION_PROGRESS.md
- Five new files in docs/migration/reports/ named phase1-branding.csv, phase1-urls.csv, next-advisories.md, private-source.md and private-proposal.md

Current git status counts are 117 modified, one previous deletion (components/BerlinMap.tsx), 91 untracked entries and zero staged. Total 209, including the nested repository as one entry.

## External blog link checks

GET requests followed up to five redirects. A 403 indicates refused access and a final 301 indicates an unresolved redirect. Neither confirms removal. Thirteen returned 200. Recheck the other five in a browser before editing.

- HTTP 301 · https://firmeneintrag.de/poi/munich-limo-service-ismaning/
- HTTP 200 · https://hvj.de/de/
- HTTP 200 · https://messe-muenchen.de/
- HTTP 200 · https://www.airportbus-muenchen.de/de
- HTTP 200 · https://www.bahn.de/
- HTTP 403 · https://www.bayerischerhof.de/
- HTTP 200 · https://www.dallmayr.com/de/
- HTTP 403 · https://www.hotfrog.de/company/96e6841d087355eea07b3506ac33ed91
- HTTP 200 · https://www.muenchen.de/
- HTTP 200 · https://www.muenchen.de/veranstaltungen/oktoberfest/festzelte
- HTTP 200 · https://www.muenchen.de/veranstaltungen/oktoberfest/oide-wiesn-das-historische-oktoberfest
- HTTP 200 · https://www.munich-airport.de/
- HTTP 200 · https://www.mvv-muenchen.de/
- HTTP 403 · https://www.oktoberfest-booking.com/de
- HTTP 200 · https://www.p1-club.de/
- HTTP 403 · https://www.roccofortehotels.com/hotels-and-resorts/the-charles-hotel/
- HTTP 200 · https://www.s-bahn-muenchen.de/de/fahren/flughafen
- HTTP 200 · https://www.tegernsee.com/


## Booking, Google reviews and conversion optimisation (17 December 2026)

Production audit (read-only, no credentials or bookings used): the live site embeds ETO at `https://app.munichlimoservice.com/booking?site_key=b10456207da2cb6b8e871581f8dd27b2` (widget variant also returns 200). The live German contact form is Fluent Forms ID 5 via `/wp-admin/admin-ajax.php` with first name, email, phone, message, honeypot and nonce. The live homepage loads a Trustindex Google widget showing reviews from the Munich Limo Service Google Business Profile (place ID `ChIJBePyaD1znkcR4upqlRtUG0Y`, 5.0 from 12 reviews as of 4 November 2026). Live Google Maps coordinates and place match Carl-Zeiss-Ring 15a, 85737 Ismaning. No GA4 or GTM ID was found in the production HTML. The live site has no WhatsApp link; the local WhatsApp number remains marked unconfirmed in `lib/business.ts`.

Changes made locally, without deployment or commit:

- `components/BookingEmbed.tsx` now displays the genuine ETO iframe directly instead of behind a click gate. It reserves a fixed height, shows a loading state, and provides a direct ETO link plus `/kontakt/#anfrage` fallback if loading fails. No service-specific parameters were added because ETO support for them was not verified.
- `components/BookingQuick.tsx` places the shared embed after the hero or first introductory section on `/`, `/limousinenservice-flughafen-munchen/`, `/business-chauffeur-munchen/`, `/chauffeurservice-stundenweise-munchen/`, `/limousine-mieten-munchen/`, `/limousinenservice-munchen-salzburg/`, `/event-chauffeur-munchen/` and (in source only) `/privater-fahrer-munchen/`. Each page passes its own heading, lead and tone. `/book-online/` keeps the full booking experience. The private route still returns HTTP 301 to `/limousine-mieten-munchen/` pending cutover approval.
- `components/GoogleReviews.tsx` and `lib/reviews.ts` show the real Trustindex/Google reviews already published on the production site, with reviewer names, dates, Google attribution, profile link and write-review link. Rating data is a dated snapshot from the verified profile. No AggregateRating or LocalBusiness review schema was added.
- `components/ui.tsx` footer now shows the confirmed business name, address, Google Maps directions link, Google profile and write-review links, and a WhatsApp action. Phone number unchanged.
- `lib/analytics.ts` and `components/ConversionTracking.tsx` add guarded, consent-aware hooks for `phone_click`, `whatsapp_click`, `email_click` and `generate_lead`. `BookingForm` records `generate_lead` only after server acceptance. `booking_start` and `booking_complete` are not emitted because ETO does not expose a verified completion event or tracking ID. No analytics tag is active until a real ID and consent decision exist.
- `components/BookingForm.tsx` form logic, validation and delivery adapters were preserved. Local `/api/booking/` returns `{"email":false,"whatsapp":false}` because no environment credentials exist. Manual WhatsApp preparation remains the fallback; success text only appears after server acceptance.
- `app/globals.css` adds scoped styling for the shared booking section, review cards, footer actions and a narrow-screen header fix.
- `app/book-online/page.tsx` copy now states that the ETO system loads directly on the page.

Outstanding before launch: client confirmation of the booking recipient inbox (`BOOKING_EMAIL_TO`), verified Resend sender (`RESEND_API_KEY`, `BOOKING_EMAIL_FROM`), Twilio WhatsApp sender/template credentials if automatic WhatsApp is wanted, ETO embed permission/ownership and service presets, final consent approach for the external embed and analytics, real GA4/GTM ID if tracking is desired, and separate redirect cutover approval for `/privater-fahrer-munchen/`.

The ETO iframe mounts only when its section approaches the viewport (IntersectionObserver) so it does not delay initial mobile load; the reserved height keeps CLS at 0. The direct ETO link and `/kontakt/#anfrage` fallback link stay visible if the embed does not load. Typecheck and production build passed after these edits. Final Lighthouse on the local production preview: mobile performance 96, accessibility 100, best practices 100, LCP 2.6 s, CLS 0, TBT 110 ms; desktop performance 99, accessibility 100, best practices 100, LCP 0.9 s, CLS 0. SEO is 66 locally because `SITE_READY=false` keeps noindex active. Local preview runs at http://localhost:3001/.

## Final pre-launch audit (18 December 2026)

Full report: [docs/migration/reports/prelaunch-audit/README.md](docs/migration/reports/prelaunch-audit/README.md). Decision: **NO-GO** for launch with indexing enabled.

Verified locally on the final `SITE_READY=false` build (http://127.0.0.1:3001/): 45 routes return 200 with unique titles/descriptions and one H1 each; 174/174 redirects return 301 with final 200; 49 internal link targets have no broken links or missing fragments; no orphan indexable pages; 404 returns 404. Final `npm run typecheck` and `npm run build` exit 0. `npm run qa` still fails because `scripts/qa.mjs` lists retired Berlin routes. `git diff --check` reports pre-existing CRLF-as-trailing-whitespace across modified files; no line-ending normalization was performed.

Fixes made in the audit (all uncommitted): added `/book-online/` to the sitemap; added OG/Twitter images to book-online, blog archive/pagination and AGB and shared SEO helper; linked Organization/WebSite/WebPage/Breadcrumb `@id` entities in JSON-LD; replaced the two active Brandenburg Gate images with Munich Marienplatz and Frauenkirche scenes and updated alt text; updated booking WhatsApp template heading in `docs/BOOKING-DELIVERY.md`; trimmed home and fleet meta descriptions; changed blog author to Munich Limo Service (Organization); fixed contrast issues (Salzburg forest eyebrow, book-online step numbers, blog brass/meta colors) and `/fuhrpark/` heading order; fixed 320–430px overflow on `/datenschutz/` and `/agb/` with heading hyphenation/wrapping.

Controlled production build (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`, local port 3002) verified 0 issues: 42 indexable routes with correct self-canonicals and `index, follow`; 3 legal pages `noindex, follow`; sitemap 42 URLs (23 lastmod) including `/book-online/`, excluding legal/private; robots.txt Sitemap reference; `/privater-fahrer-munchen/` 301 preserved; OG/Twitter images 200; Home Organization/LocalBusiness + WebSite + WebPage + 8-question FAQPage; 6 service provider refs; 23 BlogPosting + BreadcrumbList; no AggregateRating. Then restored default `SITE_READY=false` build and preview on port 3001.

Accessibility/responsive: axe host-page violations reduced to 0 across repeated desktop/mobile scans after fixes; ETO iframe still has 7 third-party violations (`eto-iframe-axe.json`); 12 routes × 9 widths overflow 0. Lighthouse local: mobile home Perf 73 / A11y 100 / BP 100 / SEO 66, LCP 2.48s, CLS 0, TBT 1220ms; desktop home 100/100/100/66, LCP 0.57s, TBT 0; mobile book-online 100/100/100/63, LCP 1.52s, TBT 60ms; desktop airport 100/100/100/69, LCP 0.53s, TBT 0. SEO lower only because preview is noindex; INP field data unverified.

Blockers for GO: real email/WhatsApp booking delivery unverified (`/api/booking/` returns `{"email":false,"whatsapp":false}`; no Resend/Twilio env); WhatsApp number and opening hours unconfirmed in `lib/business.ts` while 24/7 copy is live; legal pages and privacy/consent approach need owner/lawyer review; Next.js 16.4.2 advisories unresolved (patch target ≥16.5.2; npm audit also flags semver; separate approval needed); no CSP/HSTS; no GA4/GTM IDs or Search Console verification; live hosting/indexing checks not possible locally. Backups remain at ~/Documents/MLS-PreLaunchAudit-bHiU7y and ~/Documents/MLS-Recovery-3UwA6jqw. No commit, push, merge, deployment or production indexing performed.
- Business information updated per Google Business Profile:
  - Phone: +49 89 37049601 (formatted from +49 893 7049601)
  - Removed unconfirmed mobile/WhatsApp numbers (set to empty)
  - Added opening hours: Monday–Sunday, 24 hours
  - Updated lib/business.ts
  - Updated lib/legal-documents.json phone format
  - Updated app/page.tsx contact text
  - Updated app/limousinenservice-flughafen-munchen/copy.ts
  - Updated app/business-chauffeur-munchen/copy.ts
  - Footer and Schema in ui.tsx use business.ts values
  - Typecheck and build pass
  - QA script runs (pre-existing axe issue on /limousinenservice-flughafen-munchen/)
  - SITE_READY=false preview at http://127.0.0.1:3001 active
