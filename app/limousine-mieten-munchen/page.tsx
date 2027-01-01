import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Arrow, Icon } from '@/components/ui';
import { business, ready, whatsappUrl } from '@/lib/business';
import { copy, faq } from './copy';
import OccasionSelector from './OccasionSelector';
import styles from './limousine.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/limousine-mieten-munchen/';
const serviceName = 'Limousine mieten München';
const title = 'Limousine mieten München | Luxus mit Chauffeur';
const description = 'Limousine mieten in München mit professionellem Chauffeur. Entdecken Sie unsere Mercedes-Flotte für Geschäftsreisen, Hochzeiten und private Anlässe.';
const heroImage = '/images/hero-first-class.webp';
const heroAlt = 'Schwarze Mercedes-Benz S-Klasse als Chauffeursfahrzeug für Limousinenvermietung in München.';
const ogAlt = 'Schwarze Mercedes S-Klasse als Limousine mit Chauffeur für München.';
const email = 'info@munichlimoservice.com';
const address = 'Carl-Zeiss-Ring 15a, 85737 Ismaning';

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
    images: [{ url: origin + heroImage, width: 1200, height: 640, alt: ogAlt }],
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
    },
    {
      '@type': 'Service',
      '@id': url + '#service',
      url,
      name: serviceName,
      description,
      serviceType: 'Chauffeurgeführte Limousinenvermietung und Premium-Personenbeförderung',
      provider: { '@id': origin + '/#organization', name: business.name },
      areaServed: [
        { '@type': 'City', name: 'München' },
        { '@type': 'AdministrativeArea', name: 'Bayern' },
        { '@type': 'City', name: 'Salzburg' },
      ],
    },
  ],
};

const links: Record<string, string> = {
  'Limousinenservice München': '/',
  'Chauffeurservice München': '/',
  'Business Chauffeur München': '/business-chauffeur-munchen/',
  'Event Chauffeur München': origin + '/event-chauffeur-munchen/',
  'Limousinenservice Flughafen München': '/limousinenservice-flughafen-munchen/',
  'Chauffeurservice stundenweise München': '/chauffeurservice-stundenweise-munchen/',
  'Privater Fahrer München': '#anfrage',
  'Limousinenservice München Salzburg': origin + '/limousinenservice-munchen-salzburg/',
  'Flughafen München (MUC)': 'https://www.munich-airport.de/',
  'München entdecken': 'https://www.munich.travel/',
  'Was kostet ein Limousinenservice in München?': '/blog/was-kostet-ein-limousinenservice-in-munchen/',
};

const glyphs: Record<string, ReactNode> = {
  car: <><path d="M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18"/><path d="M7 15h1m8 0h1"/></>,
  case: <><rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V3h8v4M3 12h18M10 12v3h4v-3"/></>,
  plane: <path d="m3 13 7 1 6 7 2-1-3-8 6-6c2-2 0-4-2-2l-6 6-8-3-1 2 7 6-1 7"/>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="1"/><path d="M8 3v4m8-4v4M3 10h18M8 14h2m4 0h2"/></>,
  spark: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
};

function Glyph({ type }: { type: string }) {
  return <span className={styles.glyph}>
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[type] ?? <Icon type={type}/>}
    </svg>
  </span>;
}

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return <div className={styles.prose}>
    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph.split(/\[\[(.*?)\]\]/).map((piece, index) =>
      index % 2 ? <a key={index} href={links[piece]}>{piece}</a> : piece
    )}</p>)}
  </div>;
}

function Title({ children, id, className = '' }: { children: ReactNode; id?: string; className?: string }) {
  return <h2 id={id} className={`${styles.title} ${className}`.trim()}>{children}</h2>;
}

function Check() {
  return <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m3 9 4 4 8-8"/></svg>;
}

const benefitIcons = ['car', 'receipt', 'clock', 'shield'];
const serviceIcons = ['case', 'spark', 'plane'];

function modelName(model: string) {
  return model.replace(' oder vergleichbar', '');
}

export default function LimousineRentalPage() {
  return <main id="main" lang="de-DE" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>

    <section className={`section ${styles.hero}`} data-section="hero">
      <div className={styles.heroType}>
        <p className="eyebrow">MUNICH LIMO SERVICE · LIMOUSINENVERMIETUNG MÜNCHEN</p>
        <h1>Limousine mieten München <span>– Exklusiver Chauffeurservice für jeden Anlass</span></h1>
        <p className={styles.heroTagline}>Besondere Fahrzeuge. Besondere Momente.</p>
        <div className={styles.heroIntroRow}>
          <p className={styles.heroLead}>{copy.heroSummary}</p>
          <div className={styles.heroActions}>
            <a className="button" href="#anfrage">Limousine anfragen <Arrow diagonal/></a>
            <a className="text-link" href="#flotte">Fahrzeuge entdecken <Arrow diagonal/></a>
          </div>
        </div>
      </div>

      <div className={styles.heroStage}>
        <span className={styles.stageLetter} aria-hidden="true">S</span>
        <div className={styles.stageTopline}>
          <span>Mercedes-Benz S-Klasse oder vergleichbar</span>
          <span>First Class</span>
        </div>
        <Image
          src={heroImage}
          alt={heroAlt}
          width={1200}
          height={640}
          preload
          sizes="(max-width:760px) 92vw, (max-width:1280px) 84vw, 1100px"
          className={styles.heroCar}
        />
        <div className={styles.stageBottom}>
          <span>Ausgewählte Fahrzeugklasse</span>
          <strong>First Class</strong>
          <span>Mit Chauffeur</span>
        </div>
      </div>

      <div className={styles.heroRail}>
        <span>Fahrzeug und Chauffeur</span>
        <span>Abholung nach Abstimmung</span>
        <span>Angebot vor Fahrtbeginn</span>
      </div>
    </section>

    <section className={`section ${styles.occasionSection}`} data-section="occasions" aria-labelledby="occasion-title">
      <div className={styles.occasionHead}>
        <p className="eyebrow">IHRE FAHRT BEGINNT MIT DEM ANLASS</p>
        <Title id="occasion-title">Welche Fahrt <em>planen Sie?</em></Title>
        <p>{copy.occasionIntro}</p>
      </div>
      <OccasionSelector occasions={copy.occasions}/>
    </section>

    <section className={`section ${styles.introContinuation}`} data-section="introduction">
      <p className="eyebrow">LIMOUSINENVERMIETUNG MIT CHAUFFEUR</p>
      <div className={styles.introColumns}>
        {copy.heroIntro.map(paragraph => <Prose key={paragraph} paragraphs={[paragraph]}/>)}
      </div>
      <div className={styles.introFacts}>
        <span>Fahrzeug + Chauffeur</span>
        <span>München &amp; Bayern</span>
        <span>Angebot vor Fahrtbeginn</span>
      </div>
    </section>

    <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Limousine <em>online reservieren</em></>}
        lead="Reservieren Sie Fahrzeug und Chauffeur direkt im Buchungssystem von ETO. Anlass, Zeitfenster und gewünschte Klasse wählen Sie dort selbst aus."
        tone="sage"
      />
      <GoogleReviews/>

    <section className={`section ${styles.rental}`} data-section="rental" aria-labelledby="rental-title">
      <div className={styles.rentalRail} aria-hidden="true">
        <span>VERMIETUNG</span>
        <strong>München</strong>
      </div>
      <div className={styles.rentalCopy}>
        <p className="eyebrow">FAHRZEUG UND FAHRER</p>
        <Title id="rental-title">Unsere Limousinenvermietung <em>in München</em></Title>
        <Prose paragraphs={copy.rentalIntro}/>
      </div>
      <dl className={styles.rentalFacts}>
        {copy.rentalFacts.map(([term, detail]) => <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>)}
      </dl>
    </section>

    <section className={`section ${styles.fleet}`} id="flotte" data-section="fleet" aria-labelledby="fleet-title">
      <div className={styles.fleetHead}>
        <div>
          <p className="eyebrow">DIE MERCEDES-KOLLEKTION</p>
          <Title id="fleet-title">Unsere luxuriöse <em>Mercedes-Flotte</em></Title>
        </div>
        <p>{copy.fleetIntro}</p>
      </div>

      <div className={styles.vehicleCollection}>
        <article className={`${styles.vehicle} ${styles.vehicleE}`}>
          <figure className={styles.vehicleVisual}>
            <Image
              src={copy.vehicles[0].image}
              alt={copy.vehicles[0].alt}
              width={1200}
              height={640}
              loading="lazy"
              sizes="(max-width:900px) 86vw, (max-width:1400px) 46vw, 640px"
              className={styles.vehicleImage}
            />
            <figcaption><span>Business Class</span><span>Mercedes-Benz</span></figcaption>
          </figure>
          <div className={styles.vehicleCopy}>
            <p className={styles.vehicleIndex}><span aria-hidden="true">{copy.vehicles[0].index}</span>{copy.vehicles[0].category}</p>
            <p className={styles.vehicleBrand}>{copy.vehicles[0].brand}</p>
            <h3><span>{modelName(copy.vehicles[0].model)}</span><small>{' oder vergleichbar'}</small></h3>
            <p className={styles.vehicleText}>{copy.vehicles[0].text}</p>
            <p className={styles.vehicleUse}>{copy.vehicles[0].use}</p>
            <a className="text-link" href={'?klasse=' + encodeURIComponent(copy.vehicles[0].bookingClass) + '#anfrage'}>
              Business Class anfragen <Arrow diagonal/>
            </a>
          </div>
        </article>

        <article className={`${styles.vehicle} ${styles.vehicleS}`}>
          <figure className={styles.vehicleSVisual}>
            <Image
              src={copy.vehicles[1].image}
              alt={copy.vehicles[1].alt}
              fill
              loading="lazy"
              sizes="(max-width:900px) 92vw, 1200px"
              className={styles.vehicleSImage}
            />
            <figcaption><span>First Class</span><span>S-Klasse oder vergleichbar</span></figcaption>
          </figure>
          <div className={styles.vehicleSCopy}>
            <div>
              <p className={styles.vehicleIndex}><span aria-hidden="true">{copy.vehicles[1].index}</span>{copy.vehicles[1].category}</p>
              <p className={styles.vehicleBrand}>{copy.vehicles[1].brand}</p>
              <h3><span>{modelName(copy.vehicles[1].model)}</span><small>{' oder vergleichbar'}</small></h3>
            </div>
            <div>
              <p className={styles.vehicleText}>{copy.vehicles[1].text.split(/\[\[(.*?)\]\]/).map((piece, index) =>
                index % 2 ? <a key={index} href={links[piece]}>{piece}</a> : piece
              )}</p>
              <p className={styles.vehicleUse}>{copy.vehicles[1].use}</p>
              <a className="button" href={'?klasse=' + encodeURIComponent(copy.vehicles[1].bookingClass) + '#anfrage'}>
                First Class anfragen <Arrow diagonal/>
              </a>
            </div>
          </div>
        </article>

        <article className={`${styles.vehicle} ${styles.vehicleV}`}>
          <div className={styles.vehicleCopy}>
            <p className={styles.vehicleIndex}><span aria-hidden="true">{copy.vehicles[2].index}</span>{copy.vehicles[2].category}</p>
            <p className={styles.vehicleBrand}>{copy.vehicles[2].brand}</p>
            <h3><span>{modelName(copy.vehicles[2].model)}</span><small>{' oder vergleichbar'}</small></h3>
            <p className={styles.vehicleText}>{copy.vehicles[2].text}</p>
            <p className={styles.vehicleUse}>{copy.vehicles[2].use}</p>
            <a className="text-link" href={'?klasse=' + encodeURIComponent(copy.vehicles[2].bookingClass) + '#anfrage'}>
              Business Van anfragen <Arrow diagonal/>
            </a>
          </div>
          <figure className={styles.vehicleVisual}>
            <Image
              src={copy.vehicles[2].image}
              alt={copy.vehicles[2].alt}
              width={1200}
              height={640}
              loading="lazy"
              sizes="(max-width:900px) 86vw, (max-width:1400px) 46vw, 640px"
              className={styles.vehicleImage}
            />
            <figcaption><span>Business Van</span><span>Mercedes-Benz</span></figcaption>
          </figure>
        </article>
      </div>
      <p className={styles.fleetNote}>{copy.fleetNote}</p>
    </section>

    <section className={`section ${styles.services}`} data-section="services" aria-labelledby="services-title">
      <div className={styles.servicesHead}>
        <p className="eyebrow">SERVICEKAPITEL</p>
        <Title id="services-title">Chauffeurservices für <em>jeden Anlass in München</em></Title>
        <p>{copy.servicesIntro}</p>
      </div>

      <div className={styles.chapterCollection}>
        {copy.services.map((service, index) => <article key={service.key} className={`${styles.chapter} ${styles[`chapter${service.key.charAt(0).toUpperCase() + service.key.slice(1)}`]}`}>
          <div className={styles.chapterCopy}>
            <p className="eyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
            <Prose paragraphs={service.paragraphs}/>
          </div>
          <div className={styles.chapterSide}>
            <span className={styles.chapterGlyph}><Glyph type={serviceIcons[index]}/></span>
            <dl className={styles.chapterFacts}>
              {service.facts.map(([term, detail]) => <div key={term}>
                <dt>{term}</dt><dd>{detail}</dd>
              </div>)}
            </dl>
          </div>
        </article>)}
      </div>
    </section>

    <section className={`section ${styles.benefits}`} data-section="benefits" aria-labelledby="benefits-title">
      <div className={styles.benefitsHead}>
        <p className="eyebrow">FAHRZEUG, PREIS UND SERVICE</p>
        <Title id="benefits-title">Warum eine Limousine bei <em>Munich Limo Service mieten?</em></Title>
        <p>{copy.benefitsIntro}</p>
      </div>
      <ol className={styles.benefitRows}>
        {copy.benefits.map((benefit, index) => <li key={benefit.title}>
          <Glyph type={benefitIcons[index]}/>
          <div>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </div>
          <span className={styles.benefitSpec}>{benefit.spec}</span>
        </li>)}
      </ol>
    </section>

    <section className={`section ${styles.expertise}`} data-section="expertise" aria-labelledby="expertise-title">
      <span className={styles.expertiseWord} aria-hidden="true">MÜNCHEN</span>
      <div className={styles.expertiseHead}>
        <p className="eyebrow">ORTSKENNTNIS</p>
        <Title id="expertise-title">Ortskenntnis, die Ihnen <em>Zeit spart</em></Title>
        <Prose paragraphs={[copy.expertise]}/>
      </div>
      <dl className={styles.expertiseGroups}>
        {copy.expertiseGroups.map(([term, detail]) => <div key={term}>
          <dt>{term}</dt><dd>{detail}</dd>
        </div>)}
      </dl>
    </section>

    <section className={`section ${styles.customers}`} data-section="customers" aria-labelledby="customers-title">
      <div className={styles.customersHead}>
        <p className="eyebrow">UNSERE FAHRGÄSTE</p>
        <Title id="customers-title">Wer nutzt unseren <em>Limousinenservice?</em></Title>
        <p>{copy.customerIntro}</p>
      </div>
      <div className={styles.customerGrid}>
        {copy.customers.map(customer => <article key={customer.title} className={styles.customerItem}>
          <Glyph type={customer.icon}/>
          <div>
            <h3>{customer.title}</h3>
            <Prose paragraphs={[customer.text]}/>
          </div>
        </article>)}
      </div>
    </section>

    <section className={`section ${styles.inclusions}`} data-section="inclusions" aria-labelledby="inclusions-title">
      <div className={styles.inclusionsHead}>
        <div>
          <p className="eyebrow">IM SERVICE ENTHALTEN</p>
          <Title id="inclusions-title">Das ist im <em>Service enthalten</em></Title>
        </div>
        <p>{copy.inclusionsIntro}</p>
      </div>
      <div className={styles.inclusionGrid}>
        <section className={styles.inclusionPanel} aria-labelledby="inclusions-general">
          <h3 id="inclusions-general">Allgemeine Leistungen</h3>
          <ul>{copy.inclusionsGeneral.map(item => <li key={item}><Check/>{item}</li>)}</ul>
        </section>
        <section className={styles.inclusionPanel} aria-labelledby="inclusions-airport">
          <h3 id="inclusions-airport">Flughafenabholung</h3>
          <ul>{copy.inclusionsAirport.map(item => <li key={item}><Check/>{item}</li>)}</ul>
        </section>
      </div>
      <p className={styles.inclusionsNote}>{copy.inclusionsNote}</p>
    </section>

    <section className={`section ${styles.coverage}`} data-section="coverage" aria-labelledby="coverage-title">
      <div className={styles.coverageHead}>
        <p className="eyebrow">MÜNCHEN UND DARÜBER HINAUS</p>
        <Title id="coverage-title">Unsere <em>Einsatzgebiete</em></Title>
        <Prose paragraphs={[copy.coverage]}/>
      </div>
      <dl className={styles.regions}>
        {copy.regions.map(region => <div key={region.name}>
          <dt>{region.name}</dt>
          <dd>{region.places.join(' · ')}</dd>
        </div>)}
      </dl>
    </section>

      <section className={`section ${styles.booking}`} id="buchung" data-section="booking" aria-labelledby="booking-title">
      <div className={styles.bookingHead}>
        <div>
          <p className="eyebrow">IHRE RESERVIERUNG</p>
          <Title id="booking-title">Jetzt Ihre Limousine <em>in München buchen</em></Title>
          <p className={styles.bookingLead}>{copy.bookingIntro}</p>
        </div>
        <p className={styles.bookingNote}>{copy.bookingText}</p>
      </div>
      <div className={styles.bookingLedger} aria-hidden="true">
        <span>Anlass</span>
        <span>Fahrzeug</span>
        <span>Zeitfenster</span>
        <span>Kontakt</span>
      </div>
      <div className={styles.bookingDesk}>
        <div className={styles.bookingPrep}>
          <p className="eyebrow">ANFRAGE VORBEREITEN</p>
          <h3>Diese Angaben helfen uns.</h3>
          <ul className={styles.checklist}>{copy.checklist.map(item => <li key={item}>{item}</li>)}</ul>
          <ul className={styles.bookingContact}>
            <li><a href={'mailto:' + email}><span>{email}</span><Arrow diagonal/></a></li>
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><WhatsAppIcon/></a></li>
            <li><span>{address}</span></li>
          </ul>
          <p className={styles.bookingDisclaimer}>Eine Anfrage ist keine bestätigte Buchung. Fahrzeug, Route, Preis und Konditionen halten wir im Angebot fest.</p>
        </div>
        <div className={styles.bookingForm}>
          <BookingForm initialService="Chauffeurservice"/>
        </div>
      </div>
    </section>

    <section className={`section faq ${styles.faq}`} data-section="faq" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">FRAGEN & ANTWORTEN</p>
        <Title id="faq-title">Häufig gestellte <em>Fragen</em></Title>
        <p>Wenn Ihre Frage hier nicht steht, erreichen Sie uns per E-Mail oder WhatsApp.</p>
      </div>
      <div>{faq.map(([question, answer]) => <details key={question}>
        <summary><h3>{question}</h3><span aria-hidden="true">+</span></summary><p>{answer}</p>
      </details>)}</div>
    </section>
  </main>;
}
