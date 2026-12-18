# Munich Limo Service — Final Pre-Launch Audit Report

Date: 18 December 2026
Workspace: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice`
Branch: `seo-homepage-content` (no commit, push, merge, deploy, dependency update or production indexing change)
Mode verified: local production build with `SITE_READY=false` (noindex draft) at http://127.0.0.1:3001/
Controlled production-indexing check: separate local build with `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` on port 3002, then restored to default preview build.

## Decision: NO-GO

Do not launch with production indexing enabled yet. The site content, navigation, redirects, responsive layout and host-page accessibility are ready. Release is blocked by items outside the code-only scope:

1. **Real enquiry delivery is not verified.** `/api/booking/` returns `{"email":false,"whatsapp":false}`. No real email/WhatsApp credentials exist locally (`RESEND_API_KEY`, `BOOKING_EMAIL_FROM`, `BOOKING_EMAIL_TO`, `TWILIO_*`). A real end-to-end inbox/device test is mandatory.
2. **Business facts are unconfirmed.** WhatsApp `+49 1577 7779110` is used in hero, CTAs, footer, form and Twilio recipient but `whatsappConfirmed:false` and `mobileConfirmed:false`. Opening hours are `hours:''`, `hoursConfirmed:false` while copy says 24/7. Legal entity/address details need owner confirmation.
3. **Security advisories remain unresolved.** Installed Next.js `16.4.2` is affected by 15 advisories listed in `docs/migration/reports/next-advisories.md` (5 high, 10 medium; npm audit reports 7 `next` advisories and `semver` ReDoS as moderate). Patched versions: `16.4.5`/`16.5.2`+; latest `16.5.3`. Upgrade requires separate approval. No CSP or HSTS yet (HSTS partly hosting layer).
4. **Legal/privacy/consent sign-off missing.** `/impressum/`, `/datenschutz/`, `/agb/` are intentionally `noindex, follow` and excluded from the sitemap pending owner/professional review. Consent approach for the ETO iframe (loads `app.munichlimoservice.com` on scroll), Google Maps/reviews, GTranslate and any analytics is not finalized.
5. **Production indexing is prepared but not live.** In the controlled local production build, all 42 public URLs return 200 with correct self-canonicals and `index, follow`; sitemap has 42 URLs with 23 `lastmod` and robots.txt references it; legal pages stay noindex. Live DNS/HTTPS/www/host redirects, Search Console, HSTS and post-deploy indexing are unverified because nothing was deployed.
6. **Third-party booking iframe accessibility.** Host pages pass axe, but the embedded ETO iframe has 7 axe violations (critical/serious: aria-required-attr, aria-valid-attr-value, image-alt, label-title-only, label, link-name, select-name). Vendor remediation or an accessible alternative is needed for full WCAG compliance.

## Commands and checks

| Check | Result | Detail |
|---|---|---|
| `npm run typecheck` | PASS | Final run exit 0 |
| `npm run build` (`SITE_READY=false`) | PASS | Final run exit 0, all static outputs built |
| Production-config build (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`) | PASS | Build exit 0; verification found 0 issues across 45 routes |
| `npm run qa` (`QA_URL=http://127.0.0.1:3001`) | FAIL (legacy script) | `scripts/qa.mjs` still lists retired Berlin routes; follows redirects and fails `Duplicate title`. Script not modified; replaced by this audit's full route checks. |
| `git diff --check` | FAIL (pre-existing CRLF) | Exit 2; huge CRLF-as-trailing-whitespace diff across existing modified files (e.g. `package-lock.json`, `docs/qa/*`, `README.md`). Session-edited LF files report 0 whitespace issues; CRLF files (`docs/BOOKING-DELIVERY.md`, `app/fuhrpark/[vehicle]/page.tsx`) are flagged only for CRLF. Line endings intentionally not normalized. |
| `npm audit --omit=dev --json` | FINDINGS | 2 moderate packages: `next` (7 advisories, range 16.0.0–16.4.4) and `semver` (ReDoS <7.8.6); fix available; 0 critical/high in npm DB. GitHub/Next advisory review lists 15 affecting 16.4.2. |

## Master checklist (status: PASS / FIXED / PARTIAL / FAIL / BLOCKED / POST-LAUNCH / N/A)

| # | Area | Status | Evidence and notes |
|---|---|---|---|
| 1 | Backup and workspace hygiene | PASS | Fresh backup at `~/Documents/MLS-PreLaunchAudit-bHiU7y` (repo copy excluding `node_modules`, `.next`, tsbuildinfo); original `~/Documents/MLS-Recovery-3UwA6jqw` kept. Branch `seo-homepage-content`, nested `MunichLimoservice/` untouched/clean, no line endings or dependencies changed, changes remain uncommitted. |
| 2 | Crawl and URL inventory | PASS | 45 HTML routes return 200 (home, 6 services, book-online, fleet index + 5 details, about, contact, 3 legal, blog archive pages 1–3, 23 posts); 0 orphan pages among indexable routes; 404 returns 404. Evidence: `url-inventory.csv`, `audit-data.json`. |
| 3 | Redirects (174) | PASS | 174/174 unique sources return 301 to the exact expected destination with final 200; no chains/loops; `/privater-fahrer-munchen/` remains 301 → `/limousine-mieten-munchen/`. Evidence: `redirects-verified.csv`. |
| 4 | Sitemap and robots | FIXED | Added `/book-online/` to `app/sitemap.ts`. Production config: sitemap 42 URLs (includes `/book-online/`, excludes legal/private), 23 blog lastmod entries; robots.txt `Allow: /`, `Disallow: /api/`, `/admin/`, `Sitemap: https://munichlimoservice.com/sitemap.xml`. Preview (`SITE_READY=false`): empty sitemap, no sitemap ref and noindex by design. |
| 5 | Production indexing configuration | PASS (local controlled build) | Controlled build verified 42 indexable routes with correct canonical/robots, 3 legal pages `noindex, follow`; default preview restored (`noindex`, empty sitemap). Not enabled live. |
| 6 | Metadata, titles, descriptions, H1 | FIXED / PARTIAL | All 45 routes have unique titles and descriptions, `lang="de"`, exactly one H1, no duplicate titles/descriptions. Trimmed home description to 139 chars and fleet detail descriptions to ~133–142. Remaining long items are preserved migrated blog editorial: 12 post titles >60 chars (66–88) and 23 blog meta descriptions are 218–227 char excerpts; `/kontakt/` (29) and `/blog/` (26) titles slightly short. Low-priority SEO optimization; articles were not rewritten. |
| 7 | Canonical, Open Graph, Twitter | FIXED | Added shared OG/Twitter image support in `lib/seo.ts` and explicit images on `/book-online/`, blog archive, blog pagination and `/agb/`. Production config check: 0 canonical/OG/Twitter issues across 45 routes; all OG image URLs return 200. Preview intentionally omits site-URL-based canonicals/images because `NEXT_PUBLIC_SITE_URL` is unset. |
| 8 | Structured data | FIXED / PASS | All JSON-LD parses. Added shared `@id` entity graph: Organization/LocalBusiness `#organization`, WebSite `#website` (publisher org), WebPage `#webpage` (isPartOf website), BreadcrumbList `#breadcrumb`. Home: Organization/LocalBusiness + WebSite + WebPage + FAQPage (8 Q&A matching visible FAQ). Six service pages: WebPage + Service with provider reference; 6 Service provider refs verified. 23 blog posts: BlogPosting + BreadcrumbList with absolute image, dates, publisher. No AggregateRating. Blog author changed from legacy WordPress usernames (`TeamSEOTSS`, `tdim8`) to Organization `Munich Limo Service` in visible byline, OpenGraph `article:author` and schema. `/book-online/` and legal pages have no JSON-LD (not required). External Rich Results validation not run (localhost not publicly reachable); FAQ rich results eligibility is restricted by Google policy. Evidence: `production-config-check.json`. |
| 9 | Internal links and fragments | PASS | 49 unique internal targets + static assets checked: all 200, 0 missing fragments, 0 broken internal links; every route has inbound internal links (minimum 2). Evidence: `internal-links.csv`. |
| 10 | External links | PARTIAL | 35 external/same-host link targets checked. All reachable or bot-blocked; never 404 in tests. 7 returned 403 to automated requests and need a browser spot-check: `munich.travel`, `bahn.de`, `s-bahn-muenchen.de`, `oktoberfest-booking.com`, `bayerischerhof.de`, `hotfrog.de`, `allianz-arena.com/en` (root `/` 200). `firmeneintrag.de` now 200 (was 301). Google Maps place/review/directions, ETO, `wa.me` (redirects to api.whatsapp.com), munich-airport, db.info, messe-muenchen, muenchen.de, mvv, airportbus, roccoforte, dallmayr, p1-club, hvj, tegernsee, techsoftsystem all 200. Six `https://munichlimoservice.com/...` service links are same-host absolute links. Evidence: `external-links.csv`. |
| 11 | Branding and legacy Berlin/MRD | FIXED / PARTIAL | Active app/components/lib pages contain no Berlin/MRD/BER text or Berlin landmarks. Replaced two active Brandenburg Gate images with Munich scenes: `public/images/limousinenservice-muenchen.webp` (Marienplatz/Neues Rathaus, 1248×832, 132 KB) and `public/images/service-limousine.webp` (Frauenkirche, 1024×1024, 162 KB); updated alt text. Fixed Twilio template heading in `docs/BOOKING-DELIVERY.md` to `Munich Limo Service – Neue Fahrtanfrage`. Non-user-facing legacy remains: `chauffeur-berlin-studio.webp` filename used only for hourly page hero (neutral car studio image, alt Munich), unused `mrd-drive-logo*.svg`, `limousinenservice-berlin.webp`, historical docs/scripts/nested repo. `/privater-fahrer-munchen/` kept as 301; activation is recommendation only per `private-proposal.md`. |
| 12 | Blog content | PASS / PARTIAL | 23 posts, 23 unique slugs/titles/excerpts, 6 categories, 3 archive pages; no category routes exist (categories are text in archive). All images exist, inline images present, all have alt text. No Berlin/MRD mentions. Article links: 1 internal, 18 external. Dates 2024-10-19 → 2026-12-10 include future-dated last post; author fields in `lib/blog-posts.json` are legacy but no longer rendered. Title/description lengths noted above. No article rewritten. |
| 13 | Google reviews | PASS / PARTIAL | Static dated Trustindex/Google reviews snapshot (5.0 from 12 reviews checked 4 Nov 2026) shown with names, dates, Google attribution and profile/write-review links; no fabricated review schema. Live Trustindex integration/credentials unavailable; refresh snapshot before launch. |
| 14 | Booking/contact form and quick actions | PASS (local) | Hero `Fahrt anfragen` → `#anfrage` exists; FAQ disclosure toggles; fleet tabs `End` selects Group Van and `ArrowRight` wraps to Business Class; `/kontakt/?klasse=First%20Class` prefills Fleet select and shows “Gewünschte Fleet: First Class”; full form fields/consent/honeypot present; prepared enquiry shows summary and encoded WhatsApp link without network submission; `/kontakt/` at 320px has no overflow; language selector opens 7 options and Escape closes; mobile menu opens with 12 links; 404 page returns 404. No real booking/email/message sent. Evidence: `functional-checks.json`. |
| 15 | ETO booking embed | PASS / PARTIAL | ETO iframe renders and reports `is-sized` on `/` (309px), `/limousinenservice-flughafen-munchen/` (316px) and `/book-online/` (370px), no stage overflow, privacy + fallback links present, loads only near viewport. Third-party iframe fails axe on 7 rules (critical/serious `aria-required-attr`, `aria-valid-attr-value`, `image-alt`, `label-title-only`, `label`, `link-name`, `select-name`); host page has 0 violations. Evidence: `eto-iframe-axe.json`. |
| 16 | Email / automatic enquiry delivery | BLOCKED | No Resend/Twilio credentials; `/api/booking/` GET `{"email":false,"whatsapp":false}`. Requires approved credentials, verified sender/recipient inbox, real end-to-end test. Multi-instance receipt store/rate limiter limits documented in `docs/BOOKING-DELIVERY.md`. |
| 17 | Business data, WhatsApp, hours | BLOCKED | Phone/address/legal entity present (`HeyDriver GmbH`, Carl-Zeiss-Ring 15a, 85737 Ismaning, HRB 230515, VAT DE310380320, phone +49 893 7049601, info@munichlimoservice.com) but owner confirmation pending. WhatsApp `+4915777779110` (`whatsappConfirmed:false`, `mobileConfirmed:false`) and hours (`hours:''`, `hoursConfirmed:false`) conflict with 24/7 copy and must be confirmed or copy adjusted. |
| 18 | Legal pages | BLOCKED | `/impressum/`, `/datenschutz/`, `/agb/` drafts dated July 2026; need owner/lawyer review before removing noindex/excluding from sitemap. Legal pages currently `noindex, follow`, excluded from sitemap, linked in footer. |
| 19 | Privacy and consent | BLOCKED / PARTIAL | External ETO iframe receives data on scroll; GTranslate loads only on language selection; Google Maps/review links are outbound; no analytics tag active. Owner decision required on consent UI/cookie policy, ETO DPA, retention for booking receipts, and privacy policy update. |
| 20 | Analytics and tracking | BLOCKED / POST-LAUNCH | No GA4/GTM ID found locally or in earlier production review; no Search Console verification; no consent UI. Consent-aware hooks exist (`phone_click`, `whatsapp_click`, `email_click`, `generate_lead`); `booking_start`/`booking_complete` not emitted because ETO has no verified completion event. Configure IDs after approval. |
| 21 | Security audit | FAIL (advisories) | Next.js 16.4.2 advisories (15 in `next-advisories.md`; 7 `next` + `semver` via npm audit, moderate/high) not patched; upgrade requires separate approval. No secrets in `.next/static`, no source maps, only `.env.example` tracked, no `.env.local`; server-side validation/rate limit/honeypot/origin checks present. Headers present: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Missing: CSP and HSTS (hosting layer). |
| 22 | Performance / Core Web Vitals | PARTIAL | Lighthouse (local production preview): mobile home Perf 73, A11y 100, BP 100, SEO 66, LCP 2.48s (≤2.5 pass), CLS 0 (pass), TBT 1220ms (high, main-thread style/layout + JS); desktop home Perf 100, A11y 100, BP 100, SEO 66, LCP 0.57s, CLS 0, TBT 0; mobile `/book-online/` Perf 100, LCP 1.52s, CLS 0, TBT 60ms; desktop airport service Perf 100, LCP 0.53s, CLS 0, TBT 0. SEO 63–69 only because preview is `noindex` (Lighthouse `is-crawlable` audit). INP is a field metric and not verifiable by lab runs; real-user CWV monitoring required post-launch. Mobile home TBT needs JS/main-thread follow-up. |
| 23 | Accessibility (host pages) | FIXED | Axe with WCAG 2.0/2.1/2.2 A/AA + best-practice: 0 host-page violations across repeated desktop (14 routes) and mobile (6 routes) scans. Fixed: Salzburg forest booking eyebrow contrast; `book-online` step-number contrast (#8b7350→#6f5a3a); blog brass/meta colors on paper/cream (#a8865a→#7a6038 text token, #77705f→#5c5648); `/fuhrpark/` heading order with sr-only h2. ETO iframe third-party violations remain (see #15). |
| 24 | Responsive layout | FIXED | 12 routes × 9 widths (320/375/390/430/768/1024/1280/1440/1920): initial legal-page overflows at 320–430 (long headings “Allgemeine Geschäftsbedingungen”, “Datenschutz…”, “Verbraucherstreitbeilegung”) fixed with `overflow-wrap`/`hyphens` and rechecked at all 9 widths: 0 overflow; `/kontakt/` at 320 scrollWidth=320. No overflow on other tested pages. |
| 25 | Images and media | PASS | Munich replacement images viewed and verified as Munich scenes; alt text updated for Munich scenes; all 23 blog images and inline images exist with alt; `public/images` ~12 MB (blog 2.6 MB, 37 files); OG/Twitter images resolve 200. |
| 26 | Hosting / live production checks | BLOCKED / N/A | Only local Next.js server available. Hosting-layer redirects, HTTPS/www canonical host, trailing-slash 308, HSTS/CDN headers, DNS, Search Console, live `munichlimoservice.com` behaviour (curl timed out earlier) not verified. Nothing deployed. |
| 27 | Deliverables and screenshots | PASS | This report plus data/CSV/JSON, Lighthouse JSON, 11 screenshots in this folder. |

## Files changed in this audit (uncommitted)

Source/config:
- `app/sitemap.ts` — added `/book-online/`.
- `lib/seo.ts` — shared OG/Twitter image handling.
- `app/book-online/page.tsx`, `app/blog/page.tsx`, `app/blog/seite/[page]/page.tsx`, `app/agb/page.tsx` — OG/Twitter images; blog archive/pagination metadata.
- `components/ui.tsx` — `@id` entity graph for WebSite/WebPage/BreadcrumbList.
- `app/page.tsx` — homepage description trimmed; city-image alt updated.
- `app/fuhrpark/[vehicle]/page.tsx` — shorter unique fleet descriptions.
- `app/[slug]/page.tsx` — sr-only h2 before FleetTabs for heading order.
- `app/blog/[slug]/page.tsx` — author byline/OG/schema set to Munich Limo Service (Organization).
- `lib/service-media.ts` — updated limousine-mieten image alt.
- `app/globals.css` — contrast fixes for forest eyebrow and booking steps; hyphenation/wrapping for long legal headings; heading overflow protection.
- `app/blog/blog.module.css` — accessible brass/meta text colors; new `--journal-brass-text` token.
- `docs/BOOKING-DELIVERY.md` — template heading brand “Munich Limo Service – Neue Fahrtanfrage”.
- `public/images/limousinenservice-muenchen.webp`, `public/images/service-limousine.webp` — replaced Brandenburg Gate with Munich Marienplatz/Frauenkirche scenes (Playwright canvas→WebP, viewed).

Generated report files:
`README.md`, `audit-data.json`, `production-config-check.json`, `eto-iframe-axe.json`, `url-inventory.csv`, `redirects-verified.csv`, `external-links.csv`, `internal-links.csv`, `functional-checks.json`, `lighthouse-summary.json`, `lighthouse-mobile-home.json`, `lighthouse-desktop-home.json`, `lighthouse-mobile-book-online.json`, `lighthouse-desktop-limousinenservice-flughafen-munchen.json`, and 11 `screenshot-*.png` files.

## Must-fix before GO (ordered)

1. **Security:** with separate approval upgrade Next.js to ≥16.5.2 (`16.5.3` latest) and update `semver`; rebuild, typecheck, rerun security audit and smoke tests. Add CSP/HSTS at hosting layer if supported.
2. **Booking delivery:** set server-only `RESEND_API_KEY`, `BOOKING_EMAIL_FROM`, `BOOKING_EMAIL_TO` (and Twilio WhatsApp Business sender/approved template if automatic WhatsApp is wanted); run an authorized real test and confirm arrival of reference/details in the business inbox/device; verify receipts directory persistence and multi-instance rate-limit plan.
3. **Business confirmation:** confirm WhatsApp number `+4915777779110` ownership, opening hours vs 24/7 copy, phone/email/address/legal entity; update `lib/business.ts` confirmation flags and copy where needed.
4. **Legal and privacy:** owner/lawyer review of `/impressum/`, `/datenschutz/`, `/agb/`; decide legal-page indexability; document consent approach for ETO iframe, GTranslate, Google Maps/reviews and analytics; align privacy policy and receipt retention.
5. **Deployment configuration:** deploy only after approval with `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`; verify live canonicals, robots meta, sitemap, robots.txt, 174 redirects, `/privater-fahrer-munchen/` 301, HTTPS/www and trailing-slash behaviour at the host; submit sitemap in Search Console after verification.
6. **ETO accessibility:** send the 7 axe findings in `eto-iframe-axe.json` to ETO support and ask for remediation or an accessible booking alternative; document as third-party dependency.
7. **Reviews:** refresh Google/Trustindex snapshot and verify place ID/link before launch.

## Post-launch / low-priority improvements

- Configure GA4/GTM + consent UI and Search Console; track `phone_click`/`whatsapp_click`/`email_click`/`generate_lead`; request ETO completion event for `booking_start`/`booking_complete`.
- Monitor field Core Web Vitals (INP/CLS/LCP) with CrUX/RUM; investigate mobile homepage lab TBT (1220ms) and reduce main-thread JS/style work.
- Optimize 12 long blog titles and 23 long blog meta descriptions (218–227 char excerpts) without rewriting articles; optionally add blog category routes if approved.
- Browser spot-check 7 bot-blocked external links and one former 301 (`firmeneintrag.de` now 200).
- Rename neutral car studio file `chauffeur-berlin-studio.webp` (used on hourly page hero) for future image builds; remove/retain unused legacy assets (`mrd-drive-logo*.svg`, `limousinenservice-berlin.webp`) only with approval; historical docs/nested repo untouched.
- Update legacy `scripts/qa.mjs` to current Munich routes; separate approval for `.gitattributes`/LF normalization to clear CRLF diff noise.
- Consider relative paths for 6 same-host absolute `https://munichlimoservice.com/...` inline service links.

## Artifacts

- Raw audit data: `audit-data.json`
- Production-indexing check: `production-config-check.json`
- ETO iframe axe: `eto-iframe-axe.json`
- URL inventory: `url-inventory.csv`
- Redirect verification: `redirects-verified.csv`
- Internal links: `internal-links.csv`
- External links: `external-links.csv`
- Functional checks: `functional-checks.json`
- Lighthouse: `lighthouse-summary.json` + four raw `lighthouse-*.json`
- Screenshots: `screenshot-home-desktop.png`, `screenshot-home-mobile.png`, `screenshot-book-online-desktop.png`, `screenshot-book-online-mobile.png`, `screenshot-service-desktop.png`, `screenshot-service-mobile.png`, `screenshot-limousine-mieten-desktop.png`, `screenshot-kontakt-mobile.png`, `screenshot-blog-desktop.png`, `screenshot-agb-mobile.png`, `screenshot-datenschutz-mobile.png`

## Preview URLs (local, current `SITE_READY=false` build)

- Home: http://127.0.0.1:3001/
- Book online: http://127.0.0.1:3001/book-online/
- Airport service: http://127.0.0.1:3001/limousinenservice-flughafen-munchen/
- Limousine mieten: http://127.0.0.1:3001/limousine-mieten-munchen/
- Fleet: http://127.0.0.1:3001/fuhrpark/
- Contact: http://127.0.0.1:3001/kontakt/
- Blog: http://127.0.0.1:3001/blog/
- Legal: http://127.0.0.1:3001/impressum/ · http://127.0.0.1:3001/datenschutz/ · http://127.0.0.1:3001/agb/
- Legacy private driver redirect: http://127.0.0.1:3001/privater-fahrer-munchen/ (301 → `/limousine-mieten-munchen/`)
- API capability check: http://127.0.0.1:3001/api/booking/ (`{"email":false,"whatsapp":false}`)

Note: This preview is intentionally `noindex` and has an empty sitemap/robots sitemap reference because `SITE_READY=false`. Production-ready behaviour was verified separately in the controlled build and is documented in `production-config-check.json`.
