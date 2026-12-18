# Privater Fahrer München · recommendation and prepared activation patch

Date: 18 December 2026
Status: redirect `/privater-fahrer-munchen/` → `/limousine-mieten-munchen/` (HTTP 301) is **still active**. The patch below is prepared and checked, but **not applied**.

## Content and search intent review

`app/privater-fahrer-munchen/page.tsx`, `copy.ts` and `private.module.css` are implemented (hero, intro, plans, comfort, vehicle, services, FAQ, BookingForm, BookingQuick, GoogleReviews, WebPage/Service/Breadcrumb JSON-LD, metadata).

- **Private driver intent:** "Privater Fahrer München" targets a visitor who wants a personal chauffeur for appointments, hotel pickup, family outings, shopping/multiple stops, and asks "how does a private driver differ from a rental car?". The page's copy, H1 ("Privater Fahrer München – Ihr Schlüssel zu erstklassigem Komfort"), FAQ and enquiry composition answer that intent.
- **Rental page intent:** `/limousine-mieten-munchen/` targets "Limousine mieten München": vehicle/class choice, occasions, rental framing, fleet and pricing. Keeping both pages is justified by distinct search intent, but only after the private page's claims and copy are approved (the page contains legacy-style claims such as "mehr als zehn Jahre", "luxuriöse Fahrzeuge" and fixed-price wording that need owner confirmation).
- Recommendation: **activate the private page as its own indexable canonical after approval; keep the 301 until cutover approval.** Do not retarget private-driver traffic permanently to the rental page in the long term. Until then, keep the current 301 (verified 174/174 redirects in QA).

## Prepared patch (not applied)

File: `private-driver-activation.patch` in this folder.
`git apply --check docs/migration/reports/prelaunch-audit/private-driver-activation.patch` → **exit 0** (clean apply against current files).

The patch changes:

1. `lib/redirects.ts`: remove only `{source:"/privater-fahrer-munchen/", destination:"/limousine-mieten-munchen/", statusCode:301}` → 173 redirects remain.
2. `app/sitemap.ts`: add `/privater-fahrer-munchen/` to sitemap paths → 43 indexable URLs when the existing `SITE_READY`/site-URL gate is on.
3. `components/ui.tsx`: add "Privater Fahrer" to the header Services menu (also feeds mobile menu) and to the footer "ENTDECKEN" column.
4. `app/page.tsx`: link the existing phrase "privater Fahrer in München" in the private-chauffeur paragraph to `/privater-fahrer-munchen/` (no copy rewrite).
5. `scripts/qa.mjs`: update inventory to 46 canonical routes / 43 indexable routes, expect 173 redirects, remove the private 301 assertion, add the private route to sitemap-required and Service JSON-LD checks, and expect 13 mobile menu links.

The patch does not change page copy, images, metadata or JSON-LD. Before cutover, also:

- Confirm copy claims and the FAQ with the client; confirm image rights for `service-hotel.webp` and `gallery-first-class-interior.webp`.
- Review `app/privater-fahrer-munchen/page.tsx` metadata gating: it uses hard-coded production origin for canonical/OG/schema and gates `robots` on `business.siteUrl === origin && SITE_READY === 'true'`. Confirm this matches the other pages' gate before indexation.
- Expect cached 301 responses at browsers/CDNs after cutover; verify a fresh HTTP 200, self-canonical, `index, follow`, sitemap entry, header/mobile/footer links, breadcrumb and QA in a staging build first.
- After approval, apply the patch, rebuild, rerun typecheck/build/QA (with `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` in a controlled check), and confirm Google re-crawls the URL.

## Current verification

- `/privater-fahrer-munchen/` returns HTTP 301 to `/limousine-mieten-munchen/` (final 200); no other change was made.
- The private route is not in the header, footer, sitemap or indexable page list today.
