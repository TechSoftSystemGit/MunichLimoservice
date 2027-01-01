import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Arrow } from '@/components/ui';
import { business, ready, whatsappUrl } from '@/lib/business';
import {
  booking,
  categories,
  chapters,
  chauffeurs,
  faq,
  fleet,
  hero,
  pricing,
  process,
  venues,
  welcome,
  why,
} from './copy';
import styles from './event.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/event-chauffeur-munchen/';
const serviceName = 'Event Chauffeur München';
const title = 'Event Chauffeur München | Business, Hochzeit & VIP';
const description =
  'Event Chauffeur München für Hochzeiten, Messen, Galas und VIP-Veranstaltungen. Entdecken Sie unseren professionellen Chauffeurservice in München.';
const heroImage = '/images/service-event.webp';
const heroAlt =
  'Chauffeur öffnet die Tür einer schwarzen Mercedes-Benz S-Klasse vor einem festlichen Empfang im abendlichen München.';
const weddingImage = '/images/service-wedding.webp';
const weddingAlt =
  'Mercedes-Benz S-Klasse mit Hochzeitsschmuck vor einem historischen Gebäude, während das Brautpaar zum Empfang geht.';
const ogImage = '/images/og-event-chauffeur.webp';
const ogAlt =
  'Schwarze Mercedes-Benz S-Klasse mit Chauffeur vor einem festlichen Veranstaltungsort in München.';
const email = 'info@munichlimoservice.com';
const address = 'Carl-Zeiss-Ring 15a, 85737 Ismaning';
const phone = `tel:${business.phoneInternational}`;
const bookingText = booking.final.replace('{{phone}}', business.phoneDisplay);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: ready && business.siteUrl === origin, follow: true },
  openGraph: {
    title,
    description,
    url,
    siteName: business.name,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: origin + ogImage, width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [origin + ogImage] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url,
      name: title,
      description,
      inLanguage: 'de-DE',
      mainEntity: { '@id': url + '#service' },
    },
    {
      '@type': 'Service',
      '@id': url + '#service',
      url,
      name: serviceName,
      description,
      serviceType:
        'Chauffeurservice für Veranstaltungen, Messen, Hochzeiten und VIP-Transfers in München',
      provider: { '@id': origin + '/#organization', name: business.name },
      areaServed: [
        { '@type': 'City', name: 'München' },
        { '@type': 'AdministrativeArea', name: 'Bayern' },
        { '@type': 'Country', name: 'Deutschland' },
      ],
    },
  ],
};

const links: Record<string, string> = {
  'Limousinenservice München': '/',
  'Chauffeurservice München': '/',
  'Flughafentransfer München Limousine': '/limousinenservice-flughafen-munchen/',
  'Business Chauffeur München': '/business-chauffeur-munchen/',
  'Executive Chauffeur München': '/business-chauffeur-munchen/',
  'Chauffeurservice stundenweise München': '/chauffeurservice-stundenweise-munchen/',
  'Limousine mieten München': '/limousine-mieten-munchen/',
  'Limousinenservice München Salzburg': '/limousinenservice-munchen-salzburg/',
  'Privater Fahrer München': '/limousine-mieten-munchen/',
  'Messe München': 'https://messe-muenchen.de/',
  'Allianz Arena': 'https://allianz-arena.com/en',
  'Messe München Anreise': '/blog/messe-munchen-anreise/',
};

const glyphs: Record<string, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18M8 14h2m4 0h2M8 18h2" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="m9 9 2-4h4l2 4" />
    </>
  ),
  star: <path d="m12 3 2.8 6 6.2.8-4.6 4.3 1.2 6.1L12 17l-5.6 3.2 1.2-6.1L3 9.8 9.2 9 12 3Z" />,
  glass: (
    <>
      <path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3Z" />
      <path d="M12 13v7M9 21h6" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  plane: <path d="m3 13 7 1 6 7 2-1-3-8 6-6c2-2 0-4-2-2l-6 6-8-3-1 2 7 6-1 7" />,
  train: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="2" />
      <path d="M5 10h14M9 21l2-4m4 4-2-4M8 7h.01M16 7h.01" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="m8 13-2 8 6-3 6 3-2-8M10 9l1.5 1.5L14 7.5" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  car: (
    <>
      <path d="M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18" />
      <path d="M7 15h1m8 0h1" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="19" r="2" />
      <path d="M6 7v7a4 4 0 0 0 4 4h6M8 5h6a4 4 0 0 1 0 8h-3" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="m11 11 9 9M17 17l2-2M14 14l2-2" />
    </>
  ),
  luggage: (
    <>
      <rect x="5" y="7" width="14" height="14" rx="1" />
      <path d="M9 7V4h6v3M9 11v6m6-6v6M3 11h2m14 0h2" />
    </>
  ),
  hotel: (
    <>
      <path d="M4 21V5h10v16M14 9h6v12M7 9h1m3 0h1M7 13h1m3 0h1M7 17h1m3 0h1M17 13h1m-1 4h1" />
      <path d="M2 21h20" />
    </>
  ),
};

function Glyph({ type, className = '' }: { type: string; className?: string }) {
  return (
    <span className={`${styles.glyph} ${className}`.trim()} aria-hidden="true">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyphs[type] ?? glyphs.pin}
      </svg>
    </span>
  );
}

function Prose({
  paragraphs,
  className = '',
}: {
  paragraphs: readonly string[];
  className?: string;
}) {
  return (
    <div className={`${styles.prose} ${className}`.trim()}>
      {paragraphs.map(paragraph => (
        <p key={paragraph}>
          {paragraph.split(/\[\[(.*?)\]\]/).map((piece, index) => {
            if (index % 2 === 0) return piece;
            const href = links[piece];
            if (!href) return piece;
            const external = !href.startsWith('/') && !href.startsWith(origin);
            return (
              <a
                key={index}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {piece}
              </a>
            );
          })}
        </p>
      ))}
    </div>
  );
}

const categoryMeta: Record<string, { icon: string; href: string; index: string }> = {
  business: { icon: 'calendar', href: '#business', index: '01' },
  messe: { icon: 'mic', href: '#veranstaltungsorte', index: '02' },
  wedding: { icon: 'rings', href: '#hochzeit', index: '03' },
  vip: { icon: 'star', href: '#vip', index: '04' },
  private: { icon: 'glass', href: '#hochzeit', index: '05' },
};

const standardIcons = ['badge', 'user', 'pin', 'shield', 'check', 'car'];

export default function EventChauffeurPage() {
  return (
    <main id="main" lang="de-DE" className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <section className={`section ${styles.hero}`} data-section="hero" aria-labelledby="hero-title">
        <div className={styles.heroArc} aria-hidden="true">
          <svg viewBox="0 0 900 900" fill="none">
            <circle cx="640" cy="330" r="300" />
            <circle cx="640" cy="330" r="380" />
            <circle cx="640" cy="330" r="460" />
          </svg>
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>
              <span>München</span>
              <span className={styles.kickerRule} aria-hidden="true" />
              <span>Event · Chauffeur</span>
            </p>
            <h1 id="hero-title">
              Event Chauffeur
              <span>München</span>
            </h1>
            <p className={styles.heroSub}>{hero.subtitle}</p>
            <p className={styles.heroLead}>{hero.lead}</p>
            <div className={styles.heroActions}>
              <a className="button" href="#anfrage">
                Eventfahrt anfragen <Arrow diagonal />
              </a>
              <a className={`text-link ${styles.heroSecondary}`} href="#leistungen">
                Chauffeurservice entdecken <Arrow />
              </a>
            </div>
            <p className={styles.heroNote}>{hero.note}</p>
          </div>

          <figure className={styles.heroFigure}>
            <div className={styles.heroMedia}>
              <Image
                src={heroImage}
                alt={heroAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 900px) 92vw, (max-width: 1400px) 44vw, 620px"
                className={styles.heroImage}
              />
            </div>
            <figcaption>Festlicher Empfang · Ankunft mit Chauffeur</figcaption>
            <dl className={styles.heroCard}>
              {hero.facts.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Eventfahrt <em>online buchen</em></>}
        lead="Nennen Sie Anlass, Abholzeit und Fahrzeugklasse im Buchungssystem von ETO. Hochzeiten und besondere Abläufe stimmen wir danach persönlich mit Ihnen ab."
        tone="paper"
      />
      <GoogleReviews/>

      <section
        className={`section ${styles.categories}`}
        id="anlaesse"
        data-section="categories"
        aria-labelledby="categories-title"
      >
        <div className={styles.categoriesHead}>
          <div>
            <p className="eyebrow">ANLÄSSE</p>
            <h2 id="categories-title">
              Fünf Anlässe, <em>ein Anspruch</em>
            </h2>
          </div>
          <p className={styles.categoriesIntro}>{categories.intro}</p>
        </div>
        <nav className={styles.categoryStrip} aria-label="Veranstaltungsarten">
          {categories.items.map(item => {
            const meta = categoryMeta[item.key];
            return (
              <a key={item.key} className={styles.category} href={meta.href}>
                <span className={styles.categoryIndex} aria-hidden="true">
                  {meta.index}
                </span>
                <Glyph type={meta.icon} className={styles.categoryIcon} />
                <span className={styles.categoryLabel}>{item.label}</span>
                <span className={styles.categoryText}>{item.text}</span>
                <span className={styles.categoryArrow} aria-hidden="true">
                  <Arrow diagonal />
                </span>
              </a>
            );
          })}
        </nav>
      </section>

      <section
        className={`section ${styles.welcome}`}
        id="willkommen"
        data-section="welcome"
        aria-labelledby="welcome-title"
      >
        <div className={styles.welcomeTop}>
          <h2 id="welcome-title">
            Willkommen bei Munich Limo Service – Ihr zuverlässiger{' '}
            <em>Event Chauffeur in München</em>
          </h2>
          <div className={styles.welcomeMeta}>
            <p className={styles.metaLabel}>STANDORT</p>
            <p className={styles.metaValue}>Ismaning · München</p>
            <p className={styles.metaCoords}>48.14° N · 11.58° O</p>
          </div>
        </div>

        <div className={styles.welcomeBody}>
          <p className={styles.welcomeStatement}>
            Wir kennen die Straßen, die zu Ihrem Anlass führen.
          </p>
          <div className={styles.welcomeText}>
            <Prose paragraphs={welcome.paragraphs} />
            <Prose paragraphs={[welcome.homeLink]} className={styles.welcomeLink} />
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.venues}`}
        id="veranstaltungsorte"
        data-section="venues"
        aria-labelledby="venues-title"
      >
        <div className={styles.venuesHead}>
          <p className="eyebrow">VERANSTALTUNGSORTE</p>
          <h2 id="venues-title">
            Professionelle Chauffeurservices für jede{' '}
            <em>Veranstaltung in München</em>
          </h2>
          <Prose paragraphs={venues.paragraphs} />
        </div>

        <div className={styles.directory}>
          <article className={styles.directoryColumn}>
            <header className={styles.directoryHead}>
              <span className={styles.directoryCode} aria-hidden="true">
                A
              </span>
              <h3>Ankunft in München</h3>
              <span className={styles.directoryCount}>04</span>
            </header>
            <ul className={styles.directoryList}>
              {venues.arrival.map(([name, text], index) => (
                <li key={name}>
                  <Glyph
                    type={index === 0 ? 'plane' : 'train'}
                    className={styles.directoryIcon}
                  />
                  <div>
                    <p className={styles.directoryName}>{name}</p>
                    <p className={styles.directoryText}>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.directoryColumn}>
            <header className={styles.directoryHead}>
              <span className={styles.directoryCode} aria-hidden="true">
                B
              </span>
              <h3>Ziele in der Stadt</h3>
              <span className={styles.directoryCount}>05</span>
            </header>
            <ul className={styles.directoryList}>
              {venues.destinations.map(([name, text]) => (
                <li key={name}>
                  <Glyph type="pin" className={styles.directoryIcon} />
                  <div>
                    <p className={styles.directoryName}>{name}</p>
                    <p className={styles.directoryText}>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className={styles.venuesFoot}>
          <Prose paragraphs={[venues.airportLink]} />
          <Prose paragraphs={['Aktuelle Termine und Öffnungszeiten: [[Messe München]].']} />
        </div>
        <p className={styles.sectionNote}>{venues.note}</p>
      </section>

      <section
        className={`section ${styles.chapters}`}
        id="leistungen"
        data-section="chapters"
        aria-labelledby="chapters-title"
      >
        <div className={styles.chaptersHead}>
          <div>
            <p className="eyebrow">DREI ERFAHRUNGEN</p>
            <h2 id="chapters-title">
              Drei Anlässe, drei <em>Ansprüche an die Ankunft</em>
            </h2>
          </div>
          <p className={styles.chaptersIntro}>{chapters.intro}</p>
        </div>

        <article className={styles.business} id="business" aria-labelledby="business-title">
          <div className={styles.businessCopy}>
            <p className={styles.chapterLabel}>A · BUSINESS</p>
            <h3 id="business-title">{chapters.business.title}</h3>
            <Prose paragraphs={chapters.business.paragraphs} />
            <Prose paragraphs={[chapters.business.link]} className={styles.chapterLink} />
          </div>
          <div className={styles.schedule}>
            <p className={styles.scheduleLabel}>{chapters.business.scheduleLabel}</p>
            <ul>
              {chapters.business.schedule.map((entry, index) => (
                <li key={entry}>
                  <span className={styles.scheduleNo} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
            <p className={styles.scheduleNote}>
              Orte, die wir auf Wunsch in die Fahrtplanung aufnehmen.
            </p>
          </div>
        </article>

        <article className={styles.wedding} id="hochzeit" aria-labelledby="wedding-title">
          <figure className={styles.weddingFigure}>
            <Image
              src={weddingImage}
              alt={weddingAlt}
              width={627}
              height={627}
              loading="lazy"
              sizes="(max-width: 900px) 92vw, (max-width: 1300px) 40vw, 520px"
            />
            <figcaption>{chapters.wedding.caption}</figcaption>
          </figure>
          <div className={styles.weddingCopy}>
            <p className={styles.chapterLabel}>B · HOCHZEIT & GALA</p>
            <h3 id="wedding-title">{chapters.wedding.title}</h3>
            <Prose paragraphs={chapters.wedding.paragraphs} />
            <div className={styles.hotels}>
              <p className={styles.hotelsLabel}>{chapters.wedding.hotelsLabel}</p>
              <ul>
                {chapters.wedding.hotels.map(hotel => (
                  <li key={hotel}>
                    <Glyph type="hotel" />
                    <span>{hotel}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <article className={styles.vip} id="vip" aria-labelledby="vip-title">
          <div className={styles.vipHead}>
            <p className={styles.chapterLabel}>C · VIP</p>
            <h3 id="vip-title">{chapters.vip.title}</h3>
            <p className={styles.vipQuote}>Diskretion beginnt, bevor die Tür aufgeht.</p>
          </div>
          <div className={styles.vipBody}>
            <Prose paragraphs={chapters.vip.paragraphs} />
            <ul className={styles.vipVenues} aria-label="Besondere Veranstaltungsorte">
              {chapters.vip.venues.map(venue => (
                <li key={venue}>{venue}</li>
              ))}
            </ul>
            <Prose paragraphs={[chapters.vip.link]} className={styles.chapterLink} />
          </div>
        </article>
      </section>

      <section
        className={`section ${styles.process}`}
        id="ablauf"
        data-section="process"
        aria-labelledby="process-title"
      >
        <div className={styles.processGrid}>
          <div className={styles.processIntro}>
            <p className="eyebrow">ABLAUF</p>
            <h2 id="process-title">
              So funktioniert Ihr <em>Event Chauffeur Service München</em>
            </h2>
            <p>{process.intro}</p>
            <p className={styles.processAside}>
              Sie können früh oder kurzfristig anfragen. Wir prüfen jeden Wunsch einzeln und
              bestätigen die Verfügbarkeit persönlich.
            </p>
          </div>

          <ol className={styles.timeline}>
            {process.steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.timelineNo} aria-hidden="true">
                  0{index + 1}
                </span>
                <div className={styles.timelineBody}>
                  <h3>{step.title}</h3>
                  <p>
                    {step.text.split(/\[\[(.*?)\]\]/).map((piece, pieceIndex) => {
                      if (pieceIndex % 2 === 0) return piece;
                      const href = links[piece];
                      if (!href) return piece;
                      return (
                        <a key={pieceIndex} href={href}>
                          {piece}
                        </a>
                      );
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className={styles.sectionNote}>{process.note}</p>
      </section>

      <section
        className={`section ${styles.chauffeurs}`}
        id="chauffeurs"
        data-section="chauffeurs"
        aria-labelledby="chauffeurs-title"
      >
        <div className={styles.chauffeursGrid}>
          <div className={styles.chauffeursLead}>
            <p className="eyebrow">DIE FAHRER</p>
            <h2 id="chauffeurs-title">
              Unsere erfahrenen <em>Chauffeure in München</em>
            </h2>
            <blockquote className={styles.chauffeurQuote}>{chauffeurs.quote}</blockquote>
          </div>
          <Prose paragraphs={chauffeurs.paragraphs} className={styles.chauffeursProse} />
        </div>

        <div className={styles.standards}>
          <p className={styles.standardsLabel}>{chauffeurs.standardsLabel}</p>
          <ul>
            {chauffeurs.standards.map(([name, text], index) => (
              <li key={name}>
                <Glyph type={standardIcons[index]} />
                <div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`section ${styles.pricing}`}
        id="preise"
        data-section="pricing"
        aria-labelledby="pricing-title"
      >
        <div className={styles.pricingGrid}>
          <div className={styles.pricingCopy}>
            <p className="eyebrow">PREISE</p>
            <h2 id="pricing-title">
              Transparente Preise für Ihren{' '}
              <em>Event Chauffeur München</em>
            </h2>
            <Prose paragraphs={pricing.paragraphs} />
          </div>

          <div className={styles.quoteCard}>
            <span className={styles.quoteStamp} aria-hidden="true">
              Unverbindlich
            </span>
            <p className={styles.quoteLabel}>{pricing.quoteLabel}</p>
            <p className={styles.quoteTitle}>{pricing.quoteTitle}</p>
            <dl className={styles.quoteRows}>
              {pricing.rows.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.quoteNote}>{pricing.quoteNote}</p>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.why}`}
        id="warum"
        data-section="why"
        aria-labelledby="why-title"
      >
        <div className={styles.whyHead}>
          <div>
            <p className="eyebrow">WARUM MUNICH LIMO SERVICE</p>
            <h2 id="why-title">
              Warum unseren <em>Event Chauffeur München</em> wählen?
            </h2>
          </div>
          <div className={styles.whyIntro}>
            <p>{why.intro}</p>
            <Prose paragraphs={[why.homeLink]} />
          </div>
        </div>

        <div className={styles.benefits}>
          {why.benefits.map((benefit, index) => (
            <article
              key={benefit.key}
              className={`${styles.benefit} ${styles['benefit' + index]}`}
            >
              <Glyph
                type={['user', 'clock', 'car', 'route'][index]}
                className={styles.benefitIcon}
              />
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`section ${styles.fleet}`}
        id="flotte"
        data-section="fleet"
        aria-labelledby="fleet-title"
      >
        <div className={styles.fleetHead}>
          <div>
            <p className="eyebrow">DIE FLOTTE</p>
            <h2 id="fleet-title">
              Unsere Luxusflotte für <em>Event Chauffeur Services in München</em>
            </h2>
          </div>
          <p className={styles.fleetIntro}>{fleet.intro}</p>
        </div>

        <div className={styles.fleetRows}>
          {fleet.vehicles.map((vehicle, index) => (
            <article
              key={vehicle.bookingClass}
              className={`${styles.vehicle} ${styles['vehicle' + index]}`}
            >
              <figure className={styles.vehicleFigure}>
                <Image
                  src={vehicle.image}
                  alt={vehicle.alt}
                  width={1200}
                  height={640}
                  loading="lazy"
                  sizes="(max-width: 900px) 88vw, (max-width: 1400px) 46vw, 600px"
                />
              </figure>
              <div className={styles.vehicleBody}>
                <p className={styles.vehicleLabel}>{vehicle.label}</p>
                <h3>{vehicle.model}</h3>
                <p className={styles.vehicleText}>{vehicle.text}</p>
                <p className={styles.vehicleUse}>{vehicle.use}</p>
                <a
                  className={styles.vehicleLink}
                  href={'?klasse=' + encodeURIComponent(vehicle.bookingClass) + '#anfrage'}
                >
                  {vehicle.name} anfragen <Arrow diagonal />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.sectionNote}>{fleet.note}</p>
      </section>

      <section
        className={`section ${styles.booking}`}
        id="buchung"
        data-section="booking"
        aria-labelledby="booking-title"
      >
        <div className={styles.bookingHead}>
          <div>
            <p className="eyebrow">IHRE ANFRAGE</p>
            <h2 id="booking-title">
              Buchen Sie noch heute Ihren <em>Event Chauffeur München</em>
            </h2>
            <p className={styles.bookingLead}>{booking.lead}</p>
          </div>
          <p className={styles.bookingNote}>{booking.note}</p>
        </div>

        <div className={styles.bookingGrid}>
          <div className={styles.bookingForm}>
            <BookingForm initialService="Event / VIP" />
          </div>

          <aside className={styles.bookingAside} aria-label="Event-Checkliste und Kontakt">
            <p className="eyebrow">EVENT-CHECKLISTE</p>
            <h3>Was wir für Ihr Angebot brauchen</h3>
            <ul className={styles.checklist}>
              {booking.checklist.map(item => (
                <li key={item}>
                  <Glyph type="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className={styles.bookingContacts}>
              <li>
                <a href={phone}>
                  <span>{business.phoneDisplay}</span>
                  <Arrow diagonal />
                </a>
              </li>
              <li>
                <a href={'mailto:' + email}>
                  <span>{email}</span>
                  <Arrow diagonal />
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <span>WhatsApp</span>
                  <WhatsAppIcon />
                </a>
              </li>
              <li>
                <span className={styles.contactAddress}>{address}</span>
              </li>
            </ul>
            <p className={styles.bookingDisclaimer}>{booking.disclaimer}</p>
          </aside>
        </div>
      </section>

      <section
        className={`section ${styles.faq}`}
        id="faq"
        data-section="faq"
        aria-labelledby="faq-title"
      >
        <div className={styles.faqGrid}>
          <div className={styles.faqHead}>
            <p className="eyebrow">FRAGEN & ANTWORTEN</p>
            <h2 id="faq-title">
              Häufig gestellte <em>Fragen</em>
            </h2>
            <p>
              Wenn Ihre Frage hier nicht steht, erreichen Sie uns per E-Mail oder WhatsApp.
            </p>
          </div>
          <div className={styles.faqList}>
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  <h3>{question}</h3>
                  <span className={styles.faqPlus} aria-hidden="true" />
                </summary>
                <Prose paragraphs={[answer]} />
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.finalCta}`}
        data-section="cta"
        aria-labelledby="cta-title"
      >
        <div className={styles.ctaFrame} aria-hidden="true">
          <span className={styles.ctaFrameTop} />
          <span className={styles.ctaFrameBottom} />
          <svg viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="120" />
            <circle cx="200" cy="200" r="168" />
          </svg>
        </div>
        <div className={styles.ctaInner}>
          <p className="eyebrow">IHRE VERANSTALTUNG</p>
          <h2 id="cta-title">
            Ihre Veranstaltung verdient eine <em>ruhige Ankunft.</em>
          </h2>
          <p>{bookingText}</p>
          <p className={styles.ctaClosing}>{booking.closing}</p>
          <div className={styles.ctaActions}>
            <a className="button" href="#anfrage">
              Eventfahrt anfragen <Arrow diagonal />
            </a>
            <a className={`text-link ${styles.ctaCall}`} href={phone}>
              Jetzt anrufen <Arrow diagonal />
            </a>
            <a
              className={`text-link ${styles.ctaWhatsApp}`}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <WhatsAppIcon />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
