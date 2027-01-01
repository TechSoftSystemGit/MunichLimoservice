# Phase 4 — Technical SEO and Performance Fixes (Audit 29 Dec 2026, #18–#21)

Date: 30 December 2026
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
State: local and uncommitted. Nothing was committed, pushed, merged or deployed. Hostinger, DNS and ETO settings were not changed.

Scope: performance and Core Web Vitals (#18), indexing/robots/sitemap/structured data (#19), legacy redirects (#20), and metadata/technical SEO protection (#21). Phases 1–3 are preserved.

---

## 0. Project safety and baseline

- Git branch `seo-phase1-audit-fixes` at `2726835` with the Phase 1–3 changes still uncommitted; worktree status checked before editing.
- Phase 1, Phase 2 and Phase 3 reports reviewed (`docs/seo/phase1-audit-2026-12-29.md`, `phase2-content-fixes-2026-12-29.md`, `phase3-ux-conversion-fixes-2026-12-30.md`).
- Recoverable snapshot taken before any Phase 4 edit: `docs/seo/backup/phase4-before/phase3-complete.patch` (421 KB) and `docs/seo/backup/phase4-before/source-snapshot.tar.gz` (103 MB).
- Inspected: `package.json`, `next.config.mjs`, `lib/redirects.mjs` (176 rules), `lib/seo.ts`, `lib/business.ts`, `app/robots.ts`, `app/sitemap.ts`, `app/layout.tsx`, image usage in pages/components, API route. No `middleware.ts`; no `app/proxy.ts`.
- Hostinger-compatible build confirmed: `npm run build` = `next build --webpack`; config `next.config.mjs`; redirects `lib/redirects.mjs`; Node engine `>=22` (local Node v26.15.0); Next 16.5.2; dependencies unchanged.
- Route inventory confirmed before and after: 43 canonical routes, 40 indexable, 3 legal noindex, 21 blog posts, 176 permanent redirects, 12 homepage sections.
- Production build used for all audits (no dev mode). Local preview builds:
  - Staging configuration: `SITE_READY=false npm run build && SITE_READY=false npm start -- --port 3001`
  - Production-index configuration (local test only): `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build` and `npm start -- --port 3002`

### Issue status summary

| # | Finding | Status |
|---|---|---|
| #18 | Performance and Core Web Vitals | Addressed with measured, targeted changes; no field data available; INP not verified |
| #19 | Indexing (noindex), robots, sitemap, structured data | Verified in staging and production-index builds; live site read-only checked; no code defect found in candidate; no metadata changes needed |
| #20 | Legacy redirects (176) | Verified 176/176; no confirmed-safe technical correction needed; recommendations listed |
| #21 | Metadata and technical SEO protection | Preserved and re-verified by QA and custom crawl |

---

## 1. #18 — Performance and Core Web Vitals

### Method

- Lighthouse 13.5.0 (installed dev dependency), Chrome (installed `channel: chrome`), against a **local production build** (`next start`), not dev mode.
- 10 pages, mobile (default simulated Moto G / slow 4G + CPU slowdown) and desktop preset, **2 comparable runs** each: 40 runs before, 40 runs after. Values below are **medians of the 2 runs**.
- Before = Phase 3 state built with `SITE_READY=false` on port 3001. After = Phase 4 state built with `SITE_READY=false` on port 3001.
- The staging build is intentionally `noindex`, so the Lighthouse **SEO category is lower (63–69) in these runs by design** (Lighthouse flags "Page is blocked from indexing"). The SEO category was verified separately in the production-index build (section 2).
- Evidence files: `docs/seo/phase4-lighthouse-summary-2026-12-30.json` (medians), `docs/seo/phase4-lcp-elements-2026-12-30.json`.

### Field data and limitations (read first)

- **No real-user field data is available for these local pages.** CrUX and Search Console are not connected in this environment, so no field LCP, INP or CLS is reported. All numbers below are **laboratory** measurements.
- **INP is not verified.** Lighthouse has no INP metric; Total Blocking Time (TBT) is reported only as a lab proxy and is not field INP.
- Lighthouse mobile numbers are simulated under throttling (slow 4G, 4× CPU) on localhost; actual LCP in an unthrottled headless run is 36–184 ms (see LCP element table). Lab variance between runs is 100–400 ms on some pages.
- Homepage `/` in Phase 3 auto-loaded the ETO iframe immediately (below the fold). Phase 4 defers it until the booking area enters the viewport (section 5). Non-home pages with `BookingQuick` already had a consent gate and made no third-party request before consent in both passes.

### Before/after Lighthouse medians (10 pages × mobile/desktop)

Columns: Performance score; Accessibility; Best Practices; SEO (staging `noindex` mode — see note); LCP (ms); CLS; FCP (ms); TBT (ms); Speed Index (ms); JS transfer (bytes); Image transfer (bytes); network requests.

| Page | Form | Perf | A11y | BP | SEO | LCP | CLS | FCP | TBT | SI | JS bytes | Image bytes | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Homepage `/` | mobile | 98→**99** | 100 | 100 | 66→66* | 2411→**2221** | 0→0 | 1040→980 | 13→11 | 1106→985 | 988,887→**162,015** | 194,429→**23,059** | 86→**15** |
| Homepage `/` | desktop | 100→100 | 100 | 100 | 66→66* | 547→549 | 0→0 | 268→266 | 0→0 | 317→356 | 988,494→**162,015** | 221,545→**44,681** | 88→**16** |
| Airport transfer | mobile | 98→99 | 100 | 100 | 66→66* | 2444→2003 | 0→0 | 1035→1014 | 25→19 | 1035→1014 | 159,123→159,126 | 11,859→11,859 | 14→14 |
| Airport transfer | desktop | 100→100 | 100 | 100 | 66→66* | 502→535 | 0→0 | 265→268 | 0→0 | 265→268 | 159,123→159,126 | 11,859→11,859 | 14→14 |
| Hourly chauffeur | mobile | 99→99 | 100 | 100 | 69→69* | 2185→2179 | 0→0 | 996→995 | 7→9 | 996→995 | 160,677→160,680 | 12,103→12,102 | 14→14 |
| Hourly chauffeur | desktop | 100→100 | 100 | 100 | 69→69* | 518→531 | 0→0 | 265→279 | 0→0 | 265→279 | 160,677→160,680 | 21,982→21,982 | 14→14 |
| Business chauffeur | mobile | 98→98 | 100 | 100 | 66→66* | 2485→2482 | 0→0 | 991→995 | 12→11 | 991→995 | 159,237→159,240 | 36,529→36,528 | 15→15 |
| Business chauffeur | desktop | 100→100 | 100 | 100 | 66→66* | 531→546 | 0→0 | 264→267 | 0→0 | 264→267 | 159,237→159,240 | 39,385→39,385 | 15→15 |
| Fleet overview `/fuhrpark/` | mobile | 99→99 | 100 | 100 | 66→66* | 2175→2195 | 0→0 | 803→821 | 7→15 | 803→821 | 160,469→160,472 | 23,059→23,059 | 14→14 |
| Fleet overview `/fuhrpark/` | desktop | 100→100 | 100 | 100 | 66→66* | 487→486 | 0→0 | 216→216 | 0→0 | 281→281 | 160,469→160,472 | 23,059→23,059 | 14→14 |
| Vehicle detail `/fuhrpark/first-class/` | mobile | 97→**100** | 100 | 100 | 66→66* | 2576→**1806** | 0.0006→0 | 985→955 | 12→6 | 985→955 | 152,986→152,989 | 90,680→93,516 | 20→20 |
| Vehicle detail | desktop | 100→100 | 100 | 100 | 66→66* | 463→539 | 0→0 | 257→258 | 0→0 | 443→270 | 152,986→152,989 | 106,749→106,748 | 20→20 |
| Blog archive `/blog/` | mobile | 98→97 | 100 | 100 | 66→66* | 2474→2625 | 0→0 | 957→956 | 6→8 | 957→956 | 151,659→151,662 | 111,036→111,032 | 16→16 |
| Blog archive `/blog/` | desktop | 100→100 | 100 | 100 | 66→66* | 601→621 | 0→0 | 259→255 | 0→0 | 259→255 | 151,659→151,662 | 160,000→165,509† | 19→19 |
| Blog article `/blog/chauffeur-kosten-pro-stunde/` | mobile | 99→98 | 100 | 100 | 63→63* | 2247→2317 | 0→0 | 950→948 | 6→11 | 950→948 | 151,659→151,662 | 16,606→16,606 | 11→11 |
| Blog article | desktop | 100→100 | 100 | 100 | 63→63* | 474→566 | 0→0 | 284→256 | 0→0 | 284→256 | 151,659→151,662 | 49,510→49,510 | 12→12 |
| Online booking `/book-online/` | mobile | 99→99 | 100 | 100 | 66→66* | 2021→2021 | 0→0 | 790→793 | 13→10 | 790→793 | 147,215→147,217 | 0→0 | 9→9 |
| Online booking | desktop | 100→100 | 100 | 100 | 66→66* | 468→469 | 0→0 | 216→215 | 0→0 | 216→215 | 147,215→147,217 | 0→0 | 9→9 |
| Contact `/kontakt/` | mobile | 100→100 | 100 | 100 | 66→66* | 1808→1990 | 0→0 | 823→833 | 7→6 | 823→833 | 160,469→160,472 | 0→0 | 14→14 |
| Contact | desktop | 100→100 | 100 | 100 | 66→66* | 496→487 | 0→0 | 232→228 | 0→0 | 232→228 | 160,469→160,472 | 0→0 | 14→14 |

\* Staging mode (`SITE_READY=false`) intentionally sends `noindex`; Lighthouse penalises that in the SEO category. Not a production defect.
† Blog archive desktop image bytes rose +5.5 KB in the multi-run pass because the first size cap used a fixed 1100px feature size. This was refined after the pass to keep the previous `62vw` behaviour below 1440px. A production-index desktop check after the refinement returned 160,000 image bytes (baseline level), perf 100, SEO 100, LCP 380 ms (single run) with corrected native image dimensions.

Observed run-to-run variation: non-home pages with unchanged code path moved by up to ±180 ms LCP, ±8 TBT and ±10 points in the 2-run median; those are laboratory noise, not regressions or gains. The only large, code-correlated change is the homepage network and byte reduction from ETO deferral.

### After results summary

- Performance (staging-mode lab, medians): 97–100; 16 of 20 page/form combinations = 100; mobile range 97–100.
- Accessibility and Best Practices: 100 on all 20 page/form medians (staging and production runs).
- CLS: 0.000 on all pages after (max observed 0.0006 before, vehicle mobile).
- Mobile LCP medians after: 1,806–2,625 ms. 9 of 10 pages ≤ 2,500 ms; blog archive at 2,625 ms (before 2,474 ms; no layout code change).
- Mobile TBT medians after: 6–19 ms (lab proxy only; INP not measured).
- Homepage: requests 86→15, JS transfer 988,887→162,015 bytes (−83.6%), image transfer 194,429→23,059 bytes (−88.1%), zero third-party hosts on initial load (before: `app.munichlimoservice.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `maps.googleapis.com`).

### Production-index Lighthouse spot check (mobile, single run, SEO category meaningful)

| Page | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms |
|---|---|---|---|---|---|---|---|
| `/` | 98 | 100 | 100 | **100** | 2437 | 0.0000 | 24 |
| `/limousinenservice-flughafen-munchen/` | 99 | 100 | 100 | **100** | 1966 | 0.0000 | 13 |
| `/blog/chauffeur-kosten-pro-stunde/` | 98 | 100 | 100 | **100** | 2332 | 0.0000 | 19 |
| `/book-online/` | 99 | 100 | 100 | **100** | 2050 | 0.0000 | 35 |
| `/kontakt/` | 99 | 100 | 100 | **100** | 2207 | 0.0000 | 23 |

---

## 2. #19 — Indexing, robots, sitemap and structured data

### Original "Excluded by noindex tag" investigation

Mechanism found in code (no defect in the candidate, but a build-time dependency):

- `lib/business.ts`: `business.siteUrl = process.env.NEXT_PUBLIC_SITE_URL` (trailing slash removed) and `ready = process.env.SITE_READY === 'true' && Boolean(business.siteUrl)`.
- `lib/seo.ts`: `robots: {index: ready, follow: true}`; `canonical` only when `business.siteUrl` is set.
- Service pages, blog, booking and legal pages use `index: ready && business.siteUrl === 'https://munichlimoservice.com'`; legal pages use `index: false, follow: true`; `app/agb/page.tsx` legal noindex.
- All pages are statically prerendered (`○`/`●` in the build output). `process.env.*` is evaluated **at build time** into the static HTML. If the production build on Hostinger runs without `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` (or with the staging values), every page is generated as `<meta name="robots" content="noindex, follow">`, canonicals are omitted, `robots.txt` has no sitemap line and `sitemap.xml` is empty. That is the same symptom as Search Console "Excluded by noindex tag".
- No `X-Robots-Tag` header is set anywhere (`next.config.mjs` headers only: nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy).
- No `middleware.ts`/proxy adds robots headers.
- `app/robots.ts`: `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`; `Sitemap: https://munichlimoservice.com/sitemap.xml` only when `ready`.
- `app/sitemap.ts`: returns `[]` when `!ready`; otherwise the fixed inventory (home, 6 services, book-online, fuhrpark, 5 vehicles, ueber-uns, kontakt, blog, pagination 2–3, 21 posts) and `lastModified` only for blog posts from `post.modified`.
- GSC verification meta tag is preserved in `app/layout.tsx` (`XmQEqfZUVzbninJQTMLn4uRhmQroxLkUc2kCNScd6b4`) and verified present in every production-index page.

No code change was required for indexing. **Action for the owner (not done here):** confirm that the Hostinger production build environment sets `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` **at build time**, and that staging keeps `SITE_READY=false`.

### Staging configuration (local, `SITE_READY=false`)

- 43/43 canonical pages return `<meta name="robots" content="noindex, follow">`.
- `sitemap.xml` is empty (0 `<url>`), `robots.txt` has no `Sitemap:` line and still contains `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`.
- No production canonical is advertised as the staging host (canonical is omitted because `siteUrl` is empty; QA preview-mode check passes).

### Production-index configuration (local test, `SITE_READY=true`, `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`)

Custom crawl of all 43 routes (`docs/seo/phase4-production-verification-2026-12-30.json`), **0 issues**:

- 40/40 indexable routes: `index, follow`, no `noindex`, canonical exactly `https://munichlimoservice.com<route>`.
- 3/3 legal routes (`/impressum/`, `/datenschutz/`, `/agb/`): `noindex, follow` only.
- No `X-Robots-Tag` response header on any route.
- No Hostinger, temporary Hostinger hostname, `localhost` or `127.0.0.1` in any `<head>` or JSON-LD.
- Google Search Console verification tag present on all 43 pages.
- `robots.txt`: allows `/`, disallows `/api/` and `/admin/`, `Sitemap: https://munichlimoservice.com/sitemap.xml`.
- QA production run (`docs/qa/results.json` at test time): `mode: production-index`, sitemap 40 URLs / 21 lastmod, siteOrigin `https://munichlimoservice.com`, 0 axe violations across 43 pages.
- Being indexable does **not** mean Google has indexed these URLs; no indexing claim is made.

### Current live website (read-only check, 30 Dec 2026 — separate from the candidate)

- `https://munichlimoservice.com/robots.txt`: `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`, `Sitemap: https://munichlimoservice.com/sitemap.xml`. No `X-Robots-Tag`.
- Live homepage, airport, `/book-online/`, `/blog/`, `/kontakt/`: `index, follow` with production canonicals; `/impressum/` and `/agb/`: `noindex, follow`.
- Live HTML/sitemap still reflect the **older deployed version** (homepage title `Limousinenservice | Munich Limo Service`; sitemap 42 URLs / 23 lastmod). This is not the Phase 1–4 candidate.
- Live historical redirects: `/luxus-transport-munchen/` → 301 `/limousine-mieten-munchen/`; `/fahrdienst-munchen/` → 301 `/chauffeurservice-stundenweise-munchen/`; `/dehnen-limousineservice-in-munchen/` → 301 `/limousine-mieten-munchen/`. Old deployment still chains `/chauffeur-auf-stundenbasis/` → `/blog/chauffeur-auf-stundenbasis/` → `/blog/chauffeur-stundenbuchung/`; the candidate has a direct rule (section 3).

### XML sitemap verification (production-index build)

- Exactly **40** `<loc>` entries, all unique, all `https://munichlimoservice.com/...`.
- Matches the 40 approved indexable routes: no extra, none missing.
- No API endpoint, no staging URL, no retired blog URL, no redirect source, no legal page, no parameter URL.
- Pagination `/blog/seite/2/` and `/blog/seite/3/` are included (part of the 40-route inventory).
- Every listed URL returns HTTP 200 with no redirect, is indexable and is self-canonical (`fetchIssues: []`).
- `lastmod`: 21 values, one per blog post, each identical to `post.modified` in `lib/blog-posts.json`; no lastmod on non-blog URLs; no mismatch. Phase 4 did not change any `modified` value; dates reflect earlier real edits (Phase 2 changes dated 2026-12-29, older posts keep original dates).
- Sitemap is generated automatically by `app/sitemap.ts`; no manual URL list was edited.

### Structured data audit (production-index output)

Valid JSON-LD on all 43 routes (parsed programmatically; no invalid blocks). Types rendered:

| Type | Where | Notes verified |
|---|---|---|
| `Organization` + `LocalBusiness` (combined `@type`) | Every page via `Schema` (home, fuhrpark detail, [slug]) | `@id` `https://munichlimoservice.com/#organization`; name `Munich Limo Service`, legalName `HeyDriver GmbH`, phone `+498937049601`, email, address Carl-Zeiss-Ring 15a, 85737 Ismaning, DE; `areaServed` München; `url` production origin |
| `WebSite` | Every page via `Schema` | `@id` `/#website`, inLanguage `de-DE`, publisher `@id` org |
| `WebPage` / `AboutPage` / `ContactPage` | Home, fleet details, [slug] pages | Production `@id`/`url`; `isPartOf` `#website` |
| `BreadcrumbList` | Non-home pages built with `Schema` and all blog posts | Valid absolute production paths |
| `FAQPage` | Homepage (8 questions) | QA asserts `mainEntity.length` equals visible `#faq details` count (8) |
| `Service` | 6 service pages (airport, business, hourly, limousine, Salzburg, event) | Production `url`, provider `@id` org, areaServed München/Bayern (Salzburg route adds Salzburg / Land Salzburg) |
| `Blog` | `/blog/` | `@id`, url, publisher, `blogPost` list of production URLs |
| `BlogPosting` | 21 articles | `headline`, `datePublished`, `dateModified` match `lib/blog-posts.json`; `mainEntityOfPage`, `image`, `author`/`publisher` production URLs; `inLanguage de-DE`; `wordCount` |

- No `AggregateRating`, `Review` or rating markup exists (QA asserts no `AggregateRating`).
- No staging, Hostinger, localhost or retired URLs in any JSON-LD; no duplicate conflicting entities.
- No schema content was added or changed in Phase 4 (the audit found no invalid or contradictory markup to fix). Validation is general JSON-LD/Schema.org structure only; no Google Rich Results eligibility is promised and no official Rich Results Test API was used.
- Flag for the upcoming trust/E-E-A-T phase: the visible brand is "Munich Limo Service" while legal name is "HeyDriver GmbH" and the Impressum says "handelnd unter der Geschäftsbezeichnung Munich Limo". Address shares the confirmed business address (Ismaning). Not changed here.

---

## 3. #20 — Legacy redirect verification

All 176 rules in `lib/redirects.mjs` (unchanged by Phase 4; file header says generated from the migration map):

- 176 unique sources; all status 301; none of the 43 canonical routes is also a redirect source.
- Static checks: 0 redirect chains, 0 self-redirects, 0 loops, 0 non-301 statuses, 0 duplicate sources.
- Live HTTP checks against the local production build (`QA_URL=http://127.0.0.1:3002 npm run qa`): **176/176** return raw HTTP 301 with the exact configured `Location`; **176/176** destinations return final HTTP 200; no destination is itself a redirect source.
- Internal links: QA crawls 43 internal link targets (291 fragments) and all return 200 — no internal link points to a redirect source.
- Query parameters: destinations have no query strings; Next.js preserves the incoming query string on redirects when the destination has none (no parameter loss configured).
- Trailing slash: all sources/destinations use trailing slashes. A request **without** trailing slash gets Next's `trailingSlash` canonicalisation 308 first, then the 301 (`/fahrdienst-munchen` → 308 `/fahrdienst-munchen/` → 301 → 200; same for `/luxus-transport-munchen` and `/dehnen-limousineservice-in-munchen`). Published URLs, canonicals, sitemap and internal links always use the slash, so search engines see one 301 hop. Changing this would need `skipTrailingSlashRedirect` and is not a confirmed-safe improvement.
- Required historical URLs (candidate):
  - `/luxus-transport-munchen/` → 301 `/limousine-mieten-munchen/`
  - `/fahrdienst-munchen/` → 301 `/chauffeurservice-stundenweise-munchen/`
  - `/dehnen-limousineservice-in-munchen/` → 301 `/limousine-mieten-munchen/`
  Intent relevance: car hire/limousine → limousine hire; chauffeur service → hourly chauffeur service.
- Approved blog consolidations preserved:
  - `/blog/chauffeur-auf-stundenbasis/` → 301 `/blog/chauffeur-stundenbuchung/`
  - `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` → 301 `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/`
  - Legacy aliases (`/chauffeur-auf-stundenbasis/`, `/top-5-anlasse-.../`) route directly to the consolidated posts (no intermediate hop).
- Legacy English URLs (93 of 176 rules are English-looking slugs) redirect directly to the closest existing German page (e.g. `/airport-chauffeur-service/` → airport transfer, `/wedding-service/` → event chauffeur, `/group-transportation-in-munich/` → `/fuhrpark/group-van/`, `/contact-us-nov-gr/` → `/kontakt/`). No new English pages were created.
- Only 9 homepage-like aliases redirect to `/` (`/faqs/` → `/#faq`, `/home/`, `/home-german/`, `/home-munich-limo/`, `/home-munich-limo-gr/`, `/munich-limo-service-2/`, `/munich-limo-service-nov/`, `/munich-limo-service-nov-gr/`, `/munich-new/`). No unrelated historical URL is redirected to the homepage.
- Soft-404 risk: QA confirms `/does-not-exist/`, `/blog/does-not-exist/`, `/fuhrpark/does-not-exist/` return genuine 404; `/privater-fahrer-munchen/` returns 301 to `/limousine-mieten-munchen/`.
- Confirmed-safe corrections made in Phase 4: **none** (all 176 verified working; none removed).
- Recommendations requiring owner/content confirmation only:
  1. Berlin-themed legacy slugs (`/business-chauffeur-berlin/`, `/city-to-city-transfer-berlin/`, `/vip-event-transfer-berlin/`, `/roadshow-chauffeur-berlin/`, `/hotel-transfer-berlin/`, `/messe-chauffeur-berlin/`, `/gruppentransfer-berlin/`, `/chauffeur-stundenweise-berlin/`, `/chauffeurservice-berlin/`, `/limousinenservice-berlin/`) currently map to Munich equivalents; keep until owner confirms no Berlin history is needed.
  2. `/group-transportation-in-munich/` → `/fuhrpark/group-van/` and `/leisure-service-2/` → `/business-chauffeur-munchen/` are plausible but could be reviewed for better intent match once more service content exists.
  3. When approved English pages exist, re-point legacy English URLs to them (do not create pages now).

---

## 4. #21 — Metadata and technical SEO protection

- No Phase 1–3 metadata, copy, canonical, Open Graph, Twitter, H1, structured-data or legal changes were altered in Phase 4.
- QA (staging and production-index) confirms: 43 routes HTTP 200; 1 H1 per route; unique title and unique meta description on all 43 routes; `html lang` starts `de`; canonical per production rule; expected robots per route; expected JSON-LD types; blog H1/title/BlogPosting headline and `datePublished` match source; FAQ schema count equals visible FAQ count; no browser `pageerror`; no axe violations (WCAG 2.0/2.1/2.2 A/AA, host page only; third-party ETO iframe excluded as documented in `docs/migration/reports/prelaunch-audit/eto-iframe-axe.json`).
- Internal links: 43 distinct internal target paths and 291 fragments all valid; no broken links, no internal links to redirects.
- Missing pages return genuine 404s; `/api/booking/` GET returns only boolean capability flags; no real enquiry was submitted (QA intercepts POST `/api/booking/`).
- Responsive: no horizontal overflow on all 43 routes at 320/1280 px and on 10 key pages at 1920/1440/1280/1024/768/430/390/375/320 px (90 checks).
- Functional checks pass: form conditional fields, prepared state, WhatsApp fallback, `?klasse=` prefill, FAQ accordion, fleet tabs keyboard, language selector, mobile menu, ETO consent gate, iframe load and resize.

---

## 5. Changes implemented in Phase 4

### 5.1 Image performance

Audit of `public/images` (120 files, 11.60 MB):

- All images rendered by pages already use `next/image` with AVIF/WebP enabled in `next.config.mjs`; all source photos are WebP except one unused source PNG.
- **Fixed declared vs actual dimensions for all 21 blog posts.** `lib/blog-posts.json` now stores `imageWidth`/`imageHeight` from the real files. Before, blog articles declared 1600×900 and related cards 640×480 for images whose real sizes range 600×400 to 2048×1152 (one 627×627 shared service image). This caused unnecessary upscaling (e.g. a 700×400 image requested at up to 1920w) and wrong intrinsic ratios when CSS did not override.
  - `app/blog/[slug]/page.tsx`: hero `<Image>` uses real `imageWidth`/`imageHeight`, `sizes="(max-width: 1240px) 94vw, min(1160, native)px"`, and is preloaded with `fetchPriority="high"` (it is the mobile LCP image of article pages). Related cards use real dimensions.
  - `app/blog/BlogArchive.tsx`: featured image gets a native-width cap and responsive `sizes` `(max-width:1000px) 100vw, (max-width:1440px) 62vw, min(1100, native)px`. Row thumbnails keep `fill`+`sizes` inside a reserved 4:3 box.
- LCP images across the site use `preload` (not lazy): homepage hero carousel first slide (`fetchPriority="high"`, `decoding="sync"`), service-page heroes, fleet gallery first image, fleet detail gallery first image, blog article hero, blog archive feature. All other images lazy-load by default. The fleet tab/carousel only mounts the selected and outgoing slide, so no duplicate image downloads occur.
- Alt text: all content images have descriptive German `alt`; carousel decorative duplicates use `alt=""` + `aria-hidden`; thumbnails use empty `alt` (decorative, labelled).
- Sizes/attributes: all `next/image` usages have `fill` with sized parents or explicit width/height; `sizes` present on responsive images.
- **Unused legacy assets kept (not deleted):** 31 files, 3.84 MB, including `hero-source.png` (2.2 MB, source asset), 20 `gallery-*.webp`, 5 `hero-*.webp`, 5 `fleet-*.webp` (non-cutout), `limousinenservice-berlin.webp` (183 KB), `service-group.webp`, `service-messe.webp`, `service-roadshow.webp`. None of these are requested by any page. Recommendation: remove in a later owner-approved cleanup; not removed here per "do not remove original source assets unnecessarily".
- No vehicle photographs were replaced; no image design or gallery behaviour changed.
- LCP element per tested page (unthrottled headless 412×823 via PerformanceObserver; `docs/seo/phase4-lcp-elements-2026-12-30.json`):

| Page | LCP element | Image preloaded |
|---|---|---|
| `/` | `IMG.hero-car` (fleet-first-class-cutout) | yes, `fetchPriority=high` |
| Airport transfer | hero `IMG` (studio-first-class-side) | yes |
| Hourly chauffeur | hero `IMG` (chauffeur-berlin-studio) | yes |
| Business chauffeur | hero `IMG` (service-business) | yes |
| Fleet overview | `IMG.fleet-car-image` | yes (first slide) |
| Vehicle detail | `IMG.gallery-image` | yes (first slide) |
| Blog archive | `H1` text | n/a (feature image preloaded too) |
| Blog article | hero `IMG` (article image) | yes, `fetchPriority=high` |
| Online booking | `P` text | n/a |
| Contact | `H1` text | n/a |

### 5.2 JavaScript, CSS and fonts

- No external web-font requests: only system `Arial/Helvetica` and `Georgia/Times` stacks. The fonts seen in Lighthouse on the homepage before were from the ETO iframe (Roboto, Ionicons, Glyphicons, Font Awesome) and are now deferred with it. GTranslate loads only after a language selection.
- CSS: single stylesheet is inlined (`experimental.inlineCss: true` already set); no new CSS or dependencies added in Phase 4. Lighthouse render-blocking insight = 0 items on homepage. No unused-CSS removal was attempted (globals.css shared across pages; risk outweighs gain).
- Client components unchanged in count and scope. No new client boundaries; `BookingEmbed` remains the only component handling ETO.
- **Deprecated Next.js 16 `priority` prop replaced with `preload`** in `components/HeroCars.tsx`, `components/FleetGallery.tsx`, `components/PageIntro.tsx`, `app/blog/BlogArchive.tsx` and `app/blog/[slug]/page.tsx` (per `node_modules/next/dist/docs/.../image.md`; blog article/feature also set `fetchPriority="high"`). No behaviour change to font, header, navigation, fleet, FAQ, form, language, reviews or WhatsApp.
- No hydration errors, console errors or `pageerror` events were observed (QA `errors: []`).
- Client JS transfer per page in Lighthouse: 147–162 KB compressed (was 147–160 KB on non-home pages; homepage dropped from 989 KB to 162 KB by removing initial ETO third-party JS).

### 5.3 ETO booking embed

- `components/BookingEmbed.tsx`: for `autoLoad` (homepage only), the iframe and the resizer script now wait for the booking area to enter the viewport (`IntersectionObserver`, `rootMargin: 0px`) instead of loading immediately at page start. When the user scrolls to the booking section, the iframe loads and resizes **without any extra click** (`consented` is already true for `autoLoad`). If IntersectionObserver is unavailable, it loads immediately as before.
- `/book-online/` behaviour is unchanged: consent placeholder ("Buchungssystem laden"), no third-party request before consent, iframe lazy and resized. The dedicated booking page is still the primary CTA destination.
- Stable dimensions preserved: `.booking-embed-stage` reserves the previous fixed height (720 px desktop, 680/660 px small viewports) while unsized, so deferring does not create an initial layout shift. When the iframe enters view, it loads and resizes with the existing iframe-resizer handshake and 12-second failure fallback.
- No ETO provider settings, keys, credentials, payment flows or APIs were changed; no real booking was sent.
- Verification (staging build on port 3001, `docs/seo/phase4-eto-verification-2026-12-30.json`):
  - Homepage initial load (1440×900): 0 iframes, 0 third-party requests (`app.munichlimoservice.com`, Google Fonts/Maps absent). Scroll to `#online-booking-title`: iframe appears, `.booking-embed.is-sized` reached, height 458 px. Normal provider enabled.
  - `/book-online/` normal provider: iframe count before consent 0; after clicking "Buchungssystem laden": 1 iframe, resized (309 px staging / 370 px production QA), consent gate preserved.
  - Diagnostic test, provider blocked (`app.munichlimoservice.com` aborted): `/book-online/` shows the fallback panel with links `+49 89 37049601`, "Direkt bei ETO öffnen", "Individuelles Angebot anfragen"; homepage shows the fallback after scroll. Clearly a diagnostic test, not a normal-provider result.
  - Homepage mobile Lighthouse after: 15 requests, no third-party hosts on initial load; before: 86 requests and four third-party hosts.

---

## 6. #20/#21 — Hostinger build and security validation

- `next build --webpack` succeeds in both configurations (staging and production-index), exit 0.
- `next.config.mjs` unchanged in Phase 4 (trailingSlash, poweredByHeader false, inlineCss, images AVIF/WebP, 176 redirects, security headers). `lib/redirects.mjs` unchanged. No dependency, Next.js or package upgrade.
- `npm audit` (all dependencies): **0 vulnerabilities** (30 Dec 2026, network available). `npm audit --omit=dev`: 0 vulnerabilities. No `npm audit fix` was run.
- Credential exposure check (no secrets printed):
  - No `.env` file present in the worktree; only `.env.example` with empty variable names.
  - Server-only code (`app/api/booking/route.ts`, `lib/booking-delivery.ts`) reads `RESEND_API_KEY`, `SMTP_*`, `TWILIO_*`, `BOOKING_RECEIPTS_DIR`, `BOOKING_TRUST_PROXY`; none of these are referenced by client components (`'use client'` files) or `NEXT_PUBLIC_*`.
  - Scan of `.next/static` (production build) for `TWILIO_AUTH_TOKEN`, `RESEND_API_KEY`, `SMTP_PASS`, `BOOKING_RECEIPTS_DIR`, `api.resend.com`, `api.twilio.com`: no matches.
  - `GET /api/booking/` returns only boolean capability flags (`{email:false, whatsapp:false}` locally, no secrets). Existing origin check, content-type, size limit, consent/honeypot validation, rate limit and idempotent receipt handling are unchanged.

---

## 7. Final regression and automated QA

| Check | Result |
|---|---|
| `npm run typecheck` | PASS (exit 0) |
| `npm run build` staging (`SITE_READY=false`) | PASS |
| `npm run build` production-index (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`) | PASS |
| `npm run qa` staging (`http://127.0.0.1:3001`) | PASS: 43 canonical pages (`preview-noindex-gated`), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404 |
| `npm run qa` production-index (`http://127.0.0.1:3002`, final build) | PASS: 43 canonical pages (`production-index`), 21 posts, 176 redirects, sitemap 40 URLs / 21 lastmod / siteOrigin production, 0 axe, 90 overflow checks, `errors: []` |
| `git diff --check` | PASS (exit 0) |
| Custom production crawl (43 routes, JSON-LD, sitemap, robots, metadata) | PASS, 0 issues |
| Browser widths | 1920, 1440, 1280, 1024, 768, 430, 390, 375, 320 px tested; no horizontal overflow |
| Accessibility | axe host-page 0 violations on all 43 routes (staging + production); third-party ETO iframe excluded (documented) |
| Form / FAQ / fleet / language / mobile nav / `?klasse=` / ETO | PASS (staging + production QA) |

---

## 8. Visual regression

- No visual design, header, navigation, hero, fleet, FAQ, booking form, language selector, review or WhatsApp behaviour was changed.
- The only visible change is that the homepage ETO iframe now starts loading when its section is approached, showing the existing loading placeholder in its reserved box instead of the ready embed on first paint. It still loads automatically with no click. This makes the initial homepage height at 1440 px 10,690 px (until reached) vs 10,279 px after the iframe resizes; below-the-fold only.
- Blog images now use their real aspect ratio for intrinsic sizing; CSS aspect-ratio boxes are unchanged (16:9 desktop/4:3 mobile hero, 4:3 related/archive thumbnail), so crops look as designed with fewer upscaled requests.
- Home screenshots after final build at 1440/1024/820/768/390/320 px: `docs/qa/phase4-after/`. Before Phase 3 screenshots remain in `docs/qa/phase3-before/`, after Phase 3 in `docs/qa/phase3-after/`.
- Not viewed in an interactive browser by a human; screenshots and automated overflow/axe checks were used.

---

## 9. Modified files (Phase 4 only, versus the pre-Phase 4 snapshot)

Source (8 files):
- `components/BookingEmbed.tsx` — defer homepage `autoLoad` iframe until viewport; comments.
- `lib/blog.ts` — `BlogPost` type adds `imageWidth`, `imageHeight`.
- `lib/blog-posts.json` — added real `imageWidth`/`imageHeight` for all 21 posts (no `modified`, copy, image or link changes).
- `app/blog/[slug]/page.tsx` — real image dimensions, responsive native-capped `sizes`, `preload` + `fetchPriority="high"`, real dimensions for related cards.
- `app/blog/BlogArchive.tsx` — `preload` + `fetchPriority="high"`, native-capped responsive `sizes` for the featured image.
- `components/HeroCars.tsx` — `priority` → `preload`.
- `components/FleetGallery.tsx` — `priority` → `preload`.
- `components/PageIntro.tsx` — `priority` → `preload`.

Evidence / documentation (untracked):
- `docs/seo/phase4-technical-seo-performance-2026-12-30.md` — this report.
- `docs/seo/phase4-lighthouse-summary-2026-12-30.json` — before/after Lighthouse medians (10 pages × 2 forms).
- `docs/seo/phase4-production-verification-2026-12-30.json` — production crawl and sitemap/robots/JSON-LD checks.
- `docs/seo/phase4-eto-verification-2026-12-30.json` — homepage deferral, consent gate, fallback (provider blocked = diagnostic).
- `docs/seo/phase4-lcp-elements-2026-12-30.json` — LCP element per page.
- `docs/seo/backup/phase4-before/phase3-complete.patch`, `source-snapshot.tar.gz` — pre-Phase 4 snapshot.
- `docs/qa/phase4-after/home-*.png` — homepage screenshots after final build.

Phase 1–3 modified files remain as before (34 tracked files modified overall, including the 8 above); no Phase 1–3 content, CSS, redirect or QA-script edits were reverted. `AGENTS.md`, `next-env.d.ts` and tracked `docs/qa/*` files were restored after builds and QA.

---

## 10. Local preview

- Staging configuration (noindex): `SITE_READY=false npm run build && SITE_READY=false npm start -- --port 3001` → `http://127.0.0.1:3001/`
- Production-index configuration (local test only): `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build && SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm start -- --port 3002` → `http://127.0.0.1:3002/`
- Servers used for the checks were stopped after testing.

---

## 11. Outstanding issues and limitations

1. **No field data (CrUX/Search Console)**: no real-user LCP, INP or CLS; INP is not verified from Lighthouse TBT. Lab mobile LCP medians after: 1,806–2,625 ms; blog archive is above the 2.5 s target in the lab median (2,625 ms, noise range; before 2,474 ms). Production-index single mobile run: 1,966–2,437 ms on 5 spot-checked pages.
2. **Hostinger production environment**: production indexability depends on `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` being present **at build time**. Not changed here; confirm in Hostinger before deploy. The original GSC "Excluded by noindex tag" is consistent with a build made with staging/default env values.
3. **ETO third-party payload**: when the embed is displayed, ETO still loads its own jQuery/Bootstrap/fonts/Google Fonts/Maps and many images (≈60+ extra requests); this is outside our control and cannot be optimised without changing the provider configuration. Homepage initial load now excludes it until the booking area is reached.
4. **`/book-online/` consent step**: the privacy consent placeholder from Phase 3 is preserved; ETO loads after the visitor chooses "Buchungssystem laden". This is intentional.
5. **Trailing-slash 308 hop** for legacy URLs requested without a trailing slash (Next.js `trailingSlash: true` canonicalisation before the 301). Not changed; published URLs always contain the slash.
6. **31 unused legacy images (3.84 MB)** remain in `public/images` (including the 2.2 MB `hero-source.png`). Not removed; recommend an owner-approved cleanup.
7. **Trust/E-E-A-T flags**: brand/legal name wording ("Munich Limo Service" vs "HeyDriver GmbH" / "Geschäftsbezeichnung Munich Limo") and the dummy-looking blog field `author: TeamSEOTSS` (not exposed in schema) should be reviewed in the trust phase. No business details were invented or changed.
8. **Pending from earlier phases (unchanged)**: #09 public pricing awaiting approved company prices; legal review of marketing vs AGB wording; ETO iframe English UI; service-page inline "Fahrt anfragen" buttons vs new CTA hierarchy; Oktoberfest 2025 article refresh/review; decision whether to keep `docs/seo/backup/phase3-before/` and `phase4-before/` snapshots before commit.

---

## 12. Final Git status

- Branch: `seo-phase1-audit-fixes`, HEAD `2726835` (no new commits).
- Nothing staged, committed, pushed, merged or deployed.
- Tracked modified files: the 34 Phase 1–3 files (unchanged set) with Phase 4 edits in the 8 source files listed above; `git diff --check` clean.
- Untracked: `docs/seo/` (Phase 1–3 reports, Phase 4 report/evidence, backups), `docs/qa/phase3-before/`, `docs/qa/phase3-after/`, `docs/qa/phase4-after/`.
- Live website, Hostinger settings, DNS and ETO provider were not modified.
