import Image from 'next/image';
import Hero from '@/components/Hero';
import Link from '@/components/Link';
import {Arrow, Icon, FAQ, CTA, Schema} from '@/components/ui';
import FleetTabs from '@/components/FleetTabs';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {whatsappUrl} from '@/lib/business';
import {defaultFaq, services} from '@/lib/services';
import {metadata as createMetadata} from '@/lib/seo';

export const metadata=createMetadata('Limousinenservice München | Chauffeurservice & Transfer','Limousinenservice München mit Chauffeur: Flughafentransfer, Businessfahrten und individuelle Routen mit Mercedes-Flotte. Fragen Sie Ihre Fahrt persönlich an.');

const homepageFaq: [string, string][] = [
  ["Wie buche ich eine Limousine?","Es ist ganz einfach. Sagen Sie uns zuerst, wohin Sie fahren möchten. Wählen Sie Ihr Auto aus. Bestätigen Sie dann Ihre Buchung. Nutzen Sie dafür Telefon, E-Mail oder WhatsApp. Die Abholzeit stimmen wir vorab mit Ihnen ab. Der Fahrer hilft Ihnen mit dem Gepäck. Dann lehnen Sie sich zurück und genießen die Fahrt."],
  ["Was passiert bei einer Flugverspätung?","Nennen Sie bei der Anfrage Ihre Flugnummer. Dann bemühen wir uns, die Ankunft anhand öffentlich verfügbarer Fluginformationen zu verfolgen, und richten die Abholzeit an der tatsächlichen Landung aus. Die enthaltene Wartezeit beginnt mit der Landung und beträgt am Flughafen München 60 Minuten. Danach berechnen wir je angefangene 15 Minuten 25,00 Euro. Bei einer falschen oder fehlenden Flugnummer beginnt die Wartezeit mit der bestätigten Abholzeit. Annullierung, Umbuchung oder Umleitung teilen Sie uns bitte unverzüglich mit; eine Abholung an einem Ausweichflughafen ist nur nach Bestätigung möglich."],
  ["Sind Kindersitze verfügbar?","Ja. Geben Sie bei der Anfrage Alter und Anzahl der Kinder an. Wir planen dann den passenden Kindersitz und die Fahrzeugklasse ein."],
  ["Sind mehrere Zwischenstopps möglich?","Ja. Bitte nennen Sie alle Zwischenstopps bei der Anfrage. Je nach Route und Dauer können zusätzliche Kosten entstehen."],
  ["Kann ich einen Chauffeur stundenweise buchen?","Ja. Sie buchen Fahrer und Fahrzeug für einen vereinbarten Zeitraum und legen die Zwischenstopps innerhalb dieses Zeitfensters fest. Stornierungen sind bis 24 Stunden vor Beginn kostenfrei; danach können wir den vollen Buchungspreis berechnen."],
  ["Wie funktioniert der Meet-&-Greet-Service?","Ihr Chauffeur empfängt Sie am in der Buchungsbestätigung genannten Treffpunkt, auf Wunsch mit Namensschild. Er hilft beim Gepäck und begleitet Sie zum Fahrzeug."],
  ["Wie werden die Fahrzeuge gewartet?","Wir achten auf gepflegte Fahrzeuge. Fragen zu Fahrzeug, Ausstattung oder Wartung beantworten wir Ihnen vor der Buchung."],
  defaultFaq[1],
];

const benefits = [
  ["Mercedes-Flotte","Gepflegte Mercedes-Fahrzeuge für Business, Transfer und private Anlässe."],
  ["Ortskenntnis","Chauffeure mit Ortskenntnis und ein ruhiger, diskreter Umgang."],
  ["Festpreis nach Bestätigung","Der Preis wird vor der Fahrt schriftlich bestätigt und gilt für die vereinbarte Leistung."],
  ["Rund um die Uhr erreichbar","Anfragen und Fahrten an sieben Tagen, auch nachts und an Feiertagen."],
];

const homepageIcons = {
  car: 'M4 17v2m16-2v2M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3v-4Zm0 0h18M7 15h1m8 0h1',
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 0 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-2v4m10-4v4M3 10h18m-13 5h2m4 0h2',
  award: 'M18 9A6 6 0 1 1 6 9a6 6 0 0 1 12 0Zm-9 5-2 7 5-2 5 2-2-7',
  shield: 'M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Zm-3-10 2 2 4-4',
  phone: 'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6',
};

function HomepageIcon({type}: {type: keyof typeof homepageIcons}) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={homepageIcons[type]}/>
    </svg>
  );
}

export default function Home() {
  return (
    <main id="main" className="home">
      <Schema name="Limousinenservice München" city="München" faq={homepageFaq}/>
      <Hero/>
      <section className="quick-book" aria-label="Schnellzugriff auf Leistungen"><div><p className="eyebrow">IHR NÄCHSTES ZIEL</p><span>Wir bringen Ihren<br/>Tag in Bewegung.</span></div><a href="/limousinenservice-flughafen-munchen/"><Icon type="plane"/><span>Flughafentransfer<small>Von und zum Flughafen</small></span><Arrow diagonal/></a><a href="/chauffeurservice-stundenweise-munchen/"><Icon type="clock"/><span>Stundenweise<small>Nach Ihrem Zeitplan</small></span><Arrow diagonal/></a><a href="/business-chauffeur-munchen/"><Icon type="case"/><span>Businessfahrt<small>Raum für Ihren Fokus</small></span><Arrow diagonal/></a></section>
      <BookingQuick
        id="online-booking-title"
        eyebrow="ONLINE BUCHUNG"
        title={<>Ihre Fahrt <em>direkt online buchen</em></>}
        lead="Wählen Sie Strecke, Fahrzeugklasse und Uhrzeit im Buchungssystem von ETO. Die Verfügbarkeit sehen Sie direkt bei der Auswahl."
        tone="sage"
        autoLoad
        type="booking"
      />
      <GoogleReviews/>
      <section className="section fleet-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DER PASSENDE RAHMEN FÜR IHRE FAHRT</p>
            <h2>Unsere <em>Mercedes-Flotte</em></h2>
          </div>
          <Link className="text-link" href="/fuhrpark/">Flotte entdecken <Arrow diagonal/></Link>
        </div>
        <p className="editorial-text fleet-intro">Die Fahrzeugklasse entscheidet über Platz, Ruhe und Auftritt. Zur Auswahl stehen Limousinen für Geschäftstermine, eine elektrische Premiumklasse sowie Vans für Familien, Teams und zusätzliches Gepäck. Konkretes Modell und Ausstattung bestätigen wir vor der Buchung.</p>
        <FleetTabs/>
        <div className="fleet-care">
          <div className="fleet-care-label">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z m-3-10 2 2 4-4"/>
            </svg>
            <span>Wartung und Kontrolle</span>
          </div>
          <p className="editorial-text">Wir achten auf gepflegte Fahrzeuge. Fragen zu Fahrzeug, Ausstattung oder Wartung beantworten wir Ihnen vor der Buchung.</p>
        </div>
      </section>
      <section className="section service-editorial" id="leistungen">
        <div className="section-heading">
          <div>
            <p className="eyebrow">UNSERE LEISTUNGEN</p>
            <h2>Unsere <em>Chauffeurservices</em></h2>
          </div>
        </div>
        <div className="service-editorial-grid">
          <article className="service-editorial-panel service-editorial-business">
            <div className="service-editorial-top">
              <span className="editorial-icon"><Icon type="case"/></span>
              <span className="service-index" aria-hidden="true">01</span>
            </div>
            <h3>Business-Chauffeur</h3>
            <div className="editorial-text">
              <p>Bei Geschäftsreisen zählen Pünktlichkeit und ein verlässlicher Ablauf. Unser Business-Chauffeurservice bringt Sie zum ICM, ins Werksviertel, zum MOC München und zur <a href="https://messe-muenchen.de/">Messe München</a> – etwa zur BAU, zur EXPO REAL, zur ISPO, zur Intersolar oder zur Electronica. Während der Fahrt können Sie arbeiten, telefonieren oder sich ausruhen.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-airport">
            <div className="service-editorial-top">
              <span className="editorial-icon"><Icon type="plane"/></span>
              <span className="service-index" aria-hidden="true">02</span>
            </div>
            <h3>Exklusive Flughafentransfers</h3>
            <div className="editorial-text">
              <p>Geben Sie bei der Anfrage Ihre Flugnummer an. Dann bemüht sich unser <a href="/limousinenservice-flughafen-munchen/">Limousinenservice zum Flughafen München</a> darum, die Ankunft anhand öffentlich verfügbarer Fluginformationen zu verfolgen, und richtet die Abholzeit an der tatsächlichen Landung aus. Am <a href="https://www.munich-airport.com/">Flughafen München</a> empfängt Sie Ihr Chauffeur am vereinbarten Treffpunkt, hilft beim Gepäck und begleitet Sie zum Fahrzeug.</p>
              <p>Das gilt für Ankunft und Abreise, für den Flughafen Salzburg (SZG), den Münchner Hauptbahnhof, den Ostbahnhof und den Bahnhof Pasing. Die Fahrt führt von Tür zu Tür, ohne Umsteigen. Bei einer Umleitung an einen anderen Flughafen ist eine Abholung nur nach Bestätigung möglich. Wartezeiten und mögliche Zusatzkosten regeln unsere <a href="/agb/">AGB</a>.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-private">
            <div className="service-editorial-top">
              <span className="editorial-icon"><HomepageIcon type="car"/></span>
              <span className="service-index" aria-hidden="true">03</span>
            </div>
            <h3>Private Chauffeurfahrten</h3>
            <div className="editorial-text">
              <p>Nicht jede Fahrt ist beruflich: Hochzeit, Oktoberfest oder ein Besuch im Deutschen Museum. Der Event-Chauffeur holt Sie an der Hoteltür ab, etwa im Bayerischen Hof, im Mandarin Oriental oder im The Charles Hotel.</p>
              <p>Ein privater Fahrer lässt Ihnen Zeit für Viktualienmarkt, Frauenkirche oder einen Tagesausflug nach Neuschwanstein und Salzburg. Familien reisen mit Platz für Gepäck und Kindersitze; für eine <a href="/limousine-mieten-munchen/">Limousine in München</a> stehen mehrere Mercedes-Modelle zur Wahl.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-event">
            <div className="service-editorial-top">
              <span className="editorial-icon"><HomepageIcon type="calendar"/></span>
              <span className="service-index" aria-hidden="true">04</span>
            </div>
            <h3>Event-Fahrservice</h3>
            <div className="editorial-text">
              <p>Der <a href="/event-chauffeur-munchen/">Event-Fahrservice in München</a> bringt Sie zu Gala, Hochzeit oder Firmenfeier und holt Sie anschließend wieder ab. Wir kennen die großen Locations und planen die Anfahrt mit Zeitpuffer.</p>
              <p>Für Hochzeiten sind wir früh vor Ort und helfen beim Ein- und Aussteigen. Zur Wahl stehen S-Klasse, E-Klasse und V-Klasse. Anfragen Sie per Telefon, E-Mail oder WhatsApp; den Preis bestätigen wir vor der Fahrt.</p>
            </div>
          </article>
        </div>
        <div className="service-directory-wrap">
          <p className="eyebrow">ALLE LEISTUNGEN IM ÜBERBLICK</p>
          <div className="service-directory">{services.map(s=><Link href={`/${s.slug}/`} key={s.slug}>{s.name}<Arrow diagonal/></Link>)}</div>
        </div>
      </section>
      <section className="section intro">
        <div className="chauffeur-intro-heading">
          <p className="eyebrow">MOBILITÄT MIT PERSÖNLICHEM ANSPRUCH</p>
          <h2>Ihr Chauffeurservice <em>in München</em></h2>
        </div>
        <div className="editorial-text chauffeur-intro-copy">
          <p>Ein Chauffeurservice beginnt mit Planung: Abholzeit, Route, Fahrzeugklasse und Gepäck müssen zusammenpassen. Wir klären diese Punkte vor der Fahrt und halten sie in der Buchungsbestätigung fest.</p>
          <p>Von der Innenstadt und Schwabing bis Bogenhausen und Ismaning stimmen wir Route, Fahrzeug und Abholzeit auf Ihren Tag ab. Bei Verkehrsbehinderungen passen die Chauffeure die Route an und informieren Sie über Änderungen.</p>
          <p>Fahrten zur Messe München, zur <a href="https://allianz-arena.com/">Allianz Arena</a> und zum Flughafen München gehören ebenso zum Angebot wie Transfers in die umliegenden Regionen. Unser Standort in Ismaning liegt nah am Flughafen.</p>
        </div>
        <div className="chauffeur-intro-visual">
          <Image src="/images/service-chauffeur.webp" alt="Illustration einer schwarzen Limousine mit Chauffeur" fill sizes="(max-width: 760px) 90vw, (max-width: 1680px) 42vw, 670px"/>
        </div>
        <div className="chauffeur-intro-action">
          <Link className="text-link" href="/ueber-uns/">Lernen Sie Munich Limo Service kennen <Arrow diagonal/></Link>
        </div>
      </section>
      <section className="city-section section"><div className="city-visual"><Image src="/images/limousinenservice-muenchen.webp" alt="Illustrative schwarze Limousine mit Chauffeur am Münchner Marienplatz in der Abenddämmerung" fill sizes="(max-width: 760px) 100vw, 50vw"/><span>FIRST CLASS · CHAUFFEUR SERVICE</span></div><div className="city-copy"><p className="eyebrow">CITY-TO-CITY TRANSFERS</p><h2>München ist der Start.<br/><em>Ihr Ziel geht weiter.</em></h2><p className="editorial-text">Ob Marienplatz, Englischer Garten, Schloss Nymphenburg oder BMW Welt – wir bringen Sie zu Ihren gewünschten Zielen. Auch längere Fahrten nach Augsburg, Ingolstadt und Rosenheim organisieren wir gerne. Das gilt auch für unseren <a href="/limousinenservice-munchen-salzburg/">Limousinenservice von München nach Salzburg</a>.</p><div className="routes">{['Frankfurt','Stuttgart','Nürnberg','Salzburg'].map(c=><Link href="/kontakt/#anfrage" key={c}><span>München</span><Arrow/><span>{c}</span><Arrow diagonal/></Link>)}</div><small>Routenbeispiele · Verfügbarkeit und Konditionen auf Anfrage</small></div></section>
      <section className="section quality-section" aria-labelledby="quality-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WAS UNS WICHTIG IST</p>
            <h2 id="quality-title">Warum <em>Munich Limo Service?</em></h2>
          </div>
          <p>Wer einen Limousinenservice bucht, erwartet Zuverlässigkeit, Diskretion und einen klaren Ablauf. Diese Erwartung bestimmt jede Fahrt – von der Fahrzeugwahl bis zur Ankunft.</p>
        </div>
        <div className="quality-grid">
          <div className="quality-panel quality-quote">
            <span className="quality-quote-mark" aria-hidden="true">„</span>
            <p>Gut zu wissen:</p>
            <blockquote>„Mit Ihrer Flugnummer sind am Flughafen München 60 Minuten Wartezeit ab der Landung enthalten. Danach berechnen wir je angefangene 15 Minuten 25,00 Euro.“</blockquote>
          </div>
          <div className="quality-panel quality-experience">
            <span className="editorial-icon"><HomepageIcon type="award"/></span>
            <p><strong>24/7</strong> Anfragen möglich</p>
          </div>
          <div className="quality-panel quality-planning">
            <span className="editorial-icon"><Icon type="route"/></span>
            <div className="editorial-text">
              <p>Wir organisieren private und geschäftliche Fahrten in München und Umgebung. Wir planen vorausschauend, reagieren auf Änderungen und halten Absprachen schriftlich fest.</p>
              <p>Für mehrere Stationen an einem Tag eignet sich der <a href="/chauffeurservice-stundenweise-munchen/">stundenweise Chauffeurservice in München</a>. Abgerechnet wird der vereinbarte Zeitraum.</p>
            </div>
          </div>
          <div className="quality-panel quality-safety">
            <span className="editorial-icon"><HomepageIcon type="shield"/></span>
            <div className="editorial-text">
              <p>Gepflegte Fahrzeuge, erfahrene Fahrer und klare Absprachen sind die Grundlage. Die Chauffeure bleiben auch bei hohem Verkehrsaufkommen ruhig. Vor der Buchung erhalten Sie klare Angaben zu Fahrt, Fahrzeug und Preis.</p>
            </div>
          </div>
        </div>
        <div className="trust-benefits">
          {benefits.map(([title, text], index) => (
            <div key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <FAQ items={homepageFaq} heading={<>Häufig gestellte <em>Fragen</em></>}/>
      <section className="section booking-section" id="buchung" aria-labelledby="booking-title">
        <div className="booking-editorial">
          <p className="eyebrow">INDIVIDUELLES ANGEBOT</p>
          <h2 id="booking-title">Individuelles Angebot <em>anfragen</em></h2>
          <div className="editorial-text">
            <p>Für Standardfahrten nutzen Sie unsere <a href="/book-online/">Online-Buchung mit Preisberechnung</a>. Dieses Formular ist für Sonderwünsche gedacht: komplexe Routen mit mehreren Stopps, besondere Anforderungen oder individuell geplante Fahrten.</p>
            <p>Nennen Sie uns Ihre Wünsche telefonisch unter <a href="tel:+498937049601">+49 89 37049601</a>, per E-Mail an <a href="mailto:info@munichlimoservice.com">info@munichlimoservice.com</a> oder über WhatsApp. Unser Büro in Ismaning ist rund um die Uhr erreichbar. Für jede Fahrt gelten unsere <a href="/agb/">Allgemeingeschäftsbedingungen</a>.</p>
          </div>
          <ul className="booking-contacts">
            <li>
              <a href="tel:+498937049601">
                <span className="editorial-icon"><HomepageIcon type="phone"/></span>
                <span><strong>Telefon</strong><small>+49 89 37049601</small></span>
                <Arrow diagonal/>
              </a>
            </li>
            <li>
              <a href="mailto:info@munichlimoservice.com">
                <span className="editorial-icon"><HomepageIcon type="mail"/></span>
                <span><strong>E-Mail</strong><small>info@munichlimoservice.com</small></span>
                <Arrow diagonal/>
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <span className="editorial-icon"><WhatsAppIcon/></span>
                <span><strong>WhatsApp</strong><small>Nachricht schreiben</small></span>
                <Arrow diagonal/>
              </a>
            </li>
            <li>
              <div>
                <span className="editorial-icon"><HomepageIcon type="pin"/></span>
                <span><strong>Büro</strong><small>Carl-Zeiss-Ring 15a, 85737 Ismaning</small></span>
              </div>
            </li>
          </ul>
        </div>
        <BookingForm/>
      </section>
      <CTA><p className="editorial-text">Standardfahrt online buchen oder ein individuelles Angebot für Sonderwünsche anfragen.</p></CTA>
    </main>
  );
}
