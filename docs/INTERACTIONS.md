# Header, hero and fleet interaction update

## CTA, tabs and vehicle-opacity refinement — 22 October 2026

- Former underline-style `.text-link` calls to action now have complete sleek borders, rounded corners, button padding and hover treatment throughout the site. Hero fleet CTA and related-service links also have complete button borders. Dark sections have matching contrast-preserving button colors.
- Fleet tabs share one measured dark indicator that slides and resizes over 650ms; resizing and mobile overflow recalculate its position. The existing photo/detail crossfade and two-second loop remain.
- Removed multiply blending from the hero carousel and car images. An opaque white image window prevents the map from showing through either static vehicles or their fade transitions.
- All five hero vehicles use dedicated optimized 1200×640 WebP assets with the same 1080px vehicle frame width and 580px wheel baseline. Proportions are preserved; vans naturally remain taller than sedans. No vehicle model data or ownership claims were changed.
- Production build, complete 18-page functional/accessibility checks and targeted browser checks passed. Tests cover intermediate tab-indicator positions, complete CTA borders, 320–1440px layouts, matching mobile car frames/subject widths, and a pixel comparison proving the map does not bleed through the image window. Evidence: `docs/qa/buttons-tabs-cars/` and `docs/qa/hero-normalization.json`.

## Latest visual refinement — 22 October 2026

- Top-of-page header immediately resets to white with no shadow, border tint or backdrop blur. Background/shadow/radius are no longer interpolated on return, removing the grey pill residue.
- Scrolled pill uses neutral translucent black (`rgba(10,12,12,.84)`) with a 22px backdrop blur and restrained border/shadow.
- Hero vehicles now use an 800ms opacity-only crossfade instead of a directional swipe. Fleet tab photos and details use a 700ms overlapping crossfade, preserving their existing layout and two-second automatic interval.
- Outgoing fleet panels are inert and hidden from assistive technology during the fade, then removed from the visible stack. Reduced-motion mode hides outgoing layers and disables transitions.
- Production build and targeted browser checks passed for intermediate opacity, no translation transforms, black glass styling, immediate top-state reset, four viewport sizes and reduced motion. Evidence: `docs/qa/fade-header/`.

The original implementation notes below describe the preceding swipe/dark-green version where superseded by this refinement.

## Implemented

- Hero backdrop is now a custom lightweight vector Berlin-inspired map with fine street lines, green land areas, a Spree motif, restrained route dots and district labels. It is decorative and is not a navigable geographic map.
- Only the hero vehicle moves: the outgoing car swipes left and the next car enters from the right. Text, map and CTA layout remain stationary. The five-class carousel loops every 2,000ms with a 650ms transition.
- Fleet tabs, photograph and matching details automatically advance together every 2,000ms. The existing layout and enquiry links are preserved; selected class still carries into the form.
- Both loops pause for hover, keyboard focus, an explicit pause action, an offscreen section or a hidden browser tab. Reduced-motion preferences disable automatic rotation and motion. Manual selection, keyboard controls and mobile hero swipe remain available.
- Header stays visible while scrolling. After 64px it becomes a dark green floating pill, max-width 1120px, with a warm champagne booking button, globe/language selector, subtle border and shadow. This follows the supplied public reference's observed styling and behavior.
- Mobile uses the same compact pill with language selector and an accessible menu, matching the reference's mobile treatment. Menus support Escape and keyboard navigation.
- GTranslate is integrated with its official on-demand dropdown/engine scripts. It is not a cosmetic language-only switcher. The custom seven-language selector calls the provider, waits for readiness/completion, restores German on request, and presents an error if unavailable. Default-language visitors load no translation scripts. Stored non-German preferences can restore the provider on a later visit.
- Privacy draft now describes optional translation and third-party content transfer. Final service/account/domain setup and appropriate provider/privacy review remain deployment prerequisites.

## Validation

Production build passed. The complete 18-page functional/metadata/accessibility suite passed, with no detected axe A/AA violations. Browser tests verify two-second advancement, fixed hero text, matching fleet data, pause, reduced motion, floating pill geometry, language dropdown, mobile navigation and eight widths from 320 to 1920px. Fleet panel height stays stable across all five classes at desktop and small mobile (less than 0.4px variation at 390px). Screenshots and results: `docs/qa/interactions/`.

Latest local production Lighthouse, 21 October 2026:

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---|---:|---|
| Mobile | 98 | 100 | 100 | 66 | 2.4s | 0 | 50ms |
| Desktop | 100 | 100 | 100 | 66 | 0.6s | 0 | 0ms |

Reports are in `docs/qa/interactions/lighthouse-*.json`. Default-language performance excludes optional, user-triggered third-party translation loading. SEO remains penalized by intentional draft noindex. These are lab measurements, not field Core Web Vitals or a full WCAG certification.

The local translation contract test intercepts provider requests and verifies lazy loading, the German-to-English SDK call and original-language reset without transmitting page content. It does **not** establish successful live translation. A real GTranslate test was rejected by automatic approval review because it transmits visible draft-page text to an external service; explicit user approval was requested. Until approved and run, live translation remains unverified.

Reference inspected: https://darkseagreen-camel-277855.hostingersite.com/

Official integration sources: https://gtranslate.io/website-translator-widget and https://gtranslate.io/blog/google-translate-website-widget-discontinued

Preview: http://localhost:3107
