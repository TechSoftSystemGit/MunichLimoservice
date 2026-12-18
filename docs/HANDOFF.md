# MRD Drive handoff

The later reference-led visual redesign and its current validation are documented in [REDESIGN.md](REDESIGN.md). The page architecture, business facts and release checklist below still apply; original design descriptions and baseline Lighthouse measurements are superseded by that document.

## Scope and release status

Complete local Next.js implementation, prepared for GitHub → Hostinger Node. Production release remains dependent on verified business and legal data. Services are enquiry options, subject to confirmation of suitability and availability. There are no fabricated prices, ratings, client logos, years of operation, capacity figures or vehicle ownership statements.

## Page architecture and keyword mapping

The homepage owns the broad Berlin limousine-service intent. The separate limousine page concentrates on vehicles and occasions; the general chauffeur page owns itinerary planning, while hourly and business pages address narrower needs. This is qualitative intent mapping based on a live German search review on 21 October 2026, not paid keyword-volume research. No search-volume or ranking claims are made.

| URL | Primary intent | Supporting topics |
|---|---|---|
| `/` | Limousinenservice Berlin | Chauffeur Berlin, Fahrservice, premium transfer |
| `/limousinenservice-berlin/` | Limousine mit Fahrer Berlin | private occasions, vehicle preference |
| `/chauffeurservice-berlin/` | Chauffeurservice Berlin | private chauffeur, individual itineraries |
| `/flughafentransfer-berlin/` | Flughafentransfer Berlin BER | pickup, drop-off, families, luggage, hotels |
| `/chauffeur-stundenweise-berlin/` | Chauffeur stundenweise Berlin | meetings, shopping, stops, waiting requirements |
| `/business-chauffeur-berlin/` | Business Chauffeur Berlin | executives, guests, office-to-office |
| `/city-to-city-transfer-berlin/` | City to City Transfer Berlin | long-distance, Hamburg, Leipzig, Dresden, Potsdam examples |
| `/vip-event-transfer-berlin/` | VIP Transfer Berlin | events, guest arrival, return planning |
| `/roadshow-chauffeur-berlin/` | Roadshow Chauffeur Berlin | investor appointments, multi-stop schedules |
| `/gruppentransfer-berlin/` | Gruppentransfer Berlin | teams, families, luggage, vans |
| `/hotel-transfer-berlin/` | Hotel Transfer Berlin | hotel–airport, lobby pickup |
| `/messe-chauffeur-berlin/` | Messe Chauffeur Berlin | visitors, exhibitors, Messe Berlin |
| `/hochzeitschauffeur-berlin/` | Hochzeitschauffeur Berlin | couple, ceremony, guests |
| `/fuhrpark/` | Fahrzeugklassen Berlin | five illustrative classes |
| `/ueber-uns/` | MRD Drive Berlin | service values, personal planning |
| `/kontakt/` | MRD Drive Kontakt | enquiry, phone, WhatsApp |
| `/impressum/` | noindex legal draft | required provider details |
| `/datenschutz/` | noindex legal draft | current data flow and missing legal details |

Intent research examples: [Blacklane Berlin](https://www.blacklane.com/de/countries/deutschland/berlin/limousinenservice/), [SIXT Berlin](https://www.sixt.de/ride/chauffeur-limousinen-service/berlin/), [Berlin Vans services](https://www.berlinvans.com/de/services). Competitor policies and operating claims were not adopted.

## Branding and assets

Original linear MRD monogram, spaced wordmark, brass rule, charcoal/ivory/brass palette. Logo assets: `/mrd-drive-logo.svg`, `/favicon.svg`; header and footer use the matching vector mark. System Arial and Georgia avoid font requests and font swaps. SVG icons and vehicle illustrations are source-native and require no icon library. No emoji UI.

Hero: locally stored generated illustration of Berlin with Brandenburg Gate, labeled illustrative. `public/images/limousinenservice-berlin.webp` is ~183 KiB at 1536×1024, optimized from the retained original. The fleet illustrations do not purport to be actual vehicle photography. Actual exterior/interior images are still needed.

## Fleet architecture

Keyboard-accessible selector: Business Class (E-Class example), First Class (S-Class example), Electric Premium (EQS example), Business Van (V-Class example), Group Van (Sprinter example). All model names are explicitly examples or equivalents. Passenger capacity, luggage capacity, amenities and availability require confirmation. No individual fleet SEO pages were created.

## Metadata and technical SEO

One H1 per page; unique titles/descriptions come from the shared route/content registry. Open Graph and Twitter cards use each page's content. Canonicals and absolute social URLs are emitted only when the final origin is configured. No invented production domain. Meta title examples: `Limousinenservice Berlin | MRD Drive`, `Flughafentransfer Berlin BER | MRD Drive`, `Business Chauffeur Berlin | MRD Drive`. QA captures every rendered title and description in `docs/qa/results.json`.

Schema: Organization/LocalBusiness, WebSite, WebPage, Service on service pages, AboutPage, ContactPage, visible FAQPage; BreadcrumbList is enabled once an absolute origin is configured. No street address, rating, priceRange, hours or awards are fabricated. JSON parsing is checked automatically; an external rich-results validator has not been run. Visible internal breadcrumbs appear on every internal page.

`/sitemap.xml` stays synchronized with service routes and informational routes. It intentionally stays empty in draft mode. `/robots.txt` allows frontend crawling, excludes API/admin paths and references the sitemap once release settings are enabled. Draft pages use noindex,follow. `SITE_READY=true` plus a confirmed `NEXT_PUBLIC_SITE_URL` enables indexing for 16 non-legal pages; complete and review the legal pages before making that change.

Internal links: homepage to every service and fleet; airport to hotel/group/business and fleet; business to roadshow/hourly/city-to-city; event to group/hotel/limousine and fleet; fleet to airport/business/group; each service to three related services, fleet and contact. All routes are linked from the shared navigation/footer or homepage.

## Accessibility and performance

Semantic landmarks; skip link; native mobile disclosure menu and FAQ accordions; labeled fields, required fields and input types; summary focus after form submission; Arrow/Home/End keyboard navigation for fleet tabs; clear focus outlines; reduced-motion support. No autoplay, video, animation framework, map embed, analytics or third-party fonts. Only the form and fleet selector require client components. Layouts recompose for desktop, tablet and mobile. No floating CTA group obscures content.

Hero is priority-loaded with responsive `sizes`, Next image optimization and AVIF/WebP delivery. Below-fold images lazy-load. Hero/media regions reserve height and SVGs use viewBoxes. Actual Core Web Vitals require real-user measurement after deployment; a local Lighthouse run is lab evidence only.

## Validation results

`npm install`, TypeScript and production build completed successfully. Dependency audit: zero vulnerabilities after upgrading sharp to 0.35.5. Browser QA passed all 18 pages, 18 internal destinations, six widths (1440, 1024, 820, 768, 390 and 320px), conditional form fields, WhatsApp message preparation, fleet keyboard controls, one H1, unique metadata, JSON-LD parsing and 404 behavior. Axe reported no violations against the selected WCAG A/AA rules. Desktop and 320px screenshots were visually inspected; screenshots for all six widths are retained in `docs/qa/`.

Local production Lighthouse 13.5.0, Chrome, homepage, 21 October 2026:

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---|---:|---|
| Mobile | 91 | 100 | 100 | 66 | 2.2 s | 0 | 320 ms |
| Desktop | 99 | 100 | 100 | 66 | 0.6 s | 0 | 70 ms |

Raw reports: `docs/qa/lighthouse-mobile.json` and `docs/qa/lighthouse-desktop.json`. SEO is penalized by intentional draft noindex; the release gate was retained. Remaining lab opportunities include framework JavaScript and render-blocking CSS. Scores vary with host load and do not establish field Core Web Vitals or WCAG conformance. The last source change after these measurements removed redundant logo accessibility-name overrides; it has no visual or loading effect. No production-domain rich results or real-user performance data exist yet.

The browser and Lighthouse runs initially encountered local resource limits. Navigation was simplified to standard links without catalogue prefetching; the complete functional/accessibility checks then passed. Automated browser processes were closed after their reports were saved.

## Client information required before release

- Email address.
- Full street address suitable for provider information.
- Legal entity/name and representative details.
- VAT / registration / authority information where applicable.
- Final domain and Hostinger account/repository configuration.
- Actual fleet models, capacities, amenities and exterior/interior photography with usage rights.
- Confirmation that each proposed service is operationally suitable.
- Operating hours; none are currently claimed.
- Pricing only if prices are to be displayed; otherwise retain individual offers.
- Final legal review and complete Impressum/Datenschutz for the actual provider and infrastructure.
- Phone formatting **confirmed by client**: +49 1577 7779110, both calls and WhatsApp.

Deployment instructions are in the root README. No production publication, GitHub push or Hostinger deployment has been performed.
