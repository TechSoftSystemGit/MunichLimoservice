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
import JourneyPlanner from './JourneyPlanner';
import styles from './hourly.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/chauffeurservice-stundenweise-munchen/';
const serviceName = 'Chauffeurservice stundenweise München';
const title = 'Chauffeurservice stundenweise München | Flexibel buchen';
const description = 'Buchen Sie Ihren Chauffeurservice stundenweise in München. Individuelle Fahrten, flexible Zwischenstopps und komfortable Mercedes-Fahrzeuge. Jetzt anfragen.';
const heroImage = '/images/chauffeur-berlin-studio.webp';
const heroAlt = 'Schwarze Mercedes S-Klasse als Chauffeursfahrzeug für stundenweise Fahrten in München.';
const supportImage = '/images/studio-business-class-back-seats.webp';
const supportAlt = 'Rücksitze einer Mercedes E-Klasse mit schwarzem Leder und beleuchtetem Innenraum.';
const ogAlt = 'Ein Chauffeur öffnet einem Fahrgast die Tür einer schwarzen Limousine in München.';
const phone = 'tel:' + business.phoneInternational;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: ready && business.siteUrl === origin, follow: true },
  openGraph: { title, description, url, siteName: business.name, type: 'website', locale: 'de_DE', images: [{ url: origin + '/images/service-hourly.webp', width: 627, height: 627, alt: ogAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [origin + '/images/service-hourly.webp'] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'de-DE', mainEntity: { '@id': url + '#service' } },
    { '@type': 'Service', '@id': url + '#service', url, name: serviceName, description, serviceType: 'Chauffeurservice auf Stundenbasis', provider: { '@id': origin + '/#organization', name: business.name }, areaServed: [{ '@type': 'City', name: 'München' }, { '@type': 'AdministrativeArea', name: 'Bayern' }] },
  ],
};

const links: Record<string, string> = {
  'Chauffeurservice München': '/',
  'Executive Chauffeur München': '/business-chauffeur-munchen/',
  'Privater Fahrer München': '/limousine-mieten-munchen/',
  'Chauffeurservice am Flughafen München': '/limousinenservice-flughafen-munchen/',
  'Event Chauffeur München': origin + '/event-chauffeur-munchen/',
  'Limousine mieten München': origin + '/limousine-mieten-munchen/',
  'Messe München': 'https://messe-muenchen.de/',
  'Sehenswürdigkeiten in München': 'https://www.munich.travel/',
  'Chauffeur Stundenbuchung': '/blog/chauffeur-stundenbuchung/',
};

const glyphs: Record<string, ReactNode> = {
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></>,
  car: <><path d="M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18"/><path d="M7 15h1m8 0h1"/></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2v3a13 13 0 0 0 13 13h3a2 2 0 0 0 2-2v-3l-4-2-2 2a11 11 0 0 1-7-7l2-2-2-4Z"/>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
};

function Glyph({ type }: { type: string }) {
  const shape = glyphs[type];
  return <span className={styles.glyph}>
    {shape
      ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
      : <Icon type={type}/>}
  </span>;
}

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return <div className={styles.prose}>
    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph.split(/\[\[(.*?)\]\]/).map((piece, index) =>
      index % 2 ? <a key={index} href={links[piece]}>{piece}</a> : piece
    )}</p>)}
  </div>;
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className={styles.title}>{children}</h2>;
}

function Check() {
  return <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m3 9 4 4 8-8"/></svg>;
}

const benefitIcons = ['clock', 'user', 'receipt', 'car', 'phone', 'pin'];
const dayStops = [
  { label: 'Erster Termin', text: 'Büro, Messe oder Kundengespräch' },
  { label: 'Zwischenstopp', text: 'Hotel, Mittagspause oder Besorgung' },
  { label: 'Nächster Ort', text: 'Sightseeing, Abendessen oder Rückweg' },
];
const destinations = ['München Hauptbahnhof', 'München Ostbahnhof', 'Bahnhof München-Pasing', 'Rosenheim', 'Augsburg', 'Flughafen München'];

export default function HourlyChauffeurPage() {
  return <main id="main" lang="de-DE" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>

    <section className={`section ${styles.hero}`} data-section="hero">
      <div className={styles.heroType}>
        <p className="eyebrow">MUNICH LIMO SERVICE · MÜNCHEN</p>
        <h1>Chauffeurservice <span>stundenweise München</span></h1>
        <p className={styles.heroTagline}>Ihr Chauffeur. Ihr Zeitplan.</p>
        <p className={styles.heroLead}>{copy.heroLead}</p>
        <div className={styles.heroActions}>
          <a className="button" href="#anfrage">Stunden anfragen <Arrow diagonal/></a>
          <a className="text-link" href={phone}>Persönlich beraten lassen <Arrow diagonal/></a>
        </div>
      </div>
      <ul className={styles.heroMeta}>
        <li>Nach Ihrem Zeitplan</li>
        <li>Mehrere Stopps</li>
        <li>Mercedes-Flotte</li>
      </ul>
    </section>

    <section className={`section ${styles.panoramaSection}`} data-section="panorama">
      <figure className={styles.panorama}>
        <Image src={heroImage} alt={heroAlt} fill preload sizes="(max-width:760px) 96vw, (max-width:1728px) 88vw, 1480px" className={styles.panoramaImg}/>
        <figcaption><span>Mercedes S-Klasse oder vergleichbar</span><span>Stundenweise in München</span></figcaption>
      </figure>

      <div className={styles.panoramaGrid}>
        <div className={styles.panoramaCopy}>
          <p className="eyebrow">VOM WUNSCH ZUR FAHRT</p>
          <Title>Ihren Tag <em>vorbereiten.</em></Title>
          <p className={styles.leadText}>Je genauer wir Ihren Ablauf kennen, desto besser können wir Fahrzeug, Chauffeur und Route abstimmen. Diese Angaben helfen Ihnen bei der Anfrage:</p>
          <dl className={styles.prepList}>
            {copy.preparation.map(([term, detail]) => <div key={term}>
              <dt>{term}</dt><dd>{detail}</dd>
            </div>)}
          </dl>
          <p className={styles.prepNote}>Dauer, Route, Fahrzeug und Konditionen halten wir im Angebot fest – Sie wissen vor Fahrtbeginn, was vereinbart ist.</p>
        </div>
        <JourneyPlanner/>
      </div>
    </section>

    <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Stundenweise Fahrt <em>online buchen</em></>}
        lead="Wählen Sie Zeitfenster, Fahrzeugklasse und Ihre Route im Buchungssystem von ETO. Für mehrere Stopps stimmen wir den Ablauf anschließend persönlich mit Ihnen ab."
        tone="paper"
      />
      <GoogleReviews/>

      <section className={`section ${styles.intro}`} data-section="intro">
      <span className={styles.introNumber} aria-hidden="true">01</span>
      <div className={styles.introBody}>
        <p className="eyebrow">STUNDENWEISE MOBILITÄT</p>
        <Title>Ein Fahrer, der bleibt. <em>Solange Sie ihn brauchen.</em></Title>
        <div className={styles.introColumns}>
          <Prose paragraphs={[copy.intro[0], copy.intro[1]]}/>
          <Prose paragraphs={[copy.intro[2], copy.furtherIntro]}/>
        </div>
      </div>
    </section>

    <section className={`section ${styles.day}`} data-section="day">
      <div className={styles.dayIntro}>
        <p className="eyebrow">EIN TAG, MEHRERE WEGE</p>
        <Title>Ihr Zeitfenster <em>verzweigt sich.</em></Title>
        <Prose paragraphs={[copy.planningIntro]}/>
      </div>
      <figure className={styles.dayMap}>
        <figcaption className="sr-only">Beispielhafter Tagesverlauf mit Abholung, drei möglichen Zwischenstationen und einem Ziel.</figcaption>
        <div className={styles.dayStart}><span>Start</span><strong>Ihre Abholung</strong></div>
        <ol className={styles.dayBranches}>
          {dayStops.map((stop, index) => <li key={stop.label}>
            <span aria-hidden="true">0{index + 1}</span>
            <strong>{stop.label}</strong>
            <p>{stop.text}</p>
          </li>)}
        </ol>
        <div className={styles.dayEnd}><span>Ziel</span><strong>Ihr nächster Ort</strong></div>
      </figure>
    </section>

    <section className={`section ${styles.chapters}`} data-section="services">
      <div className={styles.sectionHead}>
        <p className="eyebrow">SERVICEKAPITEL</p>
        <Title>Weitere Chauffeurservices <em>in München</em></Title>
        <p>Der stundenweise Service lässt sich mit unseren übrigen Chauffeurleistungen kombinieren. Sie wählen den Rahmen, wir stimmen die Details ab.</p>
      </div>

      <article className={`${styles.chapter} ${styles.chapterExecutive}`}>
        <div className={styles.chapterIndex}><Icon type="case"/></div>
        <div className={styles.chapterCopy}>
          <p className="eyebrow">BUSINESS</p>
          <h3>Executive Chauffeur München</h3>
          <Prose paragraphs={[copy.executive]}/>
        </div>
      </article>

      <article className={`${styles.chapter} ${styles.chapterPrivate}`}>
        <div className={styles.chapterCopy}>
          <p className="eyebrow">PRIVAT</p>
          <h3>Privater Fahrer München</h3>
          <Prose paragraphs={[copy.private]}/>
        </div>
        <figure className={styles.chapterImage}>
          <Image src={supportImage} alt={supportAlt} fill sizes="(max-width:760px) 92vw, 42vw"/>
        </figure>
      </article>

      <article className={`${styles.chapter} ${styles.chapterAirport}`}>
        <div className={styles.chapterIndex}><Icon type="plane"/></div>
        <div className={styles.chapterCopy}>
          <p className="eyebrow">ANKUNFT</p>
          <h3>Chauffeurservice am Flughafen München</h3>
          <Prose paragraphs={[copy.hourly]}/>
        </div>
        <dl className={styles.airportFacts}>
          <div><dt>Flugnummer</dt><dd>hilft uns, die Ankunft im Blick zu behalten</dd></div>
          <div><dt>Treffpunkt</dt><dd>stimmen wir vorab mit Ihnen ab</dd></div>
          <div><dt>Wartezeit</dt><dd>klären wir im Angebot</dd></div>
        </dl>
      </article>

      <article className={`${styles.chapter} ${styles.chapterEvent}`}>
        <p className="eyebrow">ANLASS</p>
        <h3>Event Chauffeur München</h3>
        <Prose paragraphs={[copy.eventNote]}/>
      </article>
    </section>

    <section className={`section ${styles.process}`} data-section="process">
      <div className={styles.processHead}>
        <p className="eyebrow">SO FUNKTIONIERT ES</p>
        <Title>Vom Zeitplan <em>zum Angebot.</em></Title>
        <p>{copy.processIntro}</p>
      </div>
      <ol className={styles.steps}>
        {copy.steps.map((step, index) => <li key={step.title}>
          <span aria-hidden="true">0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>)}
      </ol>
      <p className={styles.pricing}>{copy.pricing}</p>
    </section>

    <section className={`section ${styles.compareSection}`} data-section="comparison">
      <div className={styles.sectionHead}>
        <p className="eyebrow">DIE PASSENDE FAHRT</p>
        <Title>Direkter Transfer oder <em>stundenweise?</em></Title>
        <p>Beide Varianten haben ihren Platz. Entscheidend ist, ob Ihr Tag einen festen Zielpunkt hat oder mehrere Stationen.</p>
      </div>
      <div className={styles.compare}>
        <article className={styles.compareDirect}>
          <p className="eyebrow">FESTE STRECKE</p>
          <h3>{copy.comparison.direct.title}</h3>
          <p className={styles.compareBody}>{copy.comparison.direct.text}</p>
          <ul>{copy.comparison.direct.points.map(point => <li key={point}><Check/>{point}</li>)}</ul>
        </article>
        <div className={styles.compareDivider} aria-hidden="true"><span>oder</span></div>
        <article className={styles.compareHourly}>
          <p className="eyebrow">FLEXIBLER RAHMEN</p>
          <h3>{copy.comparison.hourly.title}</h3>
          <p className={styles.compareBody}>{copy.comparison.hourly.text}</p>
          <ul>{copy.comparison.hourly.points.map(point => <li key={point}><Check/>{point}</li>)}</ul>
        </article>
      </div>
    </section>

    <section className={`section ${styles.benefits}`} data-section="benefits">
      <div className={styles.benefitsHead}>
        <p className="eyebrow">SECHS GRÜNDE</p>
        <Title>Was unseren Service <em>besonders macht.</em></Title>
        <Prose paragraphs={[copy.benefitsIntro]}/>
      </div>
      <ol className={styles.benefitList}>
        {copy.benefits.map((benefit, index) => <li key={benefit.title}>
          <span className={styles.benefitNumber} aria-hidden="true">0{index + 1}</span>
          <Glyph type={benefitIcons[index]}/>
          <div><h3>{benefit.title}</h3><p>{benefit.text}</p></div>
        </li>)}
      </ol>
    </section>

    <section className={`section ${styles.fleet}`} data-section="fleet">
      <div className={styles.sectionHead}>
        <p className="eyebrow">FAHRZEUGKLASSEN</p>
        <Title>Die passende Klasse <em>für Ihren Tag.</em></Title>
        <Prose paragraphs={[copy.fleetIntro]}/>
      </div>
      <table className={styles.fleetTable}>
        <caption className="sr-only">Vergleich der Fahrzeugklassen für stundenweise Chauffeurfahrten in München</caption>
        <thead><tr><th scope="col">Klasse</th><th scope="col">Fahrzeug</th><th scope="col">Geeignet für</th><th scope="col">Anfrage</th></tr></thead>
        <tbody>
          {copy.vehicles.map(vehicle => <tr key={vehicle.key}>
            <th scope="row"><span>{vehicle.category}</span></th>
            <td data-label="Fahrzeug"><strong>{vehicle.model}</strong><small>{vehicle.text}</small></td>
            <td data-label="Geeignet für">{vehicle.use}</td>
            <td data-label="Anfrage"><a className="text-link" href={'?klasse=' + encodeURIComponent(vehicle.bookingClass) + '#anfrage'}>Klasse anfragen <Arrow diagonal/></a></td>
          </tr>)}
        </tbody>
      </table>
      <p className={styles.fleetNote}>Geben Sie bei der Anfrage Personen- und Gepäckzahl an. Die konkrete Fahrzeugkonfiguration bestätigen wir im Angebot.</p>
    </section>

    <section className={`section ${styles.regular}`} data-section="regular">
      <div className={styles.regularCopy}>
        <p className="eyebrow">WIEDERKEHRENDE WEGE</p>
        <Title>Regelmäßige Fahrten <em>und Ziele.</em></Title>
        <Prose paragraphs={[copy.regular, copy.loyalty]}/>
      </div>
      <ul className={styles.destinations}>
        {destinations.map((destination, index) => <li key={destination}><span aria-hidden="true">0{index + 1}</span>{destination}</li>)}
      </ul>
    </section>

    <section className={`section ${styles.studio}`} data-section="booking">
      <div className={styles.studioFrame}>
        <div className={styles.studioIntro}>
          <p className="eyebrow">IHRE ANFRAGE</p>
          <Title>Ihr Tag beginnt <em>mit einem Gespräch.</em></Title>
          <Prose paragraphs={copy.booking}/>
          <ul className={styles.contact}>
            <li><a href={phone}>Jetzt anrufen <Arrow diagonal/></a></li>
            <li><a href="mailto:info@munichlimoservice.com">info@munichlimoservice.com <Arrow diagonal/></a></li>
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <WhatsAppIcon/></a></li>
          </ul>
          <p className={styles.studioNote}>Eine Fahrt gilt erst nach persönlicher Bestätigung als gebucht. Dauer, Route, Fahrzeug und Konditionen halten wir im Angebot fest.</p>
        </div>
        <div className={styles.studioForm}>
          <BookingForm initialService="Stundenbuchung"/>
        </div>
      </div>
    </section>

    <section className={`section faq ${styles.faq}`} data-section="faq">
      <div>
        <p className="eyebrow">FRAGEN & ANTWORTEN</p>
        <Title>Was Sie <em>wissen sollten.</em></Title>
        <p>Wenn Ihre Frage hier nicht steht, erreichen Sie uns telefonisch, per E-Mail oder über WhatsApp.</p>
      </div>
      <div>{faq.map(([question, answer]) => <details key={question}>
        <summary><h3>{question}<span aria-hidden="true">+</span></h3></summary><p>{answer}</p>
      </details>)}</div>
    </section>
  </main>;
}
