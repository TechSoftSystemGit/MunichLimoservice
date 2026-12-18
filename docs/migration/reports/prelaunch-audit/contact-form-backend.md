# Contact form backend · investigation and activation guide

Date: 18 December 2026
Status: **email/WhatsApp delivery still not configured**. No credentials were created or invented. No live email or message was sent.

## Original website investigation

- The December 17 production audit recorded the live German contact form as **WordPress Fluent Forms ID 5**, posting to `/wp-admin/admin-ajax.php`, with first name, email, phone, message, honeypot and nonce.
- The raw migration exports (`docs/migration/raw/wp-pages.json`, `wp-posts.json`, redirects, URL inventory) contain page content and media/link references only. They contain **no SMTP host, provider account, API key, sender address or plugin configuration**.
- No `.env`, `.env.local` or mail credentials exist locally (only `.env.example`). The previous hosting/provider could not be determined from the available evidence. WordPress commonly sends mail through hosting SMTP or an SMTP plugin configured in WP admin; the client must confirm which provider/inbox was used if that setup should be reused.
- Confirmed contact address in the site data: `info@munichlimoservice.com` (`emailConfirmed: true` in `lib/business.ts`). Inbox ownership and delivery are **not verified**; the destination for automated notifications (`BOOKING_EMAIL_TO`) is still missing.

## Existing prepared integration (kept, not rebuilt)

`lib/booking-delivery.ts` and `app/api/booking/route.ts` already implement a secure server-side delivery path:

- **Email via Resend HTTP API** (`https://api.resend.com/emails`): sender `BOOKING_EMAIL_FROM`, recipient `BOOKING_EMAIL_TO`, visitor address only as `reply_to`, idempotency key per request reference, HTML + plain-text mail, 12-second timeout.
- **Optional WhatsApp via Twilio WhatsApp Business API**: account SID/token, sender, approved Content template with 15 variables, fixed recipient `+4915777779110`; optional messaging service SID.
- **Safety controls**: same-origin check, JSON content type, 16 KB body limit, consent required, honeypot, server-side validation of fields, 10 submissions per 15 minutes rate limit (shared fallback when proxy trust is off), request ID deduplication, private receipt files (`.data/booking-receipts`, mode 0600 inside 0700 directory).
- `GET /api/booking/` returns capability flags: currently `{"email":false,"whatsapp":false}`.
- `POST /api/booking/` returns HTTP 503 `not_configured` when neither channel has credentials.

### Current UI behaviour when delivery is disabled

- `BookingForm` reads `/api/booking/` on mount. When both channels are false, the button reads **"Anfrage vorbereiten"** and the result heading reads **"Ihre Anfrage ist vorbereitet."** It shows the full prepared text, a "In WhatsApp öffnen" link, and copy button.
- It never says "sent", "accepted", or "success". The disclaimer is always shown: "Eine Fahrt gilt erst nach persönlicher Bestätigung als gebucht."
- With delivery configured, the heading changes to "Ihre Anfrage wurde zum Versand übernommen." only after the server reports `accepted`; `unknown` shows "Versandbestätigung ausstehend. Bitte telefonisch prüfen, bevor Sie erneut senden."; `not_configured`/failure shows "Direktversand noch nicht verfügbar."/"Direktversand derzeit nicht möglich."
- `npm run qa` now asserts that an unconfigured delivery shows only the prepared state, never a success message, and intercepts `POST /api/booking/` so QA never submits a real enquiry.

## Required environment variables

Set these in `.env.local` on the server (never committed; `.env*` is gitignored). Values are supplied by the client; do not paste secrets into chat or commits.

| Variable | Required for | Meaning / who supplies it |
|---|---|---|
| `RESEND_API_KEY` | Email | Resend API key for the client's Resend account (or the client's approved provider if Resend is adopted). |
| `BOOKING_EMAIL_FROM` | Email | Verified sender on a domain verified in Resend (SPF/DKIM/DMARC configured). Must not be a visitor address. |
| `BOOKING_EMAIL_TO` | Email | Confirmed client inbox that receives enquiries (e.g. `info@munichlimoservice.com` after the client confirms monitoring). |
| `BOOKING_RECEIPTS_DIR` | Optional | Persistent private directory outside `public/`; default `.data/booking-receipts`. Single Node instance only. |
| `BOOKING_TRUST_PROXY` | Optional | `true` only if the host proxy overwrites `X-Forwarded-For`; otherwise leave `false` (shared rate limit). |
| `NEXT_PUBLIC_SITE_URL` | Required for origin/metadata | Final origin, e.g. `https://munichlimoservice.com`. Needed before build and for `/api/booking/` origin validation. |
| `TWILIO_ACCOUNT_SID` | Optional WhatsApp | Twilio account SID. |
| `TWILIO_AUTH_TOKEN` | Optional WhatsApp | Twilio auth token (server-only). |
| `TWILIO_WHATSAPP_FROM` | Optional WhatsApp | Enabled WhatsApp sender in `+E164`, different from the fixed recipient `+4915777779110`. |
| `TWILIO_WHATSAPP_CONTENT_SID` | Optional WhatsApp | Approved utility template SID (template text is in `docs/BOOKING-DELIVERY.md`). |
| `TWILIO_MESSAGING_SERVICE_SID` | Optional | Only if using a Twilio messaging service. |

For the automatic sender domain, Resend requires DNS records on the sending domain (SPF, DKIM, and preferably DMARC). The client/domain owner must add these at the DNS host. The existing WhatsApp number `+4915777779110` is still marked unconfirmed and cannot be used as a Twilio sender for itself; a separate enabled sender and approved template are needed for automatic WhatsApp.

If the client requires **SMTP** instead of Resend: no SMTP client library is installed in this project (do not add one without approval). Supply the provider's host, port, encryption, username, password, sender and recipient; then an SMTP adapter can be added to `lib/booking-delivery.ts` with the same validation and status model. The current prepared integration uses Resend, which meets the "existing Resend integration" requirement.

## Activation procedure after client approval

1. Obtain credentials and confirmed inbox from the client. Fill `.env.local` (file mode 0600 recommended). Do not commit it.
2. Set `NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com` and build: `SITE_READY=false npm run build` (keep noindex until launch approval) or the agreed launch build later.
3. Start the Node server (`next start`; static-only hosting cannot run `/api/booking/`).
4. Check `GET /api/booking/` returns `{"email":true,"whatsapp":false}` (or true for configured channels).
5. Run **one authorized test enquiry** from the browser, with client approval. Confirm the inbox/device receives the message with reference, travel details, and visitor address as Reply-To. Check `.data/booking-receipts/<uuid>.json` shows `accepted` and the reference is stored.
6. Verify a failure simulation (bad key in a staging copy) shows the non-success status and does not claim delivery.
7. Before launch, decide receipt retention and multi-instance rate-limit storage; current limits are process-local.

## Remaining blockers

- Missing credentials, confirmed sender domain and confirmed recipient inbox.
- No authorized real delivery test yet.
- Provider used by the old WordPress site unknown; ask the client whether they have an existing mail provider/hosting SMTP account to reuse.
