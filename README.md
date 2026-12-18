# Munich Limo Service

Responsive Next.js / React / TypeScript website for Munich Limo Service. Includes 12 service pages, a Fleet index, five Fleet detail pages, Contact, About and legal drafts.

## Run

Use Node.js 22 or newer supported LTS:

```sh
npm ci
npm run dev
```

Production:

```sh
npm run build
npm start
```

Next.js respects the hosting provider's PORT environment variable. Local portable tooling under .tools/ is excluded from Git and is not required for deployment.

## Features

- Responsive white, charcoal, forest-green and champagne visual system.
- Sticky glass pill navigation, Services dropdown and optional GTranslate selector.
- Transparent hero vehicle cutouts over an illustrative Berlin map.
- Five Fleet categories with model-specific URLs, studio galleries, front/back seat views, smooth two-second loops, swipe, pause controls and reduced-motion support.
- Service photography, Other Services and Other Fleet card carousels.
- Contact/booking form with conditional fields and a sticky desktop sidebar.
- Server-side booking validation and optional automatic WhatsApp Business/email notifications.
- Metadata, schema, robots, sitemap and intentional draft noindex protection.

## Business configuration and launch status

lib/business.ts contains the confirmed phone/WhatsApp number +49 1577 7779110. Email, legal company identity, street address, hours and production domain still need confirmation. Vehicle images are generated illustrative model examples, not verified owned inventory. Capacities are typical planning figures; the actual vehicle configuration must be confirmed before booking.

Copy .env.example to .env.local locally, or enter these variables in the hosting environment. Never commit real environment files or credentials. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin. Keep SITE_READY=false until the business information, legal pages and content are approved. Set SITE_READY=true and rebuild only when ready to publish/index. Legal draft metadata remains noindex pending deliberate completion.

The optional GTranslate selector loads an external translation provider after language selection or restoration of a saved selection. Complete provider/privacy details before launch. Live translation-provider verification remains outstanding; see docs/INTERACTIONS.md.

## Automatic booking notifications

The API at /api/booking/ supports automatic business notifications via Resend email and Twilio WhatsApp Business. Each message contains all entered travel/contact details, selected Fleet, conditional flight/hour fields and special requests. Email uses a branded HTML table and a plain-text alternative. WhatsApp uses an approved template.

**Live delivery is not activated.** The recipient email, verified sender and provider credentials have not been supplied. With no configured channel, the form prepares a complete manual WhatsApp message. It does not claim that an automatic notification was sent. Once server-side credentials are configured, submitting sends the configured channels automatically and reports their individual acceptance states.

See [booking setup](docs/BOOKING-DELIVERY.md) for required environment variables, the exact template, duplicate protection, retry limits, private receipt storage and single-instance deployment requirements. API acceptance does not guarantee final inbox/device delivery. All automated delivery tests use mocks; no real message has been sent during validation.

## Deploy from GitHub to Hostinger

1. Use a Hostinger plan supporting Node.js apps; static-only hosting cannot run the booking endpoint.
2. Connect this repository and its main branch.
3. Select Node.js 22+, install with npm ci, build with npm run build, start with npm start.
4. Configure the final origin, readiness flag and delivery credentials as server environment variables.
5. Configure BOOKING_RECEIPTS_DIR as a persistent private directory outside public/, writable by a single Node process. Multiple instances require a shared receipt store/rate limiter before launch.
6. Set BOOKING_TRUST_PROXY=true only when the hosting proxy overwrites X-Forwarded-For.
7. Connect the domain, enable HTTPS and verify booking delivery, links, metadata, images and responsive layout on the real origin.

Future updates: edit, validate, commit and push, then redeploy through Hostinger. No hosting deployment is bundled with repository creation.

## Validation

```sh
npm run typecheck
npm run build
# Start the production server before browser QA.
# QA_URL defaults to http://localhost:3000
npm run qa
node scripts/booking-delivery-tests.mjs
```

Browser checks require installed Google Chrome. Additional scripts in scripts/ cover gallery loops, thumbnails, mobile cards, accessibility and mocked notification flows; several earlier redesign scripts describe superseded UI. Installation and the production build are verified locally. A GitHub Actions workflow is not included because the current publishing credential does not have workflow permissions.

The latest full QA covers 23 pages, 28 internal links and six viewport widths, plus form behavior, keyboard tabs, metadata and axe checks. Mocked notification checks cover validation, field completeness, HTML escaping, both API payloads, partial failures and retry safeguards. See docs/qa/ and docs/EXPANDED-FLEET-SERVICES.md. Automated checks do not establish full WCAG conformance or real-user Core Web Vitals.

## Assets and private data

public/ contains local production assets. Original illustrative image sources and portable processing manifests are retained in docs/assets/. Source preparation scripts use those checked-in assets. Runtime receipts, environment secrets, dependencies, builds, local tools and TypeScript cache files are ignored by Git.

