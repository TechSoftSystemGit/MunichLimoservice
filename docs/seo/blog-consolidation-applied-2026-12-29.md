# Blog consolidation applied

Date: 2026-12-29
Branch / worktree: `seo-phase1-audit-fixes` (`MunichLimoservice-seo-phase1`)
Approval: both merges approved by the project owner before this implementation.
Backup: `docs/seo/backup/blog-posts-before-consolidation-2026-12-29.json` (full pre-merge `lib/blog-posts.json`).

## Merged articles

| Retired URL | Retained URL | Result |
| --- | --- | --- |
| `/blog/chauffeur-auf-stundenbasis/` | `/blog/chauffeur-stundenbuchung/` | 301 direct to retained article |
| `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` | 301 direct to retained article |

## Content preserved from the retired articles

`chauffeur-auf-stundenbasis` → `chauffeur-stundenbuchung`:

- When hourly booking is worthwhile: many appointments in one day, accompanying guests, leaving luggage and documents in the car, saving time and staying flexible, celebrations and events.
- When it is not worthwhile: a single trip, or a long appointment with the car standing idle.
- What to clarify before booking: minimum duration, price per extra hour, service area, trips outside the city, number of passengers.
- Decision questions (number of stops, end time, luggage, guests who need help).
- Planning tip: send addresses and times in advance.

Duplicates removed: general "what is an hourly booking" explanation, the restaurant-table analogy, repeated cost and waiting-time explanations, the duplicated closing section.

`top-5-anlasse` → `fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen`:

- Abibälle and school graduation celebrations: safe travel for groups, V-Class space, arrival as part of the event, tips on parents, decorations and early booking.
- City tours in Munich: Marienplatz, Englischer Garten, Schloss Nymphenburg, no parking or navigation, photo stops, café/restaurant stop.
- Planning tips for weddings, company events, anniversaries, Abibälle and city tours.

Duplicates removed: repeated "luxury and glamour" intro, generic advantages repeated for every occasion, promotional closing paragraph.

## Resulting inventory and metadata

- Blog articles: 23 → 21.
- Canonical routes: 45 → 43.
- Indexable routes and production sitemap: 40 URLs (21 posts, blog archive and 2 pagination pages, services, fleet, about, contact, booking).
- Permanent redirects: 174 → 176.
- Publication dates preserved: `chauffeur-stundenbuchung` 2026-12-09, `fur-welche-anlasse-...` 2026-11-30.
- Modification dates: both retained articles set to 2026-12-29T12:00:00.
- Retained metadata and self-referencing canonicals unchanged; titles/H1 of the retained occasions article unchanged.
- BlogPosting + BreadcrumbList on all 21 articles; no FAQPage markup added.
- `lib/blog.ts` service-link mappings for the retired slugs removed.

## Redirect rules

```js
{source:"/chauffeur-auf-stundenbasis/",destination:"/blog/chauffeur-stundenbuchung/",statusCode:301},
{source:"/blog/chauffeur-auf-stundenbasis/",destination:"/blog/chauffeur-stundenbuchung/",statusCode:301},
{source:"/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/",destination:"/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/",statusCode:301},
{source:"/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/",destination:"/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/",statusCode:301},
```

The two legacy rules now point to the final destination. No redirect source is also a destination (no chain, no loop).

## Verification

- All four redirect sources: HTTP 301 with the correct single-hop Location; both destinations HTTP 200.
- 21 articles: one H1, unique title, unique description, self-canonical, BlogPosting + BreadcrumbList.
- Blog archive pages 1–3: 21 posts, no retired URLs, no retired links in related articles.
- Internal links on both merged articles and the archive: all anchors HTTP 200, no redirects.
- Production-config sitemap (`SITE_READY=true`): 40 URLs, 21 `lastmod` entries, no retired URLs.
- Staging preview: `noindex, follow` on all articles; no sitemap in robots; empty sitemap.
- `npm run typecheck`, `npm run build`, `npm run qa`, `git diff --check`: pass.
- Visual check in the local browser at 1440×1000 and 390×844 for both merged articles and the blog archive: no horizontal scrolling, TOC includes the new sections, new sections and lists render correctly, archive shows 21 posts and 3 pages.
