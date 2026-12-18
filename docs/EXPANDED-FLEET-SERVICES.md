# Fleet and services update

Local production preview: http://localhost:3107/

Automatic booking delivery is now implemented with server-side email (Resend) and WhatsApp Business (Twilio) adapters, structured email layout, server validation, private send receipts and retry safeguards. It is not live until the client supplies the destination email and the required provider configuration. The form detects configured channels and retains manual WhatsApp preparation while no channels are connected. See docs/BOOKING-DELIVERY.md for setup, exact WhatsApp template variables and deployment constraints. Tests: 38 server checks with mocked providers, 20 automatic form checks and the full 23-page QA suite pass. No real booking notification was sent during testing.

Latest interaction update: detail galleries show five views: front, rear, side, front seats and back seats. The main image crossfades and the thumbnail strip slides every two seconds, with seamless wrap through cloned slides. Mobile retains two large cards per row-width, now in a moving horizontal strip; desktop shows four. Swipe, previous/next, pause, keyboard interaction, hidden-page/offscreen pausing and reduced-motion support are included. Ten new illustrative seat photos use the same studio lighting. Sources and processing are in docs/assets/seats-manifest.json and scripts/prepare-seat-views.mjs.

All WhatsApp buttons use the shared brand icon. Booking messages contain structured travel details, selected Fleet, contact fields and additional requests, including conditional flight/hour fields and zero luggage values. Editing the form clears any previously prepared message. WhatsApp opens with the complete encoded message; the visitor sends it in WhatsApp. No WhatsApp Business API or unattended sending is configured. QA validates the local outgoing link contents without sending real messages.

Studio gallery update: all 20 detail images now use coordinated forest-green photographic studio backgrounds with champagne lighting. Main images and thumbnails share a 16:9 frame with cover sizing; the vehicles are composed fully inside these frames. The former blurred duplicate background layers are removed. Original gallery files remain available, while the new version uses studio-{fleet}-{view}.webp. Processing is reproducible with scripts/prepare-studio-gallery.mjs and docs/assets/studio-manifest.json. These remain illustrative generated model images.

Current refinement supersedes gallery behavior below: the caption/pause strip has been removed and the detail gallery is now selected manually through thumbnails. Images retain their complete foreground with a photographic cover backdrop filling the frame, including thumbnail frames. Mobile thumbnails use two columns. Capacity cards have an icon and label on their first row and a numeric limit beneath. Typical chauffeur configurations are now shown: E-Class 3/2/1, S-Class 3/2/1, EQS 3/3/2, V-Class 6/5/4, Sprinter 16/10/5 (passengers / suitcases / hand luggage). These are category planning figures, not verified MRD inventory specifications. Sources: https://www.etcchauffeur.com/vehicles/ and https://www.imperialride.com/vehicles/luggage ; seat configuration and luggage dimensions remain subject to booking confirmation.

Latest gallery refinement: each Fleet detail now has one uncropped main image and four photographic thumbnails. Selecting a thumbnail crossfades the main image and pauses autoplay until explicitly resumed. Passenger, suitcase and hand-luggage capacity appear as three separate cards; values remain “Auf Anfrage” pending confirmed numbers. Contact has its own page title, direct phone/WhatsApp links and a desktop/tablet sticky sidebar (above 900px). Smaller screens retain natural stacked scrolling. Navigation includes a direct Contact link. The reference URLs could not be inspected because remote browser access was denied; the supplied screenshot and described interaction guided this update. Targeted checks cover thumbnail selection, contain sizing, responsive layouts, capacity cards, sticky positioning and axe accessibility.

The footer credits TechSoftSystem with the requested external link. Desktop and mobile navigation include a Services dropdown linking all 12 service pages. Each service has its own photographic hero and an Other Services image carousel. Breadcrumbs appear only at mobile widths up to 700px.

Fleet tab links now say View Details and open these static, individually titled pages:

- /fuhrpark/business-class/
- /fuhrpark/first-class/
- /fuhrpark/electric-premium/
- /fuhrpark/business-van/
- /fuhrpark/group-van/

Each detail page contains front, rear, side and interior gallery views, enquiry links carrying the selected class, and an Other Fleet carousel. Galleries and card carousels advance every two seconds with smooth transitions. Autoplay pauses on hover, keyboard focus, offscreen content and hidden browser tabs; reduced-motion preferences disable autoplay. Mobile cards reveal both neighboring cards and support horizontal swipes.

Hero and Fleet tab images use genuine transparent WebP cutouts with opaque vehicle bodies, normalized to a shared 1200x640 canvas. The Berlin map remains visible around the hero cars. Source manifests and reproducible media processing are in docs/assets/media-manifest.json and scripts/prepare-expanded-media.mjs.

All new photography and vehicle views are generated illustrative assets, explicitly identified as model examples. They do not establish owned inventory, actual capacity, amenities or availability. Replace with approved vehicle photography when supplied. Existing noindex and launch-readiness requirements remain in force.

Validation: production build passed; 23 pages passed axe WCAG checks, metadata checks, internal links, form handoff and responsive overflow checks across six widths. Expanded feature checks cover dropdowns, mobile card previews, autoplay and all 20 gallery views. Results and screenshots are in docs/qa. Homepage Lighthouse lab scores: mobile performance 96, desktop 100; accessibility and best practices 100 on both. SEO remains 66 because the draft deliberately uses noindex. These are local lab results, not field Core Web Vitals.
