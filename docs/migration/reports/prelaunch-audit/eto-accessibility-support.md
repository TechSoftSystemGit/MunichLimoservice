# ETO booking iframe accessibility · findings and technical support report

Date: 18 December 2026
Provider: ETO booking system embedded at `https://app.munichlimoservice.com/booking?site_key=b10456207da2cb6b8e871581f8dd27b2`
Evidence: `eto-iframe-axe.json`, `eto-dom-evidence.json` (captured inside the ETO frame with axe-core on 18 December 2026)

## Summary

- The host website passes axe (0 violations, WCAG 2.0/2.1/2.2 A/AA) across all 45 canonical pages.
- The ETO iframe is a separate cross-origin document (`lang="en-GB"`, title `Booking - Munich Limo Service`). Its markup is served by `app.munichlimoservice.com`. We did not edit it or bypass cross-origin rules.
- **Seven critical or serious axe rules remain inside the ETO iframe** (10 nodes), plus four moderate/best-practice findings when those tags are included.
- No documented ETO embed setting or URL parameter was found in the supplied integration that can change these labels, ARIA attributes, or the default language. The provider URL only contains `site_key`. This must be confirmed and fixed by ETO support or configured in ETO's admin if ETO offers that option.
- The iframe is **not fully accessible**. Do not claim WCAG conformance for the embedded booking flow until ETO remediates and a new axe scan passes.

## Critical / serious findings (WCAG 2.x A/AA tags)

| # | axe rule | Impact | Nodes | Element / target | Observed cause | Suggested ETO fix |
|---|---|---|---|---|---|---|
| 1 | `aria-required-attr` | critical | 2 | `#etoRoute1CategoryStartTypeahead`, `#etoRoute1CategoryEndTypeahead` (`input[role="combobox"]`) | `role="combobox"` has no `aria-controls` and no `aria-expanded`. | Add `aria-controls="<listbox-id>"` pointing to the suggestion list and `aria-expanded="false/true"`; or remove `role="combobox"` if the ARIA combobox pattern is not implemented. |
| 2 | `aria-valid-attr-value` | critical | 2 | Same two inputs | `aria-activedescendant=""` is empty and `aria-owns` must reference an existing element. | Omit `aria-activedescendant` when no option is active; ensure `aria-owns`/`aria-controls` IDs exist in the DOM. |
| 3 | `image-alt` | critical | 1 | `.dropdown-toggle > img.language-flag` | Flag image has no `alt` attribute. | Add `alt=""` (decorative, because the button also shows "English") or an alt text such as "English". |
| 4 | `label-title-only` | serious | 2 | Same two typeahead inputs | The inputs expose only `placeholder`/`title`; there is no associated visible label. | Add a real `<label for="etoRoute1CategoryStartTypeahead">` and `<label for="etoRoute1CategoryEndTypeahead">` (or a visible label plus visually hidden text). Keep `title` as an extra hint only. |
| 5 | `label` | critical | 2 | `.tt-hint` inputs inside both typeahead containers (`readonly`, `tabindex="-1"`) | The Typeahead.js hint inputs have no label, `aria-label`, or `aria-hidden`. Axe still evaluates them as form controls. | Add `aria-hidden="true"` to the hint inputs (they are visual mirror inputs) or give them labels; verify keyboard and screen-reader behaviour after the change. |
| 6 | `link-name` | serious | 1 | `#etoRoute1SwapLocationsButton` (`a[href="#"]`) | Link contains only `<span class="ion-arrow-swap">` and `title=""`; no accessible name. | Add `aria-label="Abhol- und Zielort tauschen"` (and a non-empty `title` if desired); add `role="button"` or use a `<button>` element. |
| 7 | `select-name` | critical | 2 | `#etoRoute1DateGhostTimeBox .combodate select.hour` and `select.minute` | Time selects have no label or accessible name. | Add `aria-label="Stunde"` / `"Minute"` or associate visible labels (`for`/`id`). |

### Additional moderate / best-practice findings in the current frame

- `meta-viewport` (moderate): the ETO iframe viewport meta restricts zoom/scaling. Remove `user-scalable=no` / `maximum-scale` restrictions.
- `landmark-one-main` (moderate): no `<main>` landmark in the ETO document.
- `page-has-heading-one` (moderate): no level-one heading in the ETO document.
- `region` (moderate): 9 content nodes are outside landmarks.

## Language and configuration observations

- The ETO frame currently opens in **English** (`lang="en-GB"`, "Enter a pickup location", "English" language button), while the website is German (`lang="de"`).
- ETO's own language menu links to `/locale/de-DE?language_context=widget&site_key=...`; German is available inside ETO.
- **Action for ETO:** set the default language for this `site_key` to German (`de-DE`) if ETO admin supports it, or confirm the official URL parameter for the embed. The current URL only has `site_key`. Do not guess undocumented parameters.

## Accessible alternatives already provided on the host site

- Phone link `tel:+498937049601` with visible number `+49 893 7049601` (homepage intro, `/book-online/`, contact page, footer).
- Native accessible contact form (`BookingForm`) with labels, fieldsets, validation, consent and prepared-summary state on `/kontakt/` and the homepage; it does not submit a real booking while email/WhatsApp delivery is not configured.
- WhatsApp link (number confirmation still pending from the client).
- Direct ETO link "In neuem Fenster öffnen" and fallback links beside the embed.
- Consent gate before ETO load: visitors can choose "Ohne externes System anfragen" and never load the third-party iframe.
- The external embed is clearly marked "Buchungssystem von ETO · Externer Anbieter".

## Support request text for ETO

Subject: Accessibility remediation and German default language for embedded booking iframe (site_key `b10456207da2cb6b8e871581f8dd27b2`)

Hello ETO Support,

We embed your booking page on `https://munichlimoservice.com` (currently tested locally with the same `site_key`). Our host website passes axe WCAG 2.0/2.1/2.2 A/AA checks, but your iframe at `https://app.munichlimoservice.com/booking?site_key=b10456207da2cb6b8e871581f8dd27b2` reports seven critical/serious axe findings:

1. `aria-required-attr` on `#etoRoute1CategoryStartTypeahead` and `#etoRoute1CategoryEndTypeahead` — combobox inputs are missing required ARIA attributes (`aria-controls`/`aria-expanded`).
2. `aria-valid-attr-value` on both inputs — empty `aria-activedescendant=""` and/or invalid `aria-owns` reference.
3. `image-alt` on `.dropdown-toggle > img.language-flag` — language flag image has no `alt`.
4. `label-title-only` on both typeahead inputs — no visible/associated `<label>`, only placeholder/title.
5. `label` on both `.tt-hint` hint inputs — no accessible label or `aria-hidden`.
6. `link-name` on `#etoRoute1SwapLocationsButton` — icon-only link with empty `title` and no accessible name.
7. `select-name` on `.hour` and `.minute` selects in `#etoRoute1DateGhostTimeBox` — no accessible name.

Additional best-practice findings: `meta-viewport` (zoom restricted), missing `<main>` landmark, no `<h1>`, and 9 nodes outside landmarks.

Requests:
1. Please confirm whether these can be fixed in the ETO booking widget product or configured in our ETO account (custom labels/ARIA/JS/CSS). We cannot change cross-origin iframe markup from our site.
2. Please provide a remediation plan and timeline, and confirm whether any official embed configuration option exists for labels/accessibility.
3. Please set the default language for this `site_key` to German (`de-DE`), or tell us the official embed parameter. The iframe currently opens in English (`en-GB`).
4. Until remediation, please confirm that phone/email contact and our own enquiry form remain the recommended accessible booking path for screen-reader users.

Thank you.

## Verification note

After ETO changes, rerun axe inside the frame and save a new `eto-dom-evidence.json` / `eto-iframe-axe.json`. Only then update the audit checklist; do not claim the third-party iframe is accessible before that pass.
