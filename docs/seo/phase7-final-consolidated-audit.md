# Phase 7 – Final Consolidated Website Audit and Release Preparation

Date: 2027-01-01
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`
HEAD: `2726835` (no new commits)
State: local and uncommitted. Nothing was staged, committed, pushed, merged or deployed. Live website, Hostinger, DNS and ETO were not changed.

Scope: final read-only verification of Phases 1–6 and release preparation. No new pages, no design changes, no legal text changes, no invented prices or business data. No code change was needed in Phase 7.

---

## 1. Summary of fixes across Phases 1–6

| Phase | Report | Main outcome |
|---|---|---|
| 1 | `phase1-audit-2026-12-29.md` | Metadata for 19 pages, homepage repetition reduced, hourly-page phone corrected, German blog meta descriptions, per-post internal links, cannibalisation analysis and consolidation map |
| 2 | `phase2-content-fixes-2026-12-29.md` | AGB-aligned pricing/waiting wording, 6 English articles translated, German UI labels, homepage editorial trimmed (−36 %), approved blog consolidations applied (23 → 21 posts, redirects 174 → 176) |
| 3 | `phase3-ux-conversion-fixes-2026-12-30.md` | Homepage restructured (17 → 12 blocks, −17 % height), booking CTA hierarchy, progressive enquiry form (14 → 10 visible controls), ETO fallback, airport hero link, accessibility checks |
| 4 | `phase4-technical-seo-performance-2026-12-30.md` | Real blog image dimensions, `preload`/`fetchPriority`, deferred homepage ETO iframe (86 → 15 requests, JS −83.6 %), verified indexing/robots/sitemap/176 redirects/schema |
| 5 | `phase5-trust-eeat-fixes-2026-12-30.md` | Unsupported claims removed/softened, VAT ID + legal name in JSON-LD, About provider section, fleet capacities flagged for owner |
| 6 | `phase6-local-seo-fixes.md` | NAP/contact links/content verified; blog Organization author/publisher now reference shared `#organization` `@id` |

Cumulative outcomes preserved: 43 canonical pages (40 indexable + 3 legal noindex), 21 blog articles, 176 permanent redirects, 40 production sitemap URLs, staging noindex, booking functionality, existing design and responsive layouts.

---

## 2. Original audit issue numbers and current status

| # | Finding | Status |
|---|---|---|
| #01 | Keyword cannibalisation | RESOLVED for approved scope — approved blog consolidations applied and redirected; no article deleted beyond approved merges. Residual monitoring needs Search Console data. |
| #02 | Keyword stuffing and repetition | PARTIALLY RESOLVED — major exact-match repetition and duplicate paragraph removed; remaining wording is normal service copy. |
| #03 | Meta titles and descriptions | RESOLVED — all 43 routes have unique title, unique description, one H1 and production canonical. |
| #04 | English SEO architecture | AWAITING OWNER APPROVAL — analysis only; no English pages or hreflang created. |
| #05 | Missing SEO landing pages | AWAITING OWNER BUSINESS DATA — opportunity map only; no new pages. |
| #06 | Internal linking | RESOLVED — per-post and contextual service links; QA finds 43 internal link targets / 291 fragments, 0 broken, 0 pointing to redirects. |
| #07 | AGB check, multiple-stop FAQ, pricing claims | RESOLVED. |
| #08 | Waiting-time and flight-delay facts vs AGB | RESOLVED. |
| #09 | Public pricing | AWAITING OWNER CONFIRMATION — no prices invented. |
| #10 | Homepage editorial refinement | RESOLVED. |
| #11 | Six English blog articles translated; all 21 reviewed | RESOLVED. |
| #12 | German interface labels | RESOLVED (ETO iframe UI itself stays English; external provider). |
| #13 | Homepage structure and length | RESOLVED. |
| #14 | Booking CTA hierarchy | RESOLVED; service-page inline CTA labels remain an owner decision. |
| #15 | Enquiry form usability | RESOLVED. |
| #16 | Airport transfer hero link | RESOLVED. |
| #17 | Accessibility and mobile experience | RESOLVED by automated checks (axe 0 violations on all 43 routes, 9 widths, no overflow). |
| #18 | Performance and Core Web Vitals | PARTIALLY RESOLVED — strong lab results (see §7); no field/CrUX data, INP not verified. |
| #19 | Indexing, robots, sitemap, structured data | RESOLVED in code/config; production indexability depends on build-time environment variables at Hostinger (owner action). |
| #20 | Legacy redirects | VERIFIED — 176/176 return 301 with final 200, 0 chains, 0 loops, 0 duplicates. |
| #21 | Metadata and technical SEO protection | RESOLVED — preserved and re-verified. |
| #22 | Privacy policy and third-party disclosures | REQUIRES LEGAL REVIEW — legal texts not modified. |
| #23 | Company identity and NAP | PARTIALLY RESOLVED — master record consistent on website; `Guldeinstr. 24` NOT REPRODUCED; legal brand wording requires legal review. |
| #24 | Fleet accuracy | PARTIALLY RESOLVED — owner confirmation pending for models, capacities, equipment, photos. |
| #25 | Credibility and About page | PARTIALLY RESOLVED — verified provider section added; history/team/permit/insurance claims need owner confirmation. |
| #26 | Unsupported marketing claims | RESOLVED for listed claims; generic service wording kept intentionally. |
| #27 | Google reviews | PARTIALLY RESOLVED — static snapshot matches live site; no review schema emitted; live re-verification by owner pending. |

No previously resolved issue returned. Regression scan of source and content found:
- No `Guldeinstr` and no old phone number `+49 1577 7779110` in website source or content.
- No `10+ Jahre`, `über zehn Jahre`, `garantiert`, `Quintessentially`, royal/parliament claims.
- No `AggregateRating`, `sameAs` or `openingHours` in structured data.
- Legal phrase "handelnd unter der Geschäftsbezeichnung Munich Limo" still present in `lib/legal-documents.json` (intentional, legal review).
- Old number remains only in non-website files: `README.md` line 36 and `.env.example` line 21. These are not website output and were left unchanged.

---

## 3. Reproduced regressions

None. No defect required a fix in Phase 7.

New observations (not regressions, no change made):
1. **`npm audit` dev-only finding:** 1 high severity advisory for transitive `ws` (via `lighthouse` → `puppeteer-core`, devDependencies only). `npm audit --omit=dev` reports 0 vulnerabilities. No `npm audit fix` run because it would change the lockfile and is not a production dependency.
2. **Staging canonical on 6 service pages:** with `SITE_READY=false`, all 43 pages are `noindex, follow` and the sitemap is empty, but the six service pages still output the canonical `https://munichlimoservice.com/...` because their page metadata uses the fixed production origin. This is existing behavior from Phase 1, does not expose the staging host, and QA passes. Left unchanged.
3. **Lighthouse accessibility 97 on `/fuhrpark/`:** caused by text fading during the fleet carousel transition (transient opacity change). In steady state the text contrast is about 5.4:1 and QA axe reports 0 violations. Left unchanged.
4. **Node 22 runtime not available on this machine:** local Node is v26.15.0. `package.json` engines is `>=22`, `@types/node` is v22, `README.md` documents Node 22 LTS. Node 22 compatibility could not be executed directly here.

---

## 4. SEO verification (production-index build)

Custom crawl of all 43 canonical routes against `http://127.0.0.1:3002`:
- HTTP 200: 43/43.
- Unique meta title: 43/43. Unique meta description: 43/43.
- One `<h1>`: 43/43.
- Canonical: 40/40 indexable routes exactly `https://munichlimoservice.com<route>`.
- Robots meta: 40/40 indexable routes `index, follow`; 3/3 legal routes (`/impressum/`, `/datenschutz/`, `/agb/`) `noindex, follow`.
- JSON-LD: all blocks parse as valid JSON on all 43 routes; no issues.
- GSC verification `XmQEqfZUVzbninJQTMLn4uRhmQroxLkUc2kCNScd6b4` present on 43/43 pages.
- Internal links: QA 43 targets / 291 fragments, 0 broken, 0 to redirects; no orphan canonical pages found (all reachable; sitemap contains all 40 indexable routes).
- 404: `/does-not-exist/` returns 404; blog/fleet nested 404 checked by QA.
- Cannibalisation/language/content: approved consolidations preserved (21 posts); German pages and metadata; master NAP/company record consistent.
- Production sitemap: exactly 40 URLs, all `https://munichlimoservice.com`, no legal/noindex/redirect/API/staging URLs.
- `robots.txt`: `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`, `Sitemap: https://munichlimoservice.com/sitemap.xml`.
- No staging, Hostinger, localhost or 127.0.0.1 in HTML or JSON-LD.
- Blog list and blog post JSON-LD contain shared `#organization` `@id` (Phase 6 fix preserved).
- Homepage inline check: HeyDriver GmbH, DE310380320, Carl-Zeiss-Ring 15a, +498937049601, info@munichlimoservice.com, wa.me/498937049601 all present.

---

## 5. Technical verification

- Canonical pages: 43 (build route output and QA).
- Blog articles: 21 (`lib/blog-posts.json`).
- Redirects: 176 in `lib/redirects.mjs`; 0 chains, 0 self-redirects, 0 non-301, 0 duplicate sources; HTTP check 176/176 `301` with final `200`.
- Production sitemap: 40 URLs.
- Staging (`SITE_READY=false`): build exit 0; 43/43 pages `noindex, follow`; sitemap 0 URLs (empty); `robots.txt` has no `Sitemap:` line; no canonical on 37 pages; 6 service pages keep production canonical (see §3.2).
- Production-index (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`): build exit 0; 40 indexable + 3 legal noindex; sitemap 40; robots with sitemap.
- Hostinger-compatible build: `npm run build` = `next build --webpack`; `next.config.mjs`; exit 0 in both configurations.
- Node.js: `engines.node >=22`; local run on Node v26.15.0 (Node 22 not installed here, see §3.4).
- Credentials/exposure: no `.env` file; only `.env.example` with empty values. No secret-like values in source; `.next/static` scan for server-only env names returned no matches. `backup` tarballs contain only `.env.example` (no real secrets). Server-only env vars are not referenced by client components.

---

## 6. Functional and visual verification

Production-index build, 15 representative pages (home, six service pages, fleet overview, first-class detail, blog archive, 2 blog posts, About, Contact, Book-online) × 3 widths (1440, 768, 390) = 45 checks:
- No horizontal overflow, no page errors, one H1, header and footer present on all.
- Contact links render: `tel:`, `mailto:`, `wa.me` links present; primary `/book-online/` CTA present on all; legal pages checked separately.
- Fleet page: real tab radio/button group, keyboard handled (QA), FAQ `details` present.
- Blog archive and posts: 21 posts, featured images, reviews/CTA, related posts present.
- Booking: booking stage/iframe present on home and `/book-online/`; consent gate and fallback verified by QA (provider iframe resizes; blocked-provider fallback tested in Phase 4; no real enquiry sent).
- Mobile menu at 390 px: opens and shows 5 visible `/book-online/` links; language selector opens with 8 languages; `?klasse=` prefill, FAQ accordion, fleet tabs, form conditional fields and validation tested by `scripts/qa.mjs`.
- Screenshots saved: `docs/qa/phase7-after/*.png` (45 route/width screenshots + `home-mobile-menu-390.png`) and `docs/qa/phase7-after/summary.json`.
- Visual inspection: selected screenshots were viewed (home desktop/mobile, airport mobile, booking mobile, blog desktop, fleet tablet, mobile menu). Design, typography, spacing, header and footer are preserved as approved. Not reviewed in an interactive human session on a physical device; automated checks and screenshots used.

---

## 7. Performance and security

Lighthouse 13.5 on the local production-index build (`http://127.0.0.1:3002`), single run per page/form. Raw data: `docs/seo/phase7-lighthouse-summary-2027-01-01.json`. TBT is a lab proxy and is **not** INP.

| Page | Form | Perf | A11y | Best Prac. | SEO | LCP ms | CLS | TBT ms | FCP ms |
|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 98 | 100 | 100 | 100 | 2405 | 0 | 45 | 1014 |
| `/` | desktop | 100 | 100 | 100 | 100 | 568 | 0 | 0 | 281 |
| `/limousinenservice-flughafen-munchen/` | mobile | 98 | 100 | 100 | 100 | 2424 | 0 | 18 | 1009 |
| `/limousinenservice-flughafen-munchen/` | desktop | 100 | 100 | 100 | 100 | 557 | 0 | 0 | 267 |
| `/fuhrpark/` | mobile | 99 | 97* | 100 | 100 | 2184 | 0 | 12 | 814 |
| `/fuhrpark/` | desktop | 100 | 97* | 100 | 100 | 503 | 0 | 0 | 222 |
| `/blog/chauffeur-kosten-pro-stunde/` | mobile | 98 | 100 | 100 | 100 | 2337 | 0 | 72 | 1065 |
| `/blog/chauffeur-kosten-pro-stunde/` | desktop | 100 | 100 | 100 | 100 | 584 | 0 | 0 | 278 |
| `/book-online/` | mobile | 99 | 100 | 100 | 100 | 2044 | 0 | 30 | 800 |
| `/book-online/` | desktop | 100 | 100 | 100 | 100 | 479 | 0 | 0 | 221 |
| `/kontakt/` | mobile | 98 | 100 | 100 | 100 | 2202 | 0 | 115 | 934 |
| `/kontakt/` | desktop | 100 | 100 | 100 | 100 | 503 | 0 | 0 | 226 |

\* Transient carousel fade contrast (see §3.3); steady-state contrast passes and axe reports 0 violations.

- Mobile LCP: 2044–2424 ms; desktop LCP: 479–584 ms; CLS 0 on all runs; mobile TBT 12–115 ms (lab proxy, not INP).
- Security: no secrets in client bundle; API GET exposes only capability flags (Phase 4); no `.env` in repository or ZIP.
- `npm audit`: 1 high severity (dev-only transitive `ws`), `npm audit --omit=dev`: 0 vulnerabilities.

---

## 8. Complete test results

| Check | Result |
|---|---|
| `npm run typecheck` (`tsc --noEmit`) | PASS (exit 0) |
| Staging build `SITE_READY=false npm run build` | PASS (exit 0) |
| Staging QA `QA_URL=http://127.0.0.1:3001 npm run qa` | PASS — "43 canonical pages (preview-noindex-gated), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404" |
| Production-index build `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build` | PASS (exit 0) |
| Production-index QA `QA_URL=http://127.0.0.1:3002 npm run qa` | PASS — "43 canonical pages (production-index), 21 blog posts, 176 redirects, 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404" |
| Custom production crawl (43 routes) | PASS — 0 issues |
| Staging config check (43 pages, sitemap, robots) | PASS — all noindex, empty sitemap, no sitemap line |
| Lighthouse production (6 pages × mobile/desktop) | See §7 |
| Visual/responsive screenshots (15 pages × 3 widths) | PASS — 0 overflow, 0 page errors |
| `npm audit` | 1 high dev-only (`ws`); prod dependencies 0 |
| `git diff --check` | PASS (exit 0) |

---

## 9. Remaining owner and legal confirmations

Owner confirmation:
- Founding year, company history, team, chauffeurs, qualifications and languages.
- PBefG permit/licence and insurance.
- Fleet capacities, equipment, actual models and real vehicle/chauffeur photos.
- Hosting AVV and email/WhatsApp destination configuration.
- Live Google review re-verification.
- Public pricing list (#09) and approval to publish.
- Production Hostinger environment: `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` must be set at build time.
- Decisions: English architecture (#04), new landing pages (#05), service-page inline CTA wording, Oktoberfest 2025 article refresher, Berlin legacy redirect destinations, removal of 31 unused legacy images (3.84 MB).

Legal review:
- Privacy policy corrections (cookie line, payment providers, processor/retention list, CMP/Ads/Consent Mode claims).
- Brand wording "Munich Limo" vs "Munich Limo Service" in legal texts.

---

## 10. Git change classification and recommended commit list

Total changed files: 37 modified tracked + 157 untracked = 194 (GitHub Desktop's earlier count of 144 predates the Phase 7 screenshots and some report/backup files).

### A. Required website source files (36, commit)

```
app/[slug]/page.tsx
app/blog/BlogArchive.tsx
app/blog/[slug]/page.tsx
app/blog/page.tsx
app/business-chauffeur-munchen/copy.ts
app/business-chauffeur-munchen/page.tsx
app/chauffeurservice-stundenweise-munchen/copy.ts
app/chauffeurservice-stundenweise-munchen/page.tsx
app/event-chauffeur-munchen/copy.ts
app/event-chauffeur-munchen/page.tsx
app/fuhrpark/[vehicle]/page.tsx
app/globals.css
app/limousine-mieten-munchen/copy.ts
app/limousine-mieten-munchen/page.tsx
app/limousinenservice-flughafen-munchen/copy.ts
app/limousinenservice-flughafen-munchen/page.tsx
app/limousinenservice-munchen-salzburg/copy.ts
app/limousinenservice-munchen-salzburg/page.tsx
app/page.tsx
app/privater-fahrer-munchen/copy.ts
components/BookingEmbed.tsx
components/BookingForm.tsx
components/BookingQuick.tsx
components/FleetGallery.tsx
components/FleetTabs.tsx
components/Hero.tsx
components/HeroCars.tsx
components/OtherFleet.tsx
components/OtherServices.tsx
components/PageIntro.tsx
components/ServicesMenu.tsx
components/StickyHeader.tsx
components/ui.tsx
lib/blog-posts.json
lib/blog.ts
lib/redirects.mjs
```

### B. Required configuration and test files (1, commit)

```
scripts/qa.mjs
```

### C. Audit documentation (15, recommended to commit)

```
docs/seo/blog-cannibalisation-2026-12-29.md
docs/seo/blog-consolidation-applied-2026-12-29.md
docs/seo/blog-consolidation-draft-2026-12-29.md
docs/seo/phase1-audit-2026-12-29.md
docs/seo/phase2-content-fixes-2026-12-29.md
docs/seo/phase3-ux-conversion-fixes-2026-12-30.md
docs/seo/phase4-eto-verification-2026-12-30.json
docs/seo/phase4-lcp-elements-2026-12-30.json
docs/seo/phase4-lighthouse-summary-2026-12-30.json
docs/seo/phase4-production-verification-2026-12-30.json
docs/seo/phase4-technical-seo-performance-2026-12-30.md
docs/seo/phase5-trust-eeat-fixes-2026-12-30.md
docs/seo/phase6-local-seo-fixes.md
docs/seo/phase7-lighthouse-summary-2027-01-01.json
docs/seo/phase7-final-consolidated-audit.md
```

### D. QA screenshots and backup files (142, keep locally, do not commit)

```
docs/qa/phase3-before/* (8)
docs/qa/phase3-after/* (30)
docs/qa/phase4-after/* (6)
docs/qa/phase5-after/* (44)
docs/qa/phase7-after/* (47: 45 screenshots + home-mobile-menu-390.png + summary.json)
docs/seo/backup/blog-posts-before-consolidation-2026-12-29.json
docs/seo/backup/phase3-before/phase2-complete.patch
docs/seo/backup/phase3-before/source-snapshot.tar.gz
docs/seo/backup/phase4-before/phase3-complete.patch
docs/seo/backup/phase4-before/source-snapshot.tar.gz
docs/seo/backup/phase5-before/phase4-complete.patch
docs/seo/backup/phase5-before/source-snapshot.tar.gz
```

All audit evidence and backups are preserved locally (about 205 MB in `docs/seo/`, 52 MB in `docs/qa/`). Do not delete.

### E. Generated or unrelated files (0 in current status)

`AGENTS.md`, `next-env.d.ts`, tracked `docs/qa/*` and `tsconfig.tsbuildinfo` were restored/ignored after builds and QA. They are not in the change set.

### F. Sensitive files that must never be committed (none present)

No `.env`, no credentials, no private keys in the working tree. `.gitignore` already excludes `.env*` (except `.env.example`), `node_modules`, `.next`, logs and test output. `.env.example` contains only variable names/templates and is unchanged.

### Recommended exact commit set

The 36 source files in A + `scripts/qa.mjs` (B) + the 15 documentation files in C = **52 files**. Exclude all of D. No E or F files exist.

*Do not stage, commit, delete or discard anything until the owner approves.*

---

## 11. Hostinger staging deployment ZIP instructions

Create a clean ZIP from the worktree without uploading or deploying:

```sh
cd ~/Documents/MunichLimoservice-seo-phase1
git diff --check
rm -rf /tmp/mls-release && mkdir -p /tmp/mls-release
rsync -a --exclude node_modules --exclude .next --exclude .git \
  --exclude '.env' --exclude '.env.*' --exclude '!.env.example' \
  --exclude docs --exclude scripts --exclude '*.log' --exclude '*.tsbuildinfo' \
  --exclude '.tools' --exclude 'test-results' --exclude 'playwright-report' --exclude '.data' \
  --exclude '.DS_Store' \
  ./ /tmp/mls-release/
cd /tmp/mls-release
zip -qr ~/Documents/munichlimo-phase7-staging.zip . -x 'node_modules/*' '.next/*' '.git/*'
```

Included: `app/`, `components/`, `lib/`, `public/` (all images incl. OG images and `favicon.svg`), `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json`, `next-env.d.ts`, `.gitignore`, `.env.example`, `README.md`, `MIGRATION_PROGRESS.md`.

Excluded on purpose: `node_modules/`, `.next/`, `.git/`, real `.env` files, `docs/` (reports, QA screenshots, backups), `scripts/` (QA/dev scripts, not needed to build or run), logs, temp files, OS files, `tsconfig.tsbuildinfo`.

Hostinger staging setup:
1. Upload/extract the ZIP into the Node.js app directory.
2. Use Node.js 22.x.
3. Install with `npm ci` (or let Hostinger run it), then build with `npm run build` (`next build --webpack`).
4. Set staging environment variables: `SITE_READY=false` (no `NEXT_PUBLIC_SITE_URL`, or keep the staging value empty). This keeps every page `noindex, follow`, the sitemap empty and `robots.txt` without a sitemap line.
5. Configure the booking API secrets only in Hostinger's environment panel, never in the ZIP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `RESEND_API_KEY`, `BOOKING_EMAIL_FROM`, `BOOKING_EMAIL_TO`, `TWILIO_*`, `BOOKING_RECEIPTS_DIR`, `BOOKING_TRUST_PROXY`.
6. Start the app, then verify the staging URL `https://civil-mediumorchid-wren-76.hostingersite.com/`: all pages `noindex`, empty sitemap, no staging host in canonicals, booking consent placeholder, `/api/booking/` returns only flags.

---

## 12. Production release checklist (after staging approval)

1. Owner confirms open content/legal items (§9) or accepts postponing them.
2. Legal review of privacy policy and brand wording completed (separate task).
3. Set production build-time environment variables: `SITE_READY=true` and `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com`. Set booking API secrets in the hosting panel.
4. Build with Node 22.x: `npm ci && npm run build` (`next build --webpack`).
5. After deploy check on `https://munichlimoservice.com/`:
   - 43 routes return 200; 40 indexable are `index, follow`; 3 legal pages `noindex, follow`.
   - Canonicals are `https://munichlimoservice.com/...`.
   - `robots.txt` has `Sitemap: https://munichlimoservice.com/sitemap.xml`; sitemap has 40 URLs.
   - GSC verification meta tag present on all pages.
   - 176 legacy redirects return 301 and final 200; no chains.
   - Homepage, contact, About, Impressum show HeyDriver GmbH, Carl-Zeiss-Ring 15a, 85737 Ismaning, +49 89 37049601, info@munichlimoservice.com, VAT DE310380320.
   - JSON-LD valid including shared `#organization` `@id`.
   - ETO embed loads after consent on `/book-online/` and after reaching the booking section on the homepage; fallback panel works.
   - Booking form validation, consent checkbox and `/api/booking/` flags work (no real enquiry during tests).
6. Search Console: submit sitemap, check indexing and no coverage errors; monitor Core Web Vitals field data.
7. Keep a rollback copy of the previous deployment.

---

## 13. Local preview instructions

```sh
# Staging configuration (noindex, empty sitemap)
cd ~/Documents/MunichLimoservice-seo-phase1
SITE_READY=false npm run build && npx next start -p 3001
# http://127.0.0.1:3001/

# Production-index configuration (local test only)
SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build && npx next start -p 3002
# http://127.0.0.1:3002/
```

After builds/QA, restore generated files: `git checkout -- AGENTS.md next-env.d.ts docs/qa`.

---

## 14. Final Git status

- Branch: `seo-phase1-audit-fixes`, HEAD `2726835`, no new commits.
- Modified tracked: 37 (36 source files + `scripts/qa.mjs`).
- Untracked: 157 files — `docs/seo/` (22 files: 15 audit docs/evidence + 7 backup files) and `docs/qa/phase3-before`, `phase3-after`, `phase4-after`, `phase5-after`, `phase7-after` (135 screenshots/data files).
- No staged, committed, pushed, merged or deployed changes. No files deleted or discarded.
- `git diff --check`: clean.
- Live website, Hostinger, DNS, ETO and legal documents were not modified.

---

## 15. Recommendation

**GO for Hostinger staging deployment** using the staging configuration in §11 (`SITE_READY=false`). All builds and QA pass in both configurations, no regressions were found, and no new source changes were needed in Phase 7.

**NO-GO for production deployment** until: production build-time environment variables are confirmed, legal review items are closed, required owner confirmations (legal/privacy, claims, fleet, pricing) are resolved, and the staging deployment has been checked at `https://civil-mediumorchid-wren-76.hostingersite.com/`.

Stop here and wait for owner approval before any commit, ZIP upload or deployment.
