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
  advantages,
  airport,
  booking,
  cities,
  faq,
  fleetCopy,
  hero,
  journey,
  solutions,
  trust,
  why,
} from './copy';
import JourneySelector from './JourneySelector';
import styles from './salzburg.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/limousinenservice-munchen-salzburg/';
const serviceName = 'Limousinenservice München Salzburg';
const title = 'Limousinenservice München Salzburg | Privater Chauffeur';
const description =
  'Privater Limousinenservice von München nach Salzburg und zurück. Reisen Sie mit erfahrenen Chauffeuren und komfortablen Mercedes-Fahrzeugen. Jetzt anfragen.';
const heroImage = '/images/service-city-to-city.webp';
const heroAlt =
  'Schwarze Mercedes-Benz S-Klasse fährt auf einer Landstraße zwischen München und Salzburg.';
const ogImage = '/images/hero-first-class.webp';
const ogAlt = 'Schwarze Mercedes-Benz S-Klasse für den privaten Chauffeurservice München Salzburg.';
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
    images: [{ url: origin + ogImage, width: 1200, height: 640, alt: ogAlt }],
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
      serviceType: 'Grenzüberschreitender Chauffeurservice und Privattransfer München–Salzburg',
      provider: { '@id': origin + '/#organization', name: business.name },
      areaServed: [
        { '@type': 'City', name: 'München' },
        { '@type': 'City', name: 'Salzburg' },
        { '@type': 'AdministrativeArea', name: 'Bayern' },
        { '@type': 'AdministrativeArea', name: 'Land Salzburg' },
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
  'Privater Fahrer München': '/limousine-mieten-munchen/',
  'Event Chauffeur München': origin + '/event-chauffeur-munchen/',
  'Flughafen München (MUC)': 'https://www.munich-airport.de/',
  'Reiseinformationen für Salzburg': 'https://www.salzburg.info/en/travel-info',
  'Was kostet ein Limousinenservice in München?': '/blog/was-kostet-ein-limousinenservice-in-munchen/',
};

const glyphs: Record<string, ReactNode> = {
  pin: (
    <>
      <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.4" />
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
  plane: <path d="m3 13 7 1 6 7 2-1-3-8 6-6c2-2 0-4-2-2l-6 6-8-3-1 2 7 6-1 7" />,
  flag: (
    <>
      <path d="M5 21V4" />
      <path d="M5 5h11l-2 4 2 4H5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  case: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="1" />
      <path d="M8 7V3h8v4M3 12h18M10 12v3h4v-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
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
  mountain: (
    <>
      <path d="m3 19 6-11 4 7 2-3 6 7H3Z" />
      <path d="m7.5 12 1.5 1 1.5-1" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="2" />
      <path d="M5 10h14M9 21l2-4m4 4-2-4M8 7h.01M16 7h.01" />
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
        {glyphs[type] ?? glyphs.route}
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

function SectionHead({
  eyebrow,
  title,
  accent,
  id,
  intro,
  className = '',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  id: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={`${styles.sectionHead} ${className}`.trim()}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>
          {title}
          {accent ? (
            <>
              {' '}
              <em>{accent}</em>
            </>
          ) : null}
        </h2>
      </div>
      {intro ? <p className={styles.headIntro}>{intro}</p> : null}
    </div>
  );
}

const solutionIcons: Record<string, string> = {
  airport: 'plane',
  business: 'case',
  executive: 'shield',
  hourly: 'route',
};

export default function SalzburgPage() {
  return (
    <main id="main" lang="de-DE" className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <section className={`section ${styles.hero}`} data-section="hero" aria-labelledby="hero-title">
        <div className={styles.heroMap} aria-hidden="true">
          <svg viewBox="0 0 900 700" fill="none">
            <path d="M34 590c95-80 120-224 244-250s157 84 264 26 132-182 300-206" />
            <path d="M-20 646c122-84 150-238 286-266s182 88 298 20S710 224 922 198" />
            <path d="M88 520c82-66 108-190 214-214s140 72 236 22 118-156 270-178" />
            <path d="M136 736c96-92 132-244 264-274s172 88 284 30 156-166 278-190" />
            <circle cx="278" cy="340" r="4" />
            <circle cx="542" cy="366" r="4" />
          </svg>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>
              <span>MUC</span>
              <span className={styles.kickerRule} aria-hidden="true" />
              <span>SZG</span>
              <span className={styles.kickerText}>Grenzüberschreitender Chauffeurservice</span>
            </p>
            <h1 id="hero-title">
              Limousinenservice <span>München Salzburg</span>
            </h1>
            <p className={styles.heroLead}>{hero.lead}</p>
            <p className={styles.heroNote}>{hero.note}</p>
            <div className={styles.heroActions}>
              <a className="button" href="#anfrage">
                Fahrt anfragen <Arrow diagonal />
              </a>
              <a className={`text-link ${styles.heroSecondary}`} href="#reise">
                Die Reise ansehen <Arrow />
              </a>
            </div>
            <dl className={styles.heroFacts}>
              <div>
                <dt>Strecke</dt>
                <dd>München – Salzburg</dd>
              </div>
              <div>
                <dt>Fahrzeug</dt>
                <dd>Mercedes-Flotte</dd>
              </div>
              <div>
                <dt>Anfrage</dt>
                <dd>Rund um die Uhr möglich</dd>
              </div>
            </dl>
          </div>

          <figure className={styles.heroFigure}>
            <Image
              src={heroImage}
              alt={heroAlt}
              fill
              preload
              sizes="(max-width: 900px) 92vw, (max-width: 1400px) 46vw, 660px"
              className={styles.heroImage}
            />
            <figcaption>
              <span>Unterwegs zwischen München und Salzburg</span>
              <span>Mercedes-Benz S-Klasse oder vergleichbar</span>
            </figcaption>
          </figure>
        </div>

        <div className={styles.heroRoute} aria-hidden="true">
          <span>München</span>
          <span className={styles.routeLine} />
          <span className={styles.routeMid}>A8</span>
          <span className={styles.routeLine} />
          <span>Salzburg</span>
        </div>
      </section>

      <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>München – Salzburg <em>online buchen</em></>}
        lead="Buchen Sie Ihre Fahrt von München nach Salzburg mit Abholzeit und Fahrzeugklasse im Buchungssystem von ETO."
        tone="forest"
      />
      <GoogleReviews/>

      <section
        className={`section ${styles.journey}`}
        id="reise"
        data-section="journey"
        aria-labelledby="journey-title"
      >
        <SectionHead
          eyebrow="DIE REISE"
          title="Von München nach Salzburg in"
          accent="drei Etappen"
          id="journey-title"
          intro={journey.intro}
        />
        <ol className={styles.stages}>
          {journey.stages.map((stage, index) => (
            <li key={stage.title}>
              <span className={styles.stageMarker} aria-hidden="true" />
              <Glyph type={['pin', 'route', 'flag'][index]} className={styles.stageIcon} />
              <h3>
                <span className={styles.stageNo} aria-hidden="true">
                  0{index + 1}
                </span>
                {stage.title}
              </h3>
              <p>{stage.text}</p>
            </li>
          ))}
        </ol>
        <p className={styles.sectionNote}>{journey.note}</p>
      </section>

      <section
        className={`section ${styles.cities}`}
        data-section="cities"
        aria-labelledby="cities-title"
      >
        <div className={styles.citiesHead}>
          <p className="eyebrow">MÜNCHEN · SALZBURG</p>
          <h2 id="cities-title">
            Professioneller Limousinenservice München für <em>Geschäfts- und Privatfahrten</em>
          </h2>
          <Prose paragraphs={[cities.intro]} />
          <Prose paragraphs={['Mehr über unseren [[Limousinenservice München]].']} />
        </div>

        <div className={styles.citySplit}>
          <article className={styles.cityMunich}>
            <p className={styles.cityCode}>MUC · DE</p>
            <h3 className={styles.cityName}>München</h3>
            <p className={styles.cityText}>{cities.munich.text}</p>
            <dl className={styles.cityFacts}>
              {cities.munich.facts.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <a
              className={styles.cityLink}
              href={links['Flughafen München (MUC)']}
              target="_blank"
              rel="noopener noreferrer"
            >
              Flughafen München (MUC) <Arrow diagonal />
            </a>
          </article>

          <article className={styles.citySalzburg}>
            <p className={styles.cityCode}>SZG · AT</p>
            <h3 className={styles.cityName}>Salzburg</h3>
            <p className={styles.cityText}>{cities.salzburg.text}</p>
            <dl className={styles.cityFacts}>
              {cities.salzburg.facts.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <a
              className={styles.cityLink}
              href={links['Reiseinformationen für Salzburg']}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reiseinformationen für Salzburg <Arrow diagonal />
            </a>
          </article>
        </div>
      </section>

      <section
        className={`section ${styles.why}`}
        data-section="why"
        aria-labelledby="why-title"
      >
        <div className={styles.whyGrid}>
          <div className={styles.whyHead}>
            <p className="eyebrow">WARUM MUNICH LIMO SERVICE</p>
            <h2 id="why-title">
              Warum Sie sich für unseren Chauffeurservice München <em>entscheiden sollten</em>
            </h2>
            <Prose paragraphs={[why.intro]} />
            <Prose paragraphs={[why.homeLink]} />
          </div>
          <ol className={styles.benefitList}>
            {why.benefits.map((benefit, index) => (
              <li key={benefit.title}>
                <Glyph type={['car', 'clock', 'shield'][index]} className={styles.benefitIcon} />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={`section ${styles.solutions}`}
        data-section="solutions"
        aria-labelledby="solutions-title"
      >
        <SectionHead
          eyebrow="UNSERE CHAUFFEUR-LÖSUNGEN"
          title="Unsere"
          accent="Chauffeur-Lösungen"
          id="solutions-title"
          intro={solutions.intro}
        />
        <div className={styles.solutionMosaic}>
          {solutions.items.map(item => (
            <article
              key={item.key}
              className={`${styles.solution} ${styles['solution' + item.key.charAt(0).toUpperCase() + item.key.slice(1)]}`}
            >
              <div className={styles.solutionTop}>
                <p className={styles.solutionEyebrow}>{item.eyebrow}</p>
                <Glyph type={solutionIcons[item.key]} />
              </div>
              <h3>{item.title}</h3>
              <Prose paragraphs={item.paragraphs} />
              {item.key === 'airport' ? (
                <div className={styles.solutionRoute} aria-hidden="true">
                  <span>MUC</span>
                  <span className={styles.solutionLine} />
                  <span>SZG</span>
                </div>
              ) : null}
              {item.key === 'executive' ? (
                <p className={styles.solutionSerif}>Privatsphäre. Pünktlichkeit. Diskretion.</p>
              ) : null}
              {item.key === 'hourly' ? (
                <div className={styles.solutionRoute} aria-hidden="true">
                  <span>München</span>
                  <span className={styles.solutionLine} />
                  <span>Regensburg</span>
                  <span className={styles.solutionLine} />
                  <span>Passau</span>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section
        className={`section ${styles.fleet}`}
        data-section="fleet"
        aria-labelledby="fleet-title"
      >
        <SectionHead
          eyebrow="DIE MERCEDES-FLOTTE"
          title="Unsere luxuriöse"
          accent="Mercedes-Flotte"
          id="fleet-title"
          intro={fleetCopy.intro}
        />
        <div className={styles.fleetRow}>
          {fleetCopy.vehicles.map((vehicle, index) => (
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
                  sizes="(max-width: 960px) 88vw, (max-width: 1400px) 30vw, 400px"
                />
              </figure>
              <div className={styles.vehicleBody}>
                <p className={styles.vehicleNo} aria-hidden="true">
                  0{index + 1}
                </p>
                <p className={styles.vehicleClass}>{vehicle.name}</p>
                <h3>{vehicle.model}</h3>
                <p className={styles.vehicleText}>{vehicle.text}</p>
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
        <Prose paragraphs={[fleetCopy.note]} className={styles.fleetNote} />
      </section>

      <section
        className={`section ${styles.advantages}`}
        data-section="advantages"
        aria-labelledby="advantages-title"
      >
        <div className={styles.advantagesGrid}>
          <div className={styles.routeGraphic} aria-hidden="true">
            <svg viewBox="0 0 520 560" fill="none">
              <path d="M84 470C150 432 138 380 196 342S286 284 306 224 366 122 432 84" />
              <path d="M72 486C138 448 126 396 184 358S274 300 294 240 354 138 420 100" opacity="0.6" />
              <circle cx="84" cy="470" r="7" />
              <circle cx="432" cy="84" r="7" />
            </svg>
            <span className={styles.routeLabelMunich}>München</span>
            <span className={styles.routeLabelSalzburg}>Salzburg</span>
            <span className={styles.routeLabelA8}>A8</span>
          </div>

          <div className={styles.advantagesCopy}>
            <p className="eyebrow">ORTSKENNTNIS</p>
            <h2 id="advantages-title">
              Die Vorteile eines professionellen{' '}
              <em>Limousinenservice München Salzburg</em>
            </h2>
            <Prose paragraphs={advantages.paragraphs} />
            <ul className={styles.advantageTags}>
              {advantages.tags.map(tag => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.airport}`}
        data-section="airport"
        aria-labelledby="airport-title"
      >
        <div className={styles.airportGrid}>
          <div className={styles.airportCopy}>
            <p className="eyebrow">ANKUNFT · ABFLUG</p>
            <h2 id="airport-title">
              Flughafen- und Stadtfahrten <em>leicht gemacht</em>
            </h2>
            <Prose paragraphs={[airport.intro]} />
            {airport.sections.map(section => (
              <div key={section.title} className={styles.airportBlock}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </div>
            ))}
          </div>

          <div className={styles.airportBoard}>
            <div className={styles.boardHead}>
              <span>Ankunft</span>
              <span>MUC · SZG</span>
            </div>
            <ul className={styles.boardList}>
              {airport.board.map(([boardTitle, boardText], index) => (
                <li key={boardTitle}>
                  <Glyph
                    type={['user', 'plane', 'luggage', 'pin'][index]}
                    className={styles.boardIcon}
                  />
                  <div>
                    <h3>{boardTitle}</h3>
                    <p>{boardText}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.boardNote}>{airport.note}</p>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.trust}`}
        data-section="trust"
        aria-labelledby="trust-title"
      >
        <div className={styles.trustGrid}>
          <div className={styles.trustLead}>
            <p className="eyebrow">VERTRAUEN</p>
            <h2 id="trust-title">
              Warum sich Kunden aus München und Salzburg <em>für uns entscheiden</em>
            </h2>
            <p className={styles.trustStatement}>{trust.statement}</p>
            <p className={styles.trustText}>{trust.text}</p>
            <p className={styles.trustText}>{trust.text2}</p>
            <Prose paragraphs={[trust.link]} />
          </div>
          <ul className={styles.trustAudiences}>
            {trust.audiences.map(([audienceTitle, audienceText]) => (
              <li key={audienceTitle}>
                <h3>{audienceTitle}</h3>
                <p>{audienceText}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`section ${styles.booking}`}
        id="buchung"
        data-section="booking"
        aria-labelledby="booking-title"
      >
        <div className={styles.bookingHead}>
          <div>
            <p className="eyebrow">IHRE RESERVIERUNG</p>
            <h2 id="booking-title">
              Buchen Sie noch heute Ihren <em>Limousinenservice München Salzburg</em>
            </h2>
            <p className={styles.bookingLead}>{booking.lead}</p>
          </div>
          <p className={styles.bookingNote}>{booking.note}</p>
        </div>

        <div className={styles.bookingGrid}>
          <div className={styles.bookingAside}>
            <p className="eyebrow">REISEART</p>
            <h3>Ihre Reise im Überblick</h3>
            <JourneySelector />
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
          </div>
          <div className={styles.bookingForm}>
            <BookingForm initialService="City-to-City" />
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.faq}`}
        data-section="faq"
        aria-labelledby="faq-title"
      >
        <div className={styles.faqWrap}>
          <div className={styles.faqHead}>
            <p className="eyebrow">FRAGEN & ANTWORTEN</p>
            <h2 id="faq-title">
              Häufig gestellte <em>Fragen</em>
            </h2>
            <p>Wenn Ihre Frage hier nicht steht, erreichen Sie uns per E-Mail oder WhatsApp.</p>
          </div>
          <div className={styles.faqList}>
            {faq.map(([question, answer], index) => (
              <details key={question}>
                <summary>
                  <span className={styles.faqNo} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{question}</h3>
                  <span className={styles.faqPlus} aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{answer}</p>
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
        <div className={styles.ctaMap} aria-hidden="true">
          <svg viewBox="0 0 1200 500" fill="none">
            <path d="M-40 430c190-120 260-330 520-330s330 210 760 120" />
            <path d="M-40 470c190-120 260-330 520-330s330 210 760 120" />
            <path d="m720 120 48-38 30 44 28-30 42 50" />
          </svg>
        </div>
        <div className={styles.ctaInner}>
          <p className="eyebrow">MÜNCHEN · SALZBURG</p>
          <h2 id="cta-title">
            Ihre Fahrt beginnt <em>mit einer Anfrage.</em>
          </h2>
          <p>{bookingText}</p>
          <p>{booking.closing}</p>
          <div className={styles.ctaActions}>
            <a className="button" href="#anfrage">
              Fahrt anfragen <Arrow diagonal />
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
