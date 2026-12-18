# Service page design

Every future service page must have an individually designed visual composition based on its specific service, content, target audience and customer journey. Reuse shared brand tokens and functional components, but do not duplicate full-page templates, hero compositions, section sequences or repetitive visual layouts.

## Composition

- Start from the service's customer journey, not from an existing page. Decide the page's own hero type, grid rhythm, section order, image treatment and enquiry composition before writing CSS.
- Keep one recognisable shared language: forest, cream, sage and brass tokens; Arial/serif pairing; 10px eyebrows; restrained radii; thin rules; generous editorial spacing.
- Limit photography to one hero plus at most two supporting images per page. Every image must carry meaning for the service and a descriptive German `alt` text. Do not add decorative galleries.
- Use professional line SVG icons only. No emojis, icon fonts or decorative illustration that does not communicate.
- Give each service showcase, proof block and CTA its own composition. A card grid used on one page must not reappear unchanged on the next.
- Use numbered benefits and itinerary/timeline motifs only where they explain the actual process.

## Content and SEO integrity

- Preserve the supplied German copy verbatim, including verified claims, wording, internal links and external editorial links. Do not silently rewrite, shorten or "improve" service content.
- Keep one `h1`, a logical `h2`/`h3` hierarchy, the existing URL, title, description, canonical, Open Graph, Twitter and WebPage/Service JSON-LD.
- Keep internal links contextual. Do not turn body copy into a link farm.
- Keep production indexing gated by the existing `ready`/site-URL check; never hard-code indexable metadata for a staging host.

## Interaction and accessibility

- Reuse `BookingForm`; do not fork it. Pass `initialService` and keep `?klasse=` vehicle preselection working. Never submit a real enquiry during testing.
- Fleet selectors must be real radio groups with native keyboard arrow behaviour and a visible focus state. Do not replace them with divs or JS-only tabs.
- FAQs must use native `details`/`summary`, keep the question in a heading and expose the expanded state without extra ARIA.
- Do not nest `aside`/complementary landmarks inside another landmark. Use a plain container for in-section callouts.
- Maintain visible focus styles, at least 24px pointer targets (inline text links excepted) and WCAG AA contrast for text and controls.
- Respect `prefers-reduced-motion`; animation must never delay reading or hide content.

## Responsive and performance

- Verify every page at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. No horizontal scrolling, clipped copy or overlapping controls.
- Recompose rather than shrink: horizontal timelines become vertical, 4-column benefits become 2 then 1, and the booking form must stay usable at 320px.
- Preload only the LCP image, lazy-load the rest, set accurate `sizes`, and avoid displaying an asset far above its native resolution.
- Target mobile Lighthouse ≥ 90, LCP ≤ 2.5s and CLS ≤ 0.1 on the production build.

## QA gate

- Run `npm run typecheck` and a production build before reporting.
- Check the rendered page with axe (no serious or critical violations), keyboard-only navigation, the fleet selector, FAQ accordions, `?klasse=` prefill and the enquiry form's prepared state.
- Compare the new page against the existing approved pages and confirm it is structurally and visually distinct, not a reskin.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
