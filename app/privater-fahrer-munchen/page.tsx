import type { Metadata } from 'next';
import Image from 'next/image';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import { Arrow } from '@/components/ui';
import { business } from '@/lib/business';
import { booking, comfort, faq, hero, introduction, plans, services, vehicle } from './copy';
import styles from './private.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/privater-fahrer-munchen/';
const serviceName = 'Privater Fahrer München';
const title = 'Privater Fahrer München | Persönlicher Chauffeurservice';
const description =
  'Privater Fahrer München für Termine, Hotelabholung und Ausflüge. Fragen Sie Ihren persönlichen Chauffeur an und nennen Sie Ihre Wunschstationen.';
const heroImage = '/images/service-hotel.webp';
const heroAlt =
  'Chauffeur öffnet vor einem beleuchteten Hoteleingang die Tür einer schwarzen Limousine';
const cabinImage = '/images/gallery-first-class-interior.webp';
const cabinAlt = 'Schwarze Rücksitze mit Mittelarmlehne im Fond einer Limousine';
const email = business.email;
const phone = `tel:${business.phoneInternational}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: business.siteUrl === origin && process.env.SITE_READY === 'true', follow: true },
  openGraph: {
    title,
    description,
    url,
    siteName: business.name,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: origin + heroImage, width: 627, height: 627, alt: heroAlt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [origin + heroImage] },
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
      breadcrumb: { '@id': url + '#breadcrumb' },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: origin + heroImage,
        width: 627,
        height: 627,
        caption: heroAlt,
      },
    },
    {
      '@type': 'Service',
      '@id': url + '#service',
      url,
      name: serviceName,
      description,
      serviceType: 'Privater Chauffeur',
      provider: { '@id': origin + '/#organization', name: business.name },
      areaServed: { '@type': 'City', name: 'München' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: origin + '/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Privater Fahrer München',
          item: url,
        },
      ],
    },
  ],
};

const links: Record<string, string> = {
  'Chauffeurservice München': '/',
  'Besuch in Nymphenburg': 'https://www.schloss-nymphenburg.de/deutsch/tourist/index.htm',
  Residenz: 'https://www.residenz-muenchen.de/deutsch/tourist/index.htm',
  'Flughafentransfer München Chauffeur': '/limousinenservice-flughafen-munchen/',
  'Event Fahrservice München': '/event-chauffeur-munchen/',
  'Business Chauffeur München': '/business-chauffeur-munchen/',
};

function Prose({ paragraphs, className = '' }: { paragraphs: readonly string[]; className?: string }) {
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

function Label({ number, children, light = false }: { number: string; children: string; light?: boolean }) {
  return (
    <div className={`${styles.marginLabel} ${light ? styles.marginLabelLight : ''}`.trim()} aria-hidden="true">
      <span className={styles.labelNo}>{number}</span>
      <span>{children}</span>
    </div>
  );
}

export default function PrivateDriverPage() {
  return (
    <main id="main" lang="de-DE" className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <section className={`section ${styles.hero}`} data-section="hero" aria-labelledby="hero-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumb} aria-label="Brotkrumennavigation">
              <a href="/">Startseite</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Privater Fahrer München</span>
            </nav>

            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">
              {hero.title} <span>{hero.titleTail}</span>
            </h1>
            <p className={styles.heroLead}>{hero.intro}</p>
            <div className={styles.heroActions}>
              <a className="button" href="#anfrage">
                Private Fahrt anfragen <Arrow diagonal />
              </a>
              <a className="text-link" href="/book-online/">
                Online buchen <Arrow diagonal />
              </a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <figure className={styles.heroFigure}>
              <Image
                src={heroImage}
                alt={heroAlt}
                width={627}
                height={627}
                preload
                fetchPriority="high"
                sizes="(max-width: 960px) 88vw, (max-width: 1400px) 42vw, 520px"
                className={styles.heroImage}
              />
              <figcaption>Ankunft am Hotel · Mit Chauffeur</figcaption>
            </figure>

            <div className={styles.heroCard}>
              <p className="eyebrow">IHRE FAHRT</p>
              <p className={styles.heroCardTitle}>{hero.cardTitle}</p>
              <p className={styles.heroCardText}>{hero.cardText}</p>
              <a className={styles.heroCardLink} href="#anfrage">
                Private Fahrt anfragen <Arrow diagonal />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.intro}`} data-section="introduction" aria-labelledby="intro-title">
        <div className={styles.chapterGrid}>
          <Label number="01">Der Fahrer</Label>
          <div className={styles.introCopy}>
            <p className="eyebrow">IHR PERSÖNLICHER CHAUFFEUR</p>
            <h2 id="intro-title">Luxuriöser privater Fahrer in München für Ihre exklusive Fahrt</h2>
            <Prose paragraphs={introduction} />
          </div>
        </div>
      </section>

      <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Private Fahrt <em>online buchen</em></>}
        lead="Planen Sie Ihren privaten Chauffeurservice mit Datum, Abholort und Wunschziel im Buchungssystem von ETO."
        tone="light"
      />
      <GoogleReviews/>

      <section
        className={`section ${styles.plans}`}
        id="ihr-tag"
        data-section="private-plans"
        aria-labelledby="plans-title"
      >
        <div className={styles.chapterGrid}>
          <Label number="02">Ihr Tag</Label>
          <div>
            <p className="eyebrow">PRIVATE WEGE IN MÜNCHEN</p>
            <h2 id="plans-title">Was haben Sie in München vor?</h2>
            <div className={styles.dayList}>
              {plans.map((plan, index) => (
                <article className={styles.dayItem} key={plan.title}>
                  <span className={styles.dayIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{plan.title}</h3>
                    <Prose paragraphs={[plan.text]} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cabinBand} data-section="comfort" aria-labelledby="comfort-title">
        <div className={styles.cabinInner}>
          <div className={styles.chapterGrid}>
            <Label number="03" light>
              Zeit für sich
            </Label>
            <div>
              <div className={styles.cabinBody}>
                <div className={styles.cabinCopy}>
                  <p className="eyebrow">KOMFORT UNTERWEGS</p>
                  <h2 id="comfort-title">Zeit für sich</h2>
                  <Prose paragraphs={comfort.paragraphs} />
                </div>
                <figure className={styles.cabinFigure}>
                  <Image
                    src={cabinImage}
                    alt={cabinAlt}
                    width={724}
                    height={724}
                    loading="lazy"
                    sizes="(max-width: 960px) 88vw, (max-width: 1400px) 34vw, 480px"
                    className={styles.cabinImage}
                  />
                  <figcaption>
                    <span>First Class</span>
                    <span>Rückzugsort im Fond</span>
                  </figcaption>
                </figure>
              </div>

              <div className={styles.cabinNotes}>
                {comfort.notes.map(note => (
                  <div className={styles.cabinNote} key={note.title}>
                    <h3>{note.title}</h3>
                    <p>{note.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.vehicle}`} data-section="vehicle" aria-labelledby="vehicle-title">
        <div className={styles.chapterGrid}>
          <Label number="04">Das Fahrzeug</Label>
          <div className={styles.vehicleCopy}>
            <p className="eyebrow">PERSONEN UND GEPÄCK</p>
            <h2 id="vehicle-title">Welches Fahrzeug passt zu Ihrem Tag?</h2>
            <p className={styles.vehicleLead}>{vehicle.lead}</p>
            <ul className={styles.needsList}>
              {vehicle.needs.map(([term, detail], index) => (
                <li key={term}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{term}</strong>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
            <div className={styles.vehicleActions}>
              <a className="text-link" href="/fuhrpark/">
                Fahrzeugklassen ansehen <Arrow diagonal />
              </a>
              <a className="text-link" href="/chauffeurservice-stundenweise-munchen/">
                Chauffeurservice stundenweise München <Arrow diagonal />
              </a>
            </div>
            <p className={styles.vehicleNote}>{vehicle.note}</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.services}`} data-section="services" aria-labelledby="services-title">
        <div className={styles.chapterGrid}>
          <Label number="05">Weitere Anlässe</Label>
          <div>
            <p className="eyebrow">WEITERE CHAUFFEURSERVICES</p>
            <h2 id="services-title">Unser privater Chauffeurservice umfasst</h2>
            <div className={styles.serviceList}>
              {services.map(service => (
                <article className={styles.serviceItem} key={service.title}>
                  <h3>{service.title}</h3>
                  <Prose paragraphs={service.paragraphs} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.faq}`} data-section="faq" aria-labelledby="faq-title">
        <div className={styles.chapterGrid}>
          <Label number="06">Gut zu wissen</Label>
          <div className={styles.faqBody}>
            <p className="eyebrow">FRAGE & ANTWORT</p>
            <h2 id="faq-title">Gut zu wissen</h2>
            <details className={styles.faqItem}>
              <summary>
                <h3>{faq[0]}</h3>
                <span className={styles.faqToggle} aria-hidden="true" />
              </summary>
              <Prose paragraphs={[faq[1]]} />
            </details>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.booking}`}
        id="anfrage"
        data-section="booking"
        aria-labelledby="booking-title"
      >
        <div className={styles.bookingInner}>
          <div className={styles.bookingIntro}>
            <p className="eyebrow">IHRE PRIVATE FAHRT</p>
            <h2 id="booking-title">Ihre private Fahrt anfragen</h2>
            <p className={styles.bookingLead}>{booking.lead}</p>
            <ul className={styles.bookingChecklist}>
              {booking.checklist.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.bookingContact}>
              Sie haben eine Frage? Rufen Sie uns an:{' '}
              <a href={phone}>{business.phoneDisplay}</a> oder schreiben Sie an{' '}
              <a href={'mailto:' + email}>{email}</a>.
            </p>
            <a className={`text-link ${styles.bookingOnline}`} href="/book-online/">
              Online buchen <Arrow diagonal />
            </a>
          </div>

          <div className={styles.bookingForm}>
            <BookingForm initialService="Chauffeurservice" />
          </div>
        </div>
      </section>
    </main>
  );
}
