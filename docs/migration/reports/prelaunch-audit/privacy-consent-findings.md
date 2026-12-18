# Privacy and consent inspection · 18 December 2026

Evidence file: `consent-network-evidence.json` (fresh-context Chrome runs on the final local preview at `http://127.0.0.1:3001`). ETO frame evidence: `eto-dom-evidence.json`. No claim of full GDPR/TDDDG compliance is made; legal review is still required.

## Observed cookies and network requests

| Resource | When it loads | Third-party hosts | Cookies / storage | Consent assessment |
|---|---|---|---|---|
| **ETO booking iframe** | Only after the visitor clicks **"Buchungssystem laden"** (new consent gate). Before the click: 0 iframes, 0 third-party requests, 0 cookies, on both `/` (even after scrolling to the booking section) and `/book-online/`. | `app.munichlimoservice.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `maps.googleapis.com` | Cookies set on `app.munichlimoservice.com`: `XSRF-TOKEN`, `app_session`, `app_url_b_5`. ETO iframe sessionStorage: `booking-payment-return:%2Fbooking:<site_key>`. Host page storage: none. | Third-party content with cookies and Google Fonts/Maps requests. Previously loaded automatically on scroll/in viewport; now gated behind an explicit click. Legal must confirm this click-to-load consent is sufficient and that ETO/Google are covered by privacy policy and DPA. |
| **Google reviews** | Static snapshot in `components/GoogleReviews.tsx` / `lib/reviews.ts`; no script, iframe, image request to Google or Trustindex. | None | None | No third-party request/cookie at page load. Outbound links to Google Maps place and write-review open only on click. Keep snapshot source/date accurate. |
| **Google Maps** | Only outbound links (footer directions, Google profile/review links). No embedded map and no Maps JavaScript on the host page. | None until the visitor clicks a link | None before click | Outbound link; no consent gate needed on the host site. Privacy policy section 13 covers external Maps links; verify wording matches. |
| **GTranslate** | Only after the visitor chooses a language in the header selector. | `cdn.gtranslate.net` (`dropdown.js`, `lib.min.js`), `translate-pa.googleapis.com` (`/v1/translateHtml`). | No cookies in test; host `localStorage` key `__GT_TRANSLATE_LANGS`. Sends page text to the translation service. | Loaded on explicit user action, not on page load. Privacy policy currently has **no GTranslate section** and should describe this external translation service and data transfer before launch, or the feature needs its own consent gate if legal requires it. |
| **GA4 / GTM / analytics** | Not active. No ID or script exists in the codebase or page requests. | None | None | No analytics cookies/requests today. `trackEvent` already requires `window.mlsAnalyticsConsent` and an active `gtag`/`dataLayer`; no ID is set. Any future GA4/GTM requires a prior consent banner, privacy policy update and a permanent "Cookie-Einstellungen ändern" control. |
| **Host page / Vercel-like scripts** | Only same-origin Next.js chunks/assets. | None | No host cookies/storage on `/` or `/book-online/` in the test. | Strictly necessary site operation. |

## Implemented consent-aware change

`components/BookingEmbed.tsx` now has a consent gate:

- The embed container still activates near the viewport, but the iframe and the iframe-resizer script are not inserted until the visitor presses **"Buchungssystem laden"**.
- The gate explains that ETO is an external service, that ETO, Google Fonts and Google Maps receive data, and that ETO sets cookies. It offers a primary button, a link **"Ohne externes System anfragen"** to `/kontakt/#anfrage`, a link to `/datenschutz/`, and the existing "In neuem Fenster öffnen" / direct ETO link.
- After the click the genuine ETO iframe loads and the dynamic iframe-resizer still works. Verified on `/book-online/`: iframe height resized to 309 px, `.booking-embed.is-sized` present, fallback links remain. QA also verifies zero third-party requests before consent and successful load/resize after consent.
- The privacy note below the embed now mentions ETO, Google Fonts/Maps and ETO cookies.
- GTranslate was left on explicit language selection (no automatic load). No analytics tag or Google embed was added.

## Findings that need business or professional approval

The current `lib/legal-documents.json` texts are drafts and contain placeholders and statements that need owner/lawyer review. Do **not** publish as final legal advice.

- **Privacy policy placeholders:** it still contains internal drafting notes such as "Unternehmen müssen an dieser Stelle namentlich ergänzt werden." and "Auf der Website muss hier ein dauerhaft erreichbarer Link oder eine Schaltfläche mit der Bezeichnung „Cookie-Einstellungen ändern“ eingefügt werden." These must be resolved or removed by the client/legal counsel.
- **Cookie/consent wording:** Section 5 describes a consent banner and "Cookie-Einstellungen ändern" button, but no such banner exists on the site. With the ETO gate and no analytics tag, the only non-essential third-party service loaded on action is GTranslate; legal must decide whether a cookie banner/settings control is required or the policy text must be rewritten to match actual behaviour.
- **ETO disclosure:** Section 9 describes an online booking iframe in general terms; it does not name ETO as provider, does not list ETO cookies (`XSRF-TOKEN`, `app_session`, `app_url_b_5`), Google Fonts/Google Maps loaded inside the iframe, or data-processing/retention details. It should also align with the new gate wording:
  > "Das Buchungssystem ist ein externer Dienst von ETO. Beim Laden werden Daten an ETO sowie an Google (Fonts und Maps) übertragen und Cookies von ETO gesetzt."
  This text is based on network inspection; it is not approved legal wording.
- **GTranslate disclosure:** no section describes GTranslate/Google translation, the data sent (`translate-pa.googleapis.com`), or the `__GT_TRANSLATE_LANGS` local storage entry. Add or remove feature after legal review.
- **Google reviews/Trustindex:** Section 14 refers generally to external links/review platforms; clarify that the displayed reviews are a static dated snapshot (5.0, 12 reviews, checked 4 November 2026) and how links to Google Maps are handled. Refresh snapshot before launch.
- **Google Ads / conversion tracking:** Section 12 mentions Google Ads and conversion tracking, but no tag/ID is active locally. Confirm whether it applies, and update if not.
- **Booking receipt retention:** `docs/BOOKING-DELIVERY.md` and privacy policy need an agreed retention period and deletion process for `.data/booking-receipts` once email/WhatsApp delivery is configured.
- **Controller/processor and DPA:** confirm controller details for ETO, Google (Fonts/Maps/Translate), Resend/Twilio if activated, and hosting; confirm DPAs/third-country transfer wording.
- **Impressum/AGB/Datenschutz:** still pending owner/lawyer review; keep `noindex, follow` and excluded from the sitemap until approved.
- **GTranslate consent:** if legal treats translation as consent-requiring rather than a user-requested feature, add a notice or explicit consent step before loading `cdn.gtranslate.net`. Do not claim consent compliance until legal confirms.

## Not verified

- Live cookies/requests on the production host or CDN.
- Whether ETO's cookies are strictly necessary or consent-requiring under German law.
- Full GDPR/TDDDG compliance of any legal text.
