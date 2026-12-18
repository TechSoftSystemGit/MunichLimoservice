# MRD Drive — reference-led redesign

Completed the Pinterest screenshot design direction and the later premium-button request. The Pinterest URL was not accessible to the web reader; the user-supplied screenshot provided the visual reference. No claim is made that its full video was viewed.

## Implemented design

- White rounded site frame on a pale grey canvas, restrained navigation, bold black sans-serif heading and a large studio car photograph.
- Berlin-oriented copy and a lightweight decorative route motif, retaining MRD Drive branding and all 18 routes.
- Five distinct photographic fleet-class examples: E-Class, S-Class, EQS, V-Class and Sprinter. The previous car-icon drawings have been removed. Images are generated illustrations, clearly marked as examples; they do not claim actual fleet ownership.
- Fleet tabs plus previous/next controls, Arrow/Home/End keyboard navigation, visible focus and a live selection announcement. The chosen class is carried into the contact form and WhatsApp message.
- Shared premium buttons: charcoal primary, champagne fleet/enquiry-submit, teal WhatsApp, slate-blue phone. White shine overlays animate once on hover/focus, using transforms only; reduced-motion disables the sweep and movement. No animation framework or video payload.
- Mobile composition stacks the heading, actions and complete car image. Desktop places text and car side by side. Tablet has separate spacing and sizing.

## Assets and loading

The hero is approximately 84 KiB WebP. Fleet images are approximately 25–40 KiB each. Original generated PNGs are retained under `docs/assets/`, outside public delivery. Responsive AVIF/WebP delivery uses Next Image. Hero is priority-loaded; fleet and other below-fold images load lazily. Only the active fleet image is mounted, and its dimensions are reserved. No remote image host, third-party font, background video, animation framework or catalogue prefetching is required.

## Validation

- Production build: passed.
- Functional/accessibility suite: all 18 pages, 23 internal destinations, one H1 per page, unique metadata, parseable schema, conditional enquiry fields, WhatsApp handoff and keyboard fleet controls passed. No detected axe violations for selected WCAG A/AA rules.
- Responsive visual checks: 1920, 1440, 1024, 820, 768, 600, 390 and 320px. No horizontal page overflow or unintended offscreen elements. Desktop and mobile hero screenshots and all five fleet panels visually inspected. Vehicle crops corrected to show complete vehicles without fragments of adjacent images.
- Fleet-class handoff, white-shine CSS and reduced-motion checks passed.
- Evidence: `docs/qa/results.json` and `docs/qa/redesign/visual-results.json`. Screenshots are in `docs/qa/redesign/`.

Production Lighthouse results, 21 October 2026, local Chrome:

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---|---:|---|
| Mobile | 94 | 100 | 100 | 66 | 2.2 s | 0 | 220 ms |
| Desktop | 100 | 100 | 100 | 66 | 0.5 s | 0 | 0 ms |

Raw reports and summary: `docs/qa/redesign/lighthouse-mobile.json`, `lighthouse-desktop.json`, `lighthouse-summary.json`. These supersede the older design's measurements in `docs/HANDOFF.md`. Local Lighthouse is lab evidence; actual Core Web Vitals need real-user data after deployment. The SEO score reflects intentional noindex until the final domain, legal information and business content are approved.

## Preview and release

Local production preview: http://localhost:3107

The client release checklist and deployment instructions in `README.md` and `docs/HANDOFF.md` remain applicable. Email, street address, legal entity, final domain, confirmed fleet details and operational information are still required before production release. The phone number remains confirmed for calls and WhatsApp.
