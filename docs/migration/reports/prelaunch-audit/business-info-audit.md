# Business information audit · 18 December 2026

No factual business information was changed in this pass. Source of truth flags remain in `lib/business.ts`.

## Phone number

| Item | Value / location | Status |
|---|---|---|
| Display number | `+49 893 7049601` — `lib/business.ts` (`phoneDisplay`), footer call button (`components/ui.tsx`), homepage booking text + contact list (`app/page.tsx`), contact/legal pages, service copy (`{{phone}}` placeholders resolved to this display value), Impressum/AGB/Datenschutz | Consistent value; `phoneConfirmed: true`. Formatting looks unusual ("+49 893 7049601"; compare `+49 89 37049601`). Confirm the intended display format with the client; not changed. |
| `tel:` link | `+498937049601` — `lib/business.ts` (`phoneInternational`), footer, homepage, `/book-online/`, service pages, legal pages | Consistent; no second phone number exists in active code. |

## WhatsApp / mobile number

| Item | Value / location | Status |
|---|---|---|
| WhatsApp number | `4915777779110` — `lib/business.ts` (`whatsapp`), footer WhatsApp link (`components/ui.tsx`), homepage booking contact list (`app/page.tsx`), `BookingForm` prepared link, `/kontakt/` button (`app/[slug]/page.tsx`), `whatsappUrl` in `lib/business.ts`, Twilio recipient in `lib/booking-delivery.ts` | **Unconfirmed:** `whatsappConfirmed: false`, `mobileConfirmed: false`. |
| Display / mobile | `+49 1577 7779110` — `lib/business.ts` (`mobileDisplay`), `app/chauffeurservice-stundenweise-munchen/copy.ts` line 147 ("Rufen Sie uns an unter +49 1577 7779110") | The hourly page shows the mobile/WhatsApp number as a phone contact while the same number is unconfirmed and marked as mobile/WhatsApp in `lib/business.ts`. Owner must confirm number, ownership, WhatsApp Business readiness and whether it is a phone line. |
| `mobileInternational` | `+4915777779110` in `lib/business.ts`; no other active usage found besides data definition | Confirm or remove once approved; do not change independently. |

## Email address

| Item | Value / location | Status |
|---|---|---|
| Email | `info@munichlimoservice.com` — `lib/business.ts` (`email`, `emailConfirmed: true`), footer, homepage, `/book-online/` copy, contact/legal pages, service copy (`business-chauffeur`, `flughafen`, `salzburg`, `limousine-mieten`, `event` page/copy), Impressum/AGB/Datenschutz, `BookingForm` reply handling | Consistent single address. Inbox ownership/monitoring and ability to receive automated `BOOKING_EMAIL_TO` messages are not verified; no credentials exist. |

## 24/7 availability claims

`lib/business.ts` has `hours: ''` and `hoursConfirmed: false`. No opening-hours schema is emitted. Copy that makes availability claims exists in:

- `app/page.tsx`: benefits "Rund um die Uhr verfügbar" — "Buchen Sie uns jederzeit, Tag oder Nacht, auch an Feiertagen."; booking text "Unser Kundenservice steht Ihnen rund um die Uhr zur Verfügung."
- `app/limousinenservice-flughafen-munchen/page.tsx`: title suffix "24/7 Transfer"; `copy.ts`: benefit title "24/7 Verfügbarkeit", text "Unser Team ist rund um die Uhr und an sieben Tagen in der Woche für Sie da"; closing heading "Flughafentransfer rund um die Uhr".
- `app/business-chauffeur-munchen/copy.ts`: "Anfragen rund um die Uhr" (cautious: availability confirmed later); FAQ "rund um die Uhr anfragen".
- `app/event-chauffeur-munchen/copy.ts`: "Anfragen erreichen uns rund um die Uhr, jeden Tag der Woche."; benefit title "24/7 Verfügbarkeit".
- `app/chauffeurservice-stundenweise-munchen/copy.ts`: "Sie können Ihre Fahrt rund um die Uhr anfragen. Ob ein Fahrzeug ... bestätigen wir nach Prüfung." (cautious).
- `app/limousine-mieten-munchen/copy.ts`: "Anfragen sind rund um die Uhr möglich. Ob ein Fahrzeug ... prüfen wir individuell" (cautious).
- `app/limousinenservice-munchen-salzburg/copy.ts`: "Anfragen sind rund um die Uhr möglich. Die konkrete Fahrt bestätigen ..." (cautious).
- `lib/blog-posts.json`: articles mention waiting times/free waiting; not changed.

**Inconsistency:** some copy says requests can be sent anytime and are confirmed personally (defensible), while the homepage and airport page say the team/service is available around the clock / 24/7, and the airport title says "24/7 Transfer". Owner must confirm actual phone/WhatsApp/operations coverage or the stronger claims must be adjusted after approval (not changed here).

## Fleet capacities

`lib/fleet-capacity.ts` defines "typical" values and its comment says they are **not confirmed Munich Limo Service inventory limits** (references third-party sites):

| Class | Passengers | Suitcases | Hand luggage | Rendered on |
|---|---|---|---|---|
| Business Class | 3 | 2 | 1 | `/fuhrpark/business-class/` |
| First Class | 3 | 2 | 1 | `/fuhrpark/first-class/` |
| Electric Premium | 3 | 3 | 2 | `/fuhrpark/electric-premium/` |
| Business Van | 6 | 5 | 4 | `/fuhrpark/business-van/` |
| Group Van | 16 | 10 | 5 | `/fuhrpark/group-van/` |

Rendered through `components/FleetCapacity.tsx` on fleet detail pages. The page carries disclaimers: "Typische Richtwerte für diese Fahrzeugkategorie ... Die tatsächliche Kapazität ... wird vor der Buchung bestätigt" and "Alle Ansichten sind illustrative Modellbeispiele ... kein bestätigtes Bestandsfahrzeug". Client must confirm actual seats/luggage per class; not changed.

## Booking and cancellation policies

- **AGB draft** (`lib/legal-documents.json`, `agb.updated` / "Stand: 28. Juli 2026"): contains 36 sections including prices/fixed prices/extra fees (5), payment methods and prepayment/deposit (6), waiting times at airport (9) and other pickups (10), flight delays (11), changes (12), cancellation of airport transfers — free until 12 hours before confirmed pickup, later up to 100% (13), chauffeur/hourly/group/special bookings (14), no-show (15), statutory withdrawal (16), provider cancellation (23), liability (25/26). This is a comprehensive draft; it still needs owner/lawyer review and is `noindex` and excluded from the sitemap.
- **No booking/cancellation summary is shown at the point of booking.** `BookingForm` consent checkbox references only `/datenschutz/`; it does not reference `/agb/` or state cancellation terms. Confirmation disclaimer "Eine Fahrt gilt erst nach persönlicher Bestätigung als gebucht." appears in the form and on several service pages; "Eine Anfrage ist keine bestätigte Buchung..." appears on `/limousine-mieten-munchen/`, Salzburg and event pages; event page says "Keine festen Pauschalpreise auf dieser Seite." Confirm whether AGB acceptance/cancellation summary must be added to the form and privacy/AGB links aligned (needs legal/business approval; not added).
- **Price claims:** airport page says "Festpreise ohne versteckte Kosten" / "Sie zahlen später nicht mehr, auch nicht bei Stau"; other pages say price is set in the individual offer. These can coexist but should be confirmed as the client's actual policy. "Kostenloses Angebot" on the homepage CTA means a free quote; confirm wording if needed.
- **Payment methods:** only the AGB lists possible methods (credit/debit/PayPal/online/bank transfer/payment to driver/invoice for business customers). The website/booking form does not state accepted methods; ETO handles payment. Confirm with ETO/client.
- **Waiting time / flight monitoring:** pages promise flight tracking and no extra cost for delays (homepage FAQ, airport copy); AGB contains detailed waiting-time rules (sections 9–11). Confirm they match actual operations; blog articles also mention free waiting time.

## Legal entity and address

`lib/business.ts`: HeyDriver GmbH, Carl-Zeiss-Ring 15a, 85737 Ismaning, Germany; phone `+498937049601`; email `info@munichlimoservice.com`; register court Amtsgericht München, HRB 230515; VAT `DE310380320`; tax number `143/145/91926`; managing director Rached Chaabane; supervisory authority Landratsamt München. Flags `addressConfirmed`, `legalEntity` etc. are true, but the pre-launch audit still lists owner confirmation as outstanding, and legal texts use "handelnd unter der Geschäftsbezeichnung Munich Limo" while site branding is "Munich Limo Service". Confirm legal wording with the owner/lawyer; not changed.

## Summary of inconsistencies / unverified claims

1. WhatsApp/mobile `+49 1577 7779110` is unconfirmed but used in links, Twilio recipient and hourly-page phone text.
2. Hours empty/unconfirmed while multiple pages claim 24/7 availability/team.
3. Fleet capacities are third-party "typical" values, explicitly unconfirmed, displayed with disclaimer.
4. Cancellation/payment terms live only in the draft AGB; booking form does not link AGB or show cancellation summary.
5. Phone display formatting `+49 893 7049601` is unusual; confirm intended format.
6. Legal entity/brand wording differs ("Munich Limo" vs "Munich Limo Service") across legal texts.
7. Email/legal/phone `confirmed` flags do not replace actual owner sign-off; booking recipient inbox not confirmed.
