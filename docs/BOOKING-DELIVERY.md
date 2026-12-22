# Automatic booking notifications

Implementation is ready; live delivery is **not activated**. No recipient email or provider credentials have been supplied. The existing manual WhatsApp fallback works until at least one server-side delivery channel is configured.

## Email

Automatic email delivery supports **SMTP (e.g. Hostinger Mail)** or **Resend** (fallback when SMTP is not configured).

### Hostinger SMTP (recommended)

Set `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER` (e.g. `info@munichlimoservice.com`), `SMTP_PASS`, `BOOKING_EMAIL_FROM` (defaults to `SMTP_USER`), and `BOOKING_EMAIL_TO` (defaults to `SMTP_USER`). Store real credentials in `.env.local` locally or as server environment variables on Hostinger — never commit them to Git.

### Resend (optional alternative)

Set `RESEND_API_KEY`, `BOOKING_EMAIL_FROM` (a verified sender/domain), and `BOOKING_EMAIL_TO`. Never use a visitor-provided address as the sender or recipient. Visitor email is Reply-To only. Each email includes a forest-green header, request reference, travel details table, contact details table, additional wishes, and a plain-text alternative. HTML values are escaped.

Documentation: https://resend.com/docs/api-reference/emails/send-email

## WhatsApp

The integration uses Twilio's official WhatsApp Business API. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` (enabled sender in +E164 format), and `TWILIO_WHATSAPP_CONTENT_SID` (approved Content template). Optionally configure `TWILIO_MESSAGING_SERVICE_SID`.

The fixed business recipient is +4915777779110. The API sender must be a **different** enabled WhatsApp number; the recipient must consent to these notifications. A normal WhatsApp app number alone cannot make the website send unattended messages. Templates are required for business-initiated messages outside an active customer-service window. Provider/template approval, delivery policies and costs are managed in the provider account. No paid account has been created or charged by this implementation.

Documentation: https://www.twilio.com/docs/whatsapp/tutorial/send-whatsapp-notification-messages-templates

Create a German utility template with these exact numbered variables and matching static labels (submit to the provider for approval):

```text
Munich Limo Service – Neue Fahrtanfrage
Referenz: {{1}}

REISEDETAILS
Service: {{2}}
Fleet: {{3}}
Abholort: {{4}}
Ziel: {{5}}
Datum: {{6}}
Uhrzeit: {{7}}
Personen: {{8}}
Gepäckstücke: {{9}}
Flugnummer: {{10}}
Stunden: {{11}}

KONTAKTDATEN
Name: {{12}}
Telefon: {{13}}
E-Mail: {{14}}

WEITERE WÜNSCHE
{{15}}

Unverbindliche Anfrage. Bitte Verfügbarkeit und Preis persönlich bestätigen.
```

Empty fields become an em dash. Template-variable line breaks are flattened; the email preserves the original note layout. Both channels include every current form field. Notification acceptance by an API is not proof of final delivery to an inbox/device; webhook delivery tracking is not configured.

## Deployment and safeguards

All keys remain server-only environment variables, without NEXT_PUBLIC prefixes. Set the final `NEXT_PUBLIC_SITE_URL` for Origin validation. Run the Node server; static-only hosting cannot execute `/api/booking/`. The form detects channel availability and automatically sends configured channels on submit. When neither is available it prepares the manual WhatsApp message. The UI reports each channel separately; unknown results are not presented as successful delivery.

Server validation covers allowed services/Fleet, contact formats, counts, conditional fields, payload length, consent, origin and honeypot. A process-local rate limiter allows ten submissions per 15 minutes per trusted proxy IP, or globally if proxy trust is disabled. Only set `BOOKING_TRUST_PROXY=true` if the host overwrites X-Forwarded-For. Multi-instance deployment needs a shared rate limiter and receipt store before launch.

Configure `BOOKING_RECEIPTS_DIR` as a persistent private directory outside `public/`, owned by the single Node instance. Default: `.data/booking-receipts`. Receipts store a random reference, payload hash and channel statuses; they do not contain booking text. Accepted channels are skipped on retry. A channel is recorded as unknown before the network call to prevent automatic duplicates after a crash or timeout. Failed channels can be retried with the same unchanged request reference; unknown channels need operator review. Resend also receives an idempotency key. The visitor's browser keeps the request reference for retry until fields change. There is no background queue, restart recovery resend or guaranteed exactly-once delivery across multiple server instances.

Decide receipt retention and provider data-processing requirements before publishing. Complete legal/company details and remove noindex only through the existing launch-readiness workflow. No end-to-end live message has been sent; provider behavior is tested with local mocks. A real acceptance/delivery test remains necessary after authorized credentials and destination details are configured.
