import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Arrow, Icon } from '@/components/ui';
import { business, ready, whatsappUrl } from '@/lib/business';
import { fleet } from '@/lib/fleet';
import { copy, destinations, faq, trustHighlights } from './copy';
import styles from './airport.module.css';

const origin = 'https://munichlimoservice.com';
const url = origin + '/limousinenservice-flughafen-munchen/';
const serviceName = 'Limousinenservice Flughafen München';
const title = 'Limousinenservice Flughafen München | 24/7 Transfer';
const description = 'Buchen Sie Ihren Limousinenservice Flughafen München mit erfahrenen Chauffeuren, Mercedes-Flotte, Flugüberwachung und Meet & Greet. Rund um die Uhr.';
const heroImage = '/images/service-chauffeur.webp';
const heroAlt = 'Ein Chauffeur hält die Tür einer schwarzen Limousine für einen Fahrgast offen.';
const studioImage = '/images/studio-first-class-side.webp';
const heroBreak = copy.hero.body[0].indexOf(' Mit unserem');
const heroLead = copy.hero.body[0].slice(0, heroBreak);
const heroContinuation = copy.hero.body[0].slice(heroBreak + 1);
const phone = `tel:${business.phoneInternational}`;
const airportFleet = fleet.filter(vehicle => ['business-class', 'first-class', 'business-van'].includes(vehicle.image));

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: ready && business.siteUrl === origin, follow: true },
  openGraph: {
    title, description, url, siteName: business.name, type: 'website', locale: 'de_DE',
    images: [{ url: origin + heroImage, alt: heroAlt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [origin + heroImage] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage', '@id': url + '#webpage', url, name: copy.hero.title,
      description, inLanguage: 'de-DE', mainEntity: { '@id': url + '#service' },
    },
    {
      '@type': 'Service', '@id': url + '#service', url, name: serviceName,
      serviceType: 'Flughafentransfer mit Limousine und Chauffeur',
      provider: { '@id': origin + '/#organization', name: business.name },
      areaServed: { '@type': 'City', name: 'München' },
    },
  ],
};

const inlineLinks: Record<string, string> = {
  'Flughafen München (MUC)': 'https://www.munich-airport.de/',
  'Münchner Hauptbahnhof': 'https://db.info/muenchen-hbf',
  'Executive Chauffeur München': origin + '/business-chauffeur-munchen/',
  'Chauffeurservice stundenweise München': origin + '/chauffeurservice-stundenweise-munchen/',
  'Limousinenservice München Salzburg': origin + '/limousinenservice-munchen-salzburg/',
  'Event Chauffeur München': origin + '/event-chauffeur-munchen/',
  'Limousine mieten München': origin + '/limousine-mieten-munchen/',
  'Limousinenservice München': '/',
  AGB: '/agb/',
};

function Paragraphs({ body, anchors = [] }: { body: string[]; anchors?: string[] }) {
  const tokens = ['**Flughafentransfer München Limousine**', 'AGB', ...anchors];
  const matcher = new RegExp('(' + tokens.map(token => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g');
  return <div className={styles.copy}>
    {body.map(paragraph => <p key={paragraph}>{paragraph.split(matcher).map((part, index) => {
      if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
      return anchors.includes(part) || part === 'AGB' ? <a key={index} href={inlineLinks[part]}>{part}</a> : part;
    })}</p>)}
  </div>;
}

function SectionTitle({ text, accent, eyebrow }: { text: string; accent?: string; eyebrow?: string }) {
  return <div className={styles.sectionTitle}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{accent ? <>{text} <em>{accent}</em></> : text}</h2>
  </div>;
}

function Panel({ entry, icon, tone, anchors, children, className = '' }: {
  entry: { title: string; body: string[] };
  icon: string;
  tone?: 'sage' | 'cream' | 'dark';
  anchors?: string[];
  children?: ReactNode;
  className?: string;
}) {
  return <article className={`${styles.panel} ${tone ? styles[tone] : ''} ${className}`}>
    <span className={styles.icon}><Icon type={icon}/></span>
    <h3>{entry.title}</h3>
    <Paragraphs body={entry.body} anchors={anchors}/>
    {children}
  </article>;
}

function Highlights({ items, icons }: { items: string[]; icons: string[] }) {
  return <ul className={styles.highlights}>
    {items.map((item, i) => <li key={item}><span className={styles.icon}><Icon type={icons[i]}/></span>{item}</li>)}
  </ul>;
}

const airportIcons = {
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  car: 'M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18M7 15h1m8 0h1',
  arrive: 'M3 20h18M3 8l2 5 13 4c2 .6 3-.9 1.4-2.1l-4-3-3-5-2 .3 1.5 4-4.3-1.4L5 7Z',
  depart: 'M3 20h18M3 12l4 4 13-6c1.7-.9 1-2.8-.8-2.6l-5.1 1-5.6-3L7 6.5l3.9 3.9-4 1.5-2.3-1.2Z',
  sign: 'M4 5h16v10H4zM9 9h6m-5 6v4m4-4v4m-7 0h10',
  phone: 'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6',
  payment: 'M3 6h18v12H3zM3 10h18m-14 4h3',
};

function AirportIcon({ type }: { type: keyof typeof airportIcons }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={airportIcons[type]}/></svg>;
}

function FlightLine() {
  return <svg className={styles.flightLine} viewBox="0 0 360 78" fill="none" aria-hidden="true">
    <path d="M12 62C69 62 81 18 141 18s87 44 150 44h50" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 6"/>
    <circle cx="12" cy="62" r="5" stroke="currentColor"/>
    <path d="m335 57 6 5-6 5M167 17l9 3-4-8 2-2 7 10 10 1c3 0 4 3 0 4l-10 1-7 9-2-2 4-8-9 1-4-3z" stroke="currentColor" strokeLinejoin="round"/>
  </svg>;
}

export default function MunichAirportPage() {
  return <main id="main" lang="de-DE" className={`airport-page ${styles.page}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <section className={`section ${styles.hero}`} data-section="hero">
      <div>
        <p className="eyebrow">MUNICH LIMO SERVICE · MUC</p>
        <h1>Limousinenservice Flughafen München <em>– Exklusiver Flughafentransfer</em></h1>
        <Paragraphs body={[heroLead]}/>
        <div className="actions">
          <a className="button" href="#anfrage">Fahrt anfragen <Arrow/></a>
          <a className="text-link" href={phone}>Jetzt anrufen <Arrow diagonal/></a>
        </div>
      </div>
      <figure className={styles.heroVisual}>
        <Image src={studioImage} alt="Schwarze Mercedes-Benz S-Klasse in einer neutralen Studioaufnahme" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 90vw, (max-width: 1280px) 51vw, 735px"/>
        <figcaption><span>MUC</span> <span>Flughafen München</span></figcaption>
      </figure>
    </section>

    <div className={`section ${styles.continuation}`} data-section="hero-continuation">
      <Paragraphs body={[heroContinuation, copy.hero.body[1]]}/>
      <Highlights items={trustHighlights} icons={['clock', 'case', 'plane']}/>
    </div>

    <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Flughafentransfer <em>online buchen</em></>}
        lead="Tragen Sie Abholort, Ziel, Datum und Flugnummer im Buchungssystem von ETO ein. So sehen Sie Fahrzeugklasse und Verfügbarkeit direkt bei der Auswahl."
        tone="light"
      />
      <GoogleReviews/>

      <section className={`section ${styles.intro}`} data-section="introduction">
      <SectionTitle text="Premium Limousinenservice" accent="für den Flughafen München"/>
      <ol className={styles.journeyList}>
        {[
          { label: 'Ihre Wunschadresse', icon: <AirportIcon type="pin"/> },
          { label: 'Ihr persönlicher Chauffeur', icon: <AirportIcon type="car"/> },
          { label: 'Flughafen München (MUC)', icon: <Icon type="plane"/> },
        ].map(({ label, icon }) => <li key={label}><span className={styles.icon}>{icon}</span>{label}</li>)}
      </ol>
      <div className={styles.introCopy}>
        {copy.intro.body.map((paragraph, i) =>
          <Paragraphs key={paragraph} body={[paragraph]} anchors={i === 0 ? ['Flughafen München (MUC)'] : []}/>
        )}
      </div>
      <div className={styles.overview} data-section="services">
        <Panel entry={copy.airportTransfer} icon="plane" tone="dark" className={styles.featured}>
          <FlightLine/>
        </Panel>
        <Panel entry={copy.executive} icon="case" tone="cream" anchors={['Executive Chauffeur München']}/>
        <Panel entry={copy.reliable} icon="route" tone="sage" anchors={['Münchner Hauptbahnhof']}/>
      </div>
    </section>

    <section className={`section ${styles.dark}`} data-section="benefits">
      <SectionTitle text="Warum unseren Limousinenservice" accent="Flughafen München wählen?" eyebrow="WAS UNS WICHTIG IST"/>
      <Paragraphs body={copy.benefits.body}/>
      <ol className={styles.benefits}>
        {[
          { entry: copy.chauffeurs, icon: <AirportIcon type="car"/> },
          { entry: copy.availability, icon: <Icon type="clock"/> },
          { entry: copy.tracking, icon: <Icon type="plane"/> },
          { entry: copy.prices, icon: <AirportIcon type="payment"/> },
        ].map(({ entry, icon }, index) => <li key={entry.title}>
          <div className={styles.benefitBadge}><span className={styles.icon}>{icon}</span><span aria-hidden="true">0{index + 1}</span></div>
          <div><h3>{entry.title}</h3><Paragraphs body={entry.body}/></div>
        </li>)}
      </ol>
    </section>

    <section className="section" data-section="journey">
      <SectionTitle text="Komfortable Fahrten" accent="für jede Flughafenreise"/>
      <Paragraphs body={copy.journey.body}/>
      <div className={styles.arrivalFeature}>
        <div className={styles.flightModes}>
          <div><span className={styles.icon}><AirportIcon type="arrive"/></span>Ankunft</div>
          <div><span className={styles.icon}><AirportIcon type="depart"/></span>Abreise</div>
        </div>
        <div>
          <h3>{copy.arrival.title}</h3>
          <Paragraphs body={copy.arrival.body}/>
        </div>
      </div>
      <div className={styles.journeySupport}>
        <Panel entry={copy.businessTravel} icon="case" anchors={['Chauffeurservice stundenweise München']}/>
        <article className={styles.panel + ' ' + styles.meetCard}>
          <span className={styles.icon}><AirportIcon type="sign"/></span>
          <div><h3>{copy.meet.title}</h3><Paragraphs body={copy.meet.body}/></div>
        </article>
      </div>
    </section>

    <section className={`section ${styles.fleet}`} data-section="fleet">
      <SectionTitle text="Unsere Luxusfahrzeuge" accent="für den Flughafen München"/>
      <Paragraphs body={copy.fleet.body}/>
      <fieldset className={styles.fleetShowcase}>
        <legend className="sr-only">Fahrzeugklasse auswählen</legend>
        <div className={styles.fleetChoices}>
          {airportFleet.map((vehicle, index) => <label key={vehicle.image} className={styles.fleetChoice}>
            <input type="radio" name="airport-fleet" defaultChecked={index === 0} className="sr-only"/>
            <span>{vehicle.name}</span>
          </label>)}
        </div>
        <div className={styles.fleetStage}>
          {airportFleet.map(vehicle => <article key={vehicle.image} className={styles.vehicle}>
            <div className={styles.vehicleVisual}>
              <Image src={'/images/fleet-' + vehicle.image + '-cutout.webp'} alt={'Beispielansicht: ' + vehicle.model} width={1200} height={640} sizes="(max-width: 760px) 85vw, 56vw"/>
            </div>
            <div className={styles.vehicleDetails}>
              <p className="eyebrow">{vehicle.name}</p>
              <h3>{vehicle.model}</h3>
              <a href={'?klasse=' + encodeURIComponent(vehicle.name) + '#anfrage'} className="button">Fahrt anfragen <Arrow diagonal/></a>
            </div>
          </article>)}
        </div>
      </fieldset>
    </section>

    <section className={`section ${styles.destinations}`} data-section="destinations">
      <SectionTitle text="Flughafentransfers" accent="über München hinaus"/>
      <div className={styles.destinationLayout}>
        <ul className={styles.destinationList} aria-label="Regionale Ziele">
          {['Salzburg', 'Augsburg', 'Ingolstadt', 'Rosenheim', 'Regensburg'].map(city =>
            <li key={city}><AirportIcon type="pin"/>{city}</li>
          )}
        </ul>
        <div className={styles.destinationCopy}>
          <article>
            <h3>Regionale und internationale Fahrten</h3>
            <Paragraphs body={[destinations[0]]} anchors={['Limousinenservice München Salzburg']}/>
          </article>
          <article>
            <h3>Stadtrundfahrten und besondere Anlässe</h3>
            <Paragraphs body={[destinations[1]]} anchors={['Event Chauffeur München', 'Limousine mieten München']}/>
          </article>
        </div>
      </div>
    </section>

    <section className={'section ' + styles.private} data-section="private">
      <figure className={styles.privateVisual}><Image src={heroImage} alt={heroAlt} fill sizes="(max-width: 760px) 88vw, 44vw"/></figure>
      <div className={styles.privateCopy}>
        <SectionTitle text="Privater Chauffeur Flughafen München –" accent="Individuell und exklusiv reisen"/>
        <Paragraphs body={copy.privateChauffeur.body}/>
        <ul className={styles.privateHighlights}>{['Persönlicher Service', 'Erfahrene Chauffeure', 'Individuelle Fahrten'].map(item => <li key={item}>{item}</li>)}</ul>
        <a className="text-link" href="#anfrage">Fahrt anfragen <Arrow diagonal/></a>
      </div>
    </section>

    <section className={`section ${styles.dark} ${styles.booking}`} data-section="booking">
      <div>
        <SectionTitle text="Buchen Sie Ihren Limousinenservice" accent="Flughafen München noch heute"/>
        <Paragraphs body={copy.booking.body} anchors={['Limousinenservice München']}/>
        <ul className={styles.contacts}>
          <li><a href="mailto:info@munichlimoservice.com"><span className={styles.icon}><AirportIcon type="mail"/></span><span>info@munichlimoservice.com</span><Arrow diagonal/></a></li>
          <li><a href={phone}><span className={styles.icon}><AirportIcon type="phone"/></span><span>Jetzt anrufen</span><Arrow diagonal/></a></li>
          <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><span className={styles.icon}><WhatsAppIcon/></span><span>WhatsApp</span><Arrow diagonal/></a></li>
          <li><span className={styles.icon}><Icon type="route"/></span>Ismaning, Deutschland</li>
        </ul>
      </div>
      <BookingForm/>
    </section>

    <section className={`section faq ${styles.faq}`} data-section="faq">
      <SectionTitle text="Häufig gestellte" accent="Fragen" eyebrow="GUT ZU WISSEN"/>
      <div>
        {faq.map(([question, answer]) => <details key={question}>
          <summary><h3>{question}<span aria-hidden="true">+</span></h3></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
  </main>;
}

