# Phase 6 – Website-side local SEO fixes

Date: 2026-12-31
Branch: `seo-phase1-audit-fixes`
Worktree: `/Users/fatimatahreem432gmail.com/Documents/MunichLimoservice-seo-phase1`

## Summary

Phase 6 checked the website for NAP consistency, contact links, local structured data and local content consistency. The worktree already contained most confirmed fixes from Phases 1–5. One actual inconsistency was found and fixed: blog structured data used a second Organization entity without the shared `#organization` ID.

No Google Business Profile changes, no external directory work, no legal text changes, no new pages, no English pages, no pricing changes, no design changes. Nothing was committed, pushed, merged or deployed.

## Reference business record

- Brand: Munich Limo Service
- Legal company: HeyDriver GmbH
- Address: Carl-Zeiss-Ring 15a, 85737 Ismaning, Germany
- Telephone: +49 89 37049601
- Email: info@munichlimoservice.com
- Website: https://munichlimoservice.com/
- VAT ID: DE310380320

## 1. NAP consistency

Status: VERIFIED (no change needed)

Checked: `lib/business.ts`, footer (`components/ui.tsx`), homepage, contact page, About page, Impressum, all six service pages, `privater-fahrer-munchen`, blog list, all 21 blog articles, metadata (`lib/seo.ts`), sitemap, robots and JSON-LD.

Findings:
- All website references use the confirmed master record: brand "Munich Limo Service", legal entity "HeyDriver GmbH", Carl-Zeiss-Ring 15a, 85737 Ismaning, +49 89 37049601, info@munichlimoservice.com, DE310380320.
- `Guldeinstr. 24 München` is not present in any website source or output. Still NOT REPRODUCED.
- The old phone number `+49 1577 7779110` is not present in any website page, component or blog article. It remains only in non-website files (`README.md`, `.env.example`, legacy test scripts). These files are not website output and were left unchanged.
- WhatsApp uses the confirmed business number: `wa.me/498937049601`. QA already asserts this destination.
- Legal texts in `lib/legal-documents.json` were not changed. Legal wording "handelnd unter der Geschäftsbezeichnung Munich Limo" remains a legal-review item from Phase 5.

## 2. Contact links

Status: VERIFIED (no change needed)

Production HTML spot check on `/`:
- `tel:+498937049601` (3 links)
- `mailto:info@munichlimoservice.com` (3 links)
- `https://wa.me/498937049601?text=...` (4 links)
- `https://www.google.com/maps/place/?q=place_id:ChIJBePyaD1znkcR4upqlRtUG0Y` (2 links)
- `https://www.google.com/maps/dir/?api=1&destination=Carl-Zeiss-Ring%2015a%2C%2085737%20Ismaning%2C%20Deutschland&destination_place_id=ChIJBePyaD1znkcR4upqlRtUG0Y` (1 link)

Other checks:
- Google write-review link uses the same verified place ID.
- Service pages, contact page, About page, blog CTA and booking form all use the same phone, email and WhatsApp values.
- No social media profiles exist in the codebase. No profile URLs were added.
- No new contact details were invented.

## 3. Local structured data

Status: PARTIALLY RESOLVED (one inconsistency fixed)

Verified production homepage `Organization` / `LocalBusiness` node:

```json
{
  "@id": "https://munichlimoservice.com/#organization",
  "name": "Munich Limo Service",
  "legalName": "HeyDriver GmbH",
  "vatID": "DE310380320",
  "telephone": "+498937049601",
  "email": "info@munichlimoservice.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carl-Zeiss-Ring 15a",
    "postalCode": "85737",
    "addressLocality": "Ismaning",
    "addressCountry": "DE"
  },
  "url": "https://munichlimoservice.com",
  "areaServed": { "@type": "City", "name": "München" }
}
```

Consistent entity IDs verified: all six service pages, `privater-fahrer-munchen`, and the shared `Schema` component reference `https://munichlimoservice.com/#organization` as provider.

### Issue fixed: blog Organization entity ID

Problem: Blog list and blog post JSON-LD created separate `Organization` nodes for author and publisher with only `name` and `url`. They did not reference the shared `#organization` entity used by the homepage and service pages.

Before (`app/blog/page.tsx`):
```json
"publisher": { "@type": "Organization", "name": "Munich Limo Service", "url": "https://munichlimoservice.com" }
```

Before (`app/blog/[slug]/page.tsx`):
```json
"author": { "@type": "Organization", "name": "Munich Limo Service", "url": "https://munichlimoservice.com" },
"publisher": { "@type": "Organization", "name": "Munich Limo Service", "url": "https://munichlimoservice.com" }
```

After (both files):
```json
"publisher": { "@type": "Organization", "@id": "https://munichlimoservice.com/#organization", "name": "Munich Limo Service", "url": "https://munichlimoservice.com" }
```

Verified in production HTML for `/blog/wie-funktioniert-die-buchung-eines-limousinenservices/` and `/blog/`.

Not added (deliberate): no `sameAs` profile links, no `AggregateRating`, no coordinates, no opening hours, no service-area expansion, no credentials. The Google Business Profile is the only verified external profile, and the existing page links already use its place ID.

## 4. Local content consistency

Status: VERIFIED (no change needed)

- Location wording is consistent: office and service base in Ismaning, near Munich Airport; service area Munich and Bavaria; Munich–Salzburg route page uses München and Salzburg.
- No outdated address, no wrong city, no "Berlin" route text and no old phone number appears in website content.
- Homepage, contact page, About page and service pages match the master record.
- About page provider section uses the legal company and contact details.
- No content rewriting, no added keywords and no design changes were made.

## 5. Validation

- `npm run typecheck` (`npx tsc --noEmit`): PASS (exit 0).
- Staging build (`SITE_READY=false npm run build`): PASS (exit 0).
- Staging QA (`QA_URL=http://127.0.0.1:3001 npm run qa`): PASS.
  - "PASS: 43 canonical pages (preview-noindex-gated), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404."
- Production-index build (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build`): PASS (exit 0).
- Production-index QA (`QA_URL=http://127.0.0.1:3002 npm run qa`): PASS.
  - "PASS: 43 canonical pages (production-index), 21 blog posts, 176 redirects (301 + final 200), 43 internal links/291 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404."
- Production spot checks:
  - Sitemap: 40 URLs.
  - Robots: `Allow: /`, `Disallow: /api/`, `Disallow: /admin/`, sitemap present.
  - `/impressum/`: `noindex, follow`, canonical `https://munichlimoservice.com/impressum/`.
  - Contact page renders HeyDriver GmbH address, `tel:+498937049601` and `wa.me/498937049601`.
  - About page renders "Anbieter ist die HeyDriver GmbH mit Sitz in Ismaning", phone and email links.
- `git diff --check`: PASS (exit 0, no whitespace errors).

Preserved:
- 43 canonical pages
- 21 blog articles
- 176 permanent redirects
- 40 production sitemap URLs
- Staging noindex configuration
- Existing booking functionality and responsive layouts

## 6. Modified files in Phase 6

- `app/blog/page.tsx` – added shared `#organization` ID to Blog publisher.
- `app/blog/[slug]/page.tsx` – added shared `#organization` ID to BlogPosting author and publisher.
- `docs/seo/phase6-local-seo-fixes.md` – this report.

Both source files were already modified in earlier phases. No new tracked files were added.

## 7. Final Git status

- Branch: `seo-phase1-audit-fixes`
- No commits, pushes, merges or deploys.
- 37 modified tracked files (Phases 1–6), including the two blog files changed in Phase 6.
- Untracked: `docs/qa/phase3-before/`, `docs/qa/phase3-after/`, `docs/qa/phase4-after/`, `docs/qa/phase5-after/`, `docs/seo/` (includes this report).
- Generated files restored after builds and QA: `AGENTS.md`, `next-env.d.ts`, `docs/qa`.

## Open items (unchanged, not in Phase 6 scope)

Owner confirmation:
- Founding year and history; team, chauffeurs, qualifications and languages.
- PBefG permit and insurance.
- Fleet capacities, equipment and actual models; real photos.
- Hosting AVV and email/WhatsApp destination configuration.
- Live Google review re-verification.

Legal review:
- Privacy policy corrections and processor/retention list.
- Brand wording "Munich Limo" vs "Munich Limo Service" in legal texts.

Earlier open items: pricing (#09), production environment variables, ETO English UI, service-page inline CTAs, Oktoberfest 2025 article, CrUX/INP.

## Local preview URLs

- Staging: `http://127.0.0.1:3001/` (`SITE_READY=false npm run build && npx next start -p 3001`)
- Production-index: `http://127.0.0.1:3002/` (`SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build && npx next start -p 3002`)
