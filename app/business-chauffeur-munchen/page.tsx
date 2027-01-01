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
import styles from './business.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/business-chauffeur-munchen/';
const serviceName = 'Business Chauffeur München';
const title = 'Business Chauffeur München | Executive & VIP Service';
const heading = serviceName + ' – Exklusiver Chauffeurservice für Geschäftsreisen';
const description = 'Ihr Business Chauffeur München für Geschäftsreisen, Meetings und Messen. Exklusiver Executive- und VIP-Chauffeurservice mit Mercedes-Flotte.';
const heroImage = '/images/service-business.webp';
const heroAlt = 'Illustrative Szene mit einem Geschäftsreisenden und einer schwarzen Limousine vor einem Gebäude.';
const phone = 'tel:' + business.phoneInternational;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: ready && business.siteUrl === origin, follow: true },
  openGraph: { title, description, url, siteName: business.name, type: 'website', locale: 'de_DE', images: [{ url: origin + heroImage, alt: heroAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [origin + heroImage] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: heading, description, inLanguage: 'de-DE', mainEntity: { '@id': url + '#service' } },
    { '@type': 'Service', '@id': url + '#service', url, name: serviceName, description, serviceType: 'Chauffeurservice für Geschäftsreisen und Veranstaltungen', provider: { '@id': origin + '/#organization', name: business.name }, areaServed: [{ '@type': 'City', name: 'München' }, { '@type': 'AdministrativeArea', name: 'Bayern' }] },
  ],
};

const links: Record<string, string> = {
  'Flughafentransfer München Limousine': '/limousinenservice-flughafen-munchen/',
  'Event Chauffeur München': origin + '/event-chauffeur-munchen/',
  'Privater Fahrer München': '/limousine-mieten-munchen/',
  'Limousine mieten München': origin + '/limousine-mieten-munchen/',
  'Chauffeurservice stundenweise München': origin + '/chauffeurservice-stundenweise-munchen/',
  'Limousinenservice München Salzburg': origin + '/limousinenservice-munchen-salzburg/',
  'Limousinenservice München': '/',
  'Flughafen München (MUC)': 'https://www.munich-airport.de/',
  'Messe München': 'https://messe-muenchen.de/',
  'Fahrservice für mehrere Termine': '/blog/fahrservice-fur-mehrere-termine/',
};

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

function BookingLink({ href = '#anfrage', secondary = false }: { href?: string; secondary?: boolean }) {
  return <a className={secondary ? 'text-link' : 'button'} href={href}>Geschäftsfahrt anfragen <Arrow diagonal={secondary}/></a>;
}

const localIcons = {
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5m-8 7h2m4 0h2',
  hotel: 'M3 19V6m0 10h18m0 3v-8H9v5M6 12h1m-4-3h5',
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 0 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  car: 'M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18M7 15h1m8 0h1',
  discreet: 'M12 21s7-3 7-9V5l-7-3-7 3v7c0 6 7 9 7 9Zm-3-9 2 2 4-4',
};

function Mark({ type }: { type: string }) {
  const path = localIcons[type as keyof typeof localIcons];
  return <span className={styles.mark}>
    {path ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg> : <Icon type={type}/>}
  </span>;
}

const itinerary = [
  ['Flughafen München', 'plane'], ['Hotel', 'hotel'], ['Geschäftstermin', 'case'], ['Messe oder Konferenz', 'calendar'], ['Rückfahrt', 'route'],
];
const checklist = ['Abholdatum und Uhrzeit', 'Abholadresse und Fahrtziel', 'Personen- und Gepäckzahl', 'Gewünschte Fahrzeugklasse', 'Flugnummer, falls relevant', 'Termine und Zwischenstopps', 'Besondere Anforderungen'];

export default function BusinessChauffeurPage() {
  return <main id="main" lang="de-DE" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <section className={`section ${styles.hero}`} data-section="hero">
      <div className={styles.heroEditorial}>
        <p className="eyebrow">MUNICH LIMO SERVICE · GESCHÄFTSREISEN</p>
        <h1>Business Chauffeur München <em>– Exklusiver Chauffeurservice für Geschäftsreisen</em></h1>
        <Prose paragraphs={[copy.hero]}/>
        <div className="actions"><BookingLink/><a className="text-link" href={phone}>Jetzt anrufen <Arrow diagonal/></a></div>
      </div>
      <figure className={styles.heroImage}>
        <Image src={heroImage} alt={heroAlt} fill preload sizes="(max-width:760px) 96vw, (max-width:1728px) 98vw, 1680px"/>
      </figure>
    </section>

    <div className={`section ${styles.continuation}`} data-section="continuation">
      <ul className={styles.trust}>
        {([['Professionelle Chauffeure', 'case'], ['Individuelle Reiseplanung', 'route'], ['Diskreter Service', 'discreet'], ['Mercedes-Flotte', 'car']]).map(([text, icon]) =>
          <li key={text}><Mark type={icon}/>{text}</li>
        )}
      </ul>
      <Prose paragraphs={copy.introduction}/>
    </div>

    <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Geschäftsfahrt <em>online buchen</em></>}
        lead="Planen Sie Ihre Businessfahrt mit Abholzeit, Route und gewünschter Fahrzeugklasse im Buchungssystem von ETO."
        tone="forest"
      />
      <GoogleReviews/>

      <section className={`section ${styles.experience}`} data-section="experience">
      <Title>Unsere Business-Chauffeurservices <em>in München</em></Title>
      <div className={styles.experienceGrid}>
        <div className={styles.experienceLead}><Prose paragraphs={[copy.experience[0]]}/></div>
        <figure className={styles.interior}><Image src="/images/studio-first-class-back-seats.webp" alt="Ledersitze im Fond einer Mercedes S-Klasse" fill sizes="(max-width:760px) 88vw, 50vw"/></figure>
        <div className={styles.experienceEnd}><Prose paragraphs={[copy.experience[1]]}/><ul className={styles.inlineHighlights}><li>Zeit für Ihr Business</li><li>Ruhe während der Fahrt</li><li>Persönlicher Chauffeurservice</li></ul></div>
      </div>
    </section>

    <section className="section" data-section="services">
      <Title>Unser exklusiver Fahrservice <em>München umfasst</em></Title>
      <div className={styles.services}>
        <article className={`${styles.executive} ${styles.dark}`}>
          <div className={styles.executiveHeading}><Mark type="case"/><h3>Executive Chauffeur München</h3></div>
          <div><Prose paragraphs={copy.executive}/><BookingLink secondary/></div>
        </article>
        <article className={styles.event}>
          <div className={styles.eventGraphic} aria-hidden="true"><span>02</span><Mark type="calendar"/></div>
          <div><h3>Event Chauffeur München</h3><Prose paragraphs={copy.events}/></div>
        </article>
        <article className={styles.airport}>
          <div><Mark type="plane"/><h3>Zuverlässige Flughafentransfers</h3></div>
          <Prose paragraphs={copy.airport}/>
        </article>
      </div>
    </section>

    <section className={`section ${styles.benefitsSection}`} data-section="benefits">
      <Title>Warum Unternehmen unseren <em>Business Chauffeur München wählen</em></Title>
      <ol className={styles.benefits}>
        {copy.benefits.map((item, i) => <li key={item.title}>
          <div><Mark type={['discreet', 'car', 'route', 'clock'][i]}/><span aria-hidden="true">0{i + 1}</span></div>
          <div><h3>{item.title}</h3><Prose paragraphs={[item.text]}/></div>
        </li>)}
      </ol>
    </section>

    <section className={`section ${styles.planning}`} data-section="planning">
      <Title>Ihr zuverlässiger Partner <em>für Geschäftsreisen in München</em></Title>
      <Prose paragraphs={[copy.partner]}/>
      <figure className={styles.itinerary}>
        <figcaption>Beispiel für eine Geschäftsroute</figcaption>
        <ol>{itinerary.map(([label, icon], i) => <li key={label}><Mark type={icon}/><span><small aria-hidden="true">0{i + 1}</small>{label}</span></li>)}</ol>
      </figure>
      <div className={styles.planningGrid}>
        <div className={styles.planningCopy}>
          <article><h3>Maßgeschneiderte Chauffeur-Lösungen für jedes Unternehmen</h3><Prose paragraphs={copy.tailored}/></article>
          <article><h3>Erfahrene Chauffeure mit hervorragender Ortskenntnis in München</h3>
            <dl className={styles.geography}>
              <div><dt>München und Umgebung</dt><dd><Prose paragraphs={[copy.local[0]]}/></dd></div>
              <div><dt>Überregionale Geschäftsreisen</dt><dd><Prose paragraphs={[copy.local[1]]}/></dd></div>
            </dl>
          </article>
        </div>
        <div className={styles.checklist}>
          <Mark type="calendar"/><h3>Angaben für Ihre Fahrtanfrage</h3>
          <ul>{checklist.map(item => <li key={item}><svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="m4 9 3 3 7-7"/></svg>{item}</li>)}</ul>
          <BookingLink secondary/>
        </div>
      </div>
    </section>

    <section className={`section ${styles.fleet}`} data-section="fleet">
      <Title>Reisen Sie komfortabel <em>mit unserer exklusiven Mercedes-Flotte</em></Title>
      <Prose paragraphs={[copy.fleet]}/>
      <fieldset className={styles.fleetShowcase}>
        <legend className="sr-only">Fahrzeugklasse auswählen</legend>
        <div className={styles.showroomVisual}>
          {copy.vehicles.map(vehicle => <div key={vehicle.key} className={styles.vehicleVisual}>
            <Image src={'/images/fleet-' + vehicle.key + '-cutout.webp'} alt={'Beispielansicht: ' + vehicle.model} width={1200} height={640} sizes="(max-width:760px) 85vw, 720px"/>
          </div>)}
        </div>
        <div className={styles.fleetChoices}>
          {copy.vehicles.map((vehicle, index) => <label key={vehicle.key} className={styles.fleetChoice}>
            <input type="radio" name="business-fleet" defaultChecked={index === 0} className="sr-only"/>
            <span>{vehicle.category}</span>
          </label>)}
        </div>
        <div className={styles.fleetStage}>
          {copy.vehicles.map(vehicle => <article key={vehicle.key} className={styles.vehicle}>
            <div className={styles.vehicleDetails}>
              <p className="eyebrow">{vehicle.category}</p><h3>{vehicle.model}</h3><p className={styles.vehicleDescription}>{vehicle.text}</p>
              <BookingLink href={'?klasse=' + encodeURIComponent(vehicle.bookingClass) + '#anfrage'}/>
            </div>
          </article>)}
        </div>
      </fieldset>
      <p className={styles.fleetNote}>Geben Sie bitte die Personen- und Gepäckzahl an, damit wir die passende Fahrzeugkonfiguration bestätigen können.</p>
    </section>

    <section className={`section ${styles.hotels}`} data-section="hotels">
      <div><Mark type="hotel"/><Title>Geschäftshotels <em>in München</em></Title><Prose paragraphs={[
        'Für die Fahrt zu Ihrem Hotel stimmen wir Abholzeit und Zieladresse im Voraus mit Ihnen ab. Auch nach einem langen Geschäftstag können Sie sich auf der Fahrt zurücklehnen.',
        'Das Hilton Munich Park ist wegen eines Umbaus geschlossen.',
      ]}/></div>
      <ul>{copy.hotels.map(hotel => <li key={hotel}>{hotel}</li>)}</ul>
    </section>

    <section className={`section ${styles.dark} ${styles.vip}`} data-section="vip">
      <figure><Image src="/images/service-chauffeur.webp" alt="Ein Chauffeur hält einem Fahrgast die Tür einer schwarzen Limousine auf." fill sizes="(max-width:760px) 95vw, (max-width:1728px) 95vw, 1680px"/></figure>
      <div className={styles.vipEditorial}><p className="eyebrow">MUNICH LIMO SERVICE</p><Title>VIP Chauffeurservice München <em>für besondere Ansprüche</em></Title>
        <Prose paragraphs={copy.vip}/><ul className={styles.inlineHighlights}><li>Diskretion</li><li>Persönliche Betreuung</li><li>Individuelle Reiseplanung</li></ul><BookingLink secondary/>
      </div>
    </section>

    <section className={`section ${styles.booking}`} data-section="booking">
      <div className={styles.bookingIntro}><Title>Buchen Sie noch heute Ihren <em>Business Chauffeur München</em></Title><Prose paragraphs={copy.booking}/>
        <p className={styles.formHint}>Weitere Termine oder besondere Anforderungen können Sie im Nachrichtenfeld angeben.</p>
        <ul className={styles.contact}>
          <li><a href={phone}>Jetzt anrufen <Arrow diagonal/></a></li>
          <li><a href="mailto:info@munichlimoservice.com">info@munichlimoservice.com <Arrow diagonal/></a></li>
          <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <WhatsAppIcon/></a></li>
        </ul>
      </div><BookingForm initialService="Businessfahrt"/>
    </section>

    <section className={`section faq ${styles.faq}`} data-section="faq">
      <Title>Häufig gestellte <em>Fragen</em></Title>
      <div>{faq.map(([question, answer]) => <details key={question}>
        <summary><h3>{question}<span aria-hidden="true">+</span></h3></summary><p>{answer}</p>
      </details>)}</div>
    </section>
  </main>;
}

