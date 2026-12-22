import Image from 'next/image';
import Hero from '@/components/Hero';
import Link from '@/components/Link';
import {Arrow, Icon, FAQ, CTA, Process, Schema} from '@/components/ui';
import FleetTabs from '@/components/FleetTabs';
import BookingForm from '@/components/BookingForm';
import BookingQuick from '@/components/BookingQuick';
import GoogleReviews from '@/components/GoogleReviews';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {whatsappUrl} from '@/lib/business';
import {defaultFaq, services} from '@/lib/services';
import {metadata as createMetadata} from '@/lib/seo';

export const metadata=createMetadata('Limousinenservice | Munich Limo Service','Limousinenservice und Chauffeurservice in München: Flughafentransfers, Businessfahrten und individuelle Routen. Fragen Sie Ihre Fahrt persönlich an.');

const homepageFaq: [string, string][] = [
  ["Wie buche ich eine Limousine?","Es ist ganz einfach. Sagen Sie uns zuerst, wohin Sie fahren möchten. Wählen Sie Ihr Auto aus. Bestätigen Sie dann Ihre Buchung. Nutzen Sie dafür Telefon, E-Mail oder WhatsApp. Ihr Fahrer kommt ein paar Minuten früher an. Er hilft Ihnen mit dem Gepäck. Dann lehnen Sie sich zurück und genießen die Fahrt."],
  ["Was passiert bei einer Flugverspätung?","Machen Sie sich keine Sorgen wegen eines späten Fluges. Wir prüfen Ihre Flugzeit für Sie. Landet Ihr Flugzeug später, ändern wir auch Ihre Abholzeit. Dafür zahlen Sie nichts extra."],
  ["Sind Kindersitze verfügbar?","Ja, wir bringen gerne einen Kindersitz mit. Sagen Sie uns das einfach bei der Buchung. Das funktioniert bei Flughafenfahrten, Stadtfahrten und auch bei langen Reisen."],
  ["Sind mehrere Zwischenstopps möglich?","Ja, das ist für uns kein Problem. Ihr Fahrer kann bei jedem Stopp draußen warten. Sie müssen keine neue Fahrt buchen. Dafür zahlen Sie keine zusätzlichen Gebühren."],
  ["Kann ich einen Chauffeur stundenweise buchen?","Ja, selbstverständlich. Bei unserem stundenweisen Chauffeurservice in München bezahlen Sie pro Stunde. Das ist perfekt für volle Tage mit vielen Stopps. Es eignet sich auch gut für Stadtbesichtigungen."],
  ["Wie funktioniert der Meet-&-Greet-Service?","Ihr Fahrer wartet direkt im Flughafen München auf Sie. Ihr Chauffeur unterstützt Sie beim Gepäcktransport. Er begleitet Sie zum Auto. Sie müssen nicht in langen Schlangen warten. Sie müssen auch kein Taxi suchen."],
  ["Wie werden die Fahrzeuge gewartet?","Unsere Fahrzeuge werden regelmäßig gewartet und vor jeder Fahrt kontrolliert. Wir prüfen jedes Auto oft. Unsere Fahrer kontrollieren das Auto auch vor jeder Fahrt. So bleibt Ihre Fahrt sicher und angenehm."],
  defaultFaq[1],
];

const benefits = [
  ["Moderne Mercedes-Flotte","Unsere gepflegten Mercedes-Fahrzeuge bieten Ihnen Komfort und ein angenehmes Reiseerlebnis."],
  ["Erfahrene Chauffeure","Unsere Chauffeure verfügen über die erforderlichen Fahrerlaubnisse. Unsere mehrsprachigen Chauffeure überzeugen durch gute Ortskenntnisse und einen freundlichen Service."],
  ["Transparente Festpreise","Sie kennen den Preis, bevor die Fahrt beginnt."],
  ["Rund um die Uhr verfügbar","Buchen Sie uns jederzeit, Tag oder Nacht, auch an Feiertagen. Nutzen Sie Telefon, E-Mail, WhatsApp oder unser Kontaktformular."],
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
      <section className="quick-book"><div><p className="eyebrow">IHR NÄCHSTES ZIEL</p><span>Wir bringen Ihren<br/>Tag in Bewegung.</span></div><a href="/kontakt/#anfrage"><Icon type="plane"/><span>Flughafentransfer<small>Von und zum Flughafen</small></span><Arrow diagonal/></a><a href="/chauffeurservice-stundenweise-munchen/"><Icon type="clock"/><span>Stundenweise<small>Nach Ihrem Zeitplan</small></span><Arrow diagonal/></a><a href="/business-chauffeur-munchen/"><Icon type="case"/><span>Businessfahrt<small>Raum für Ihren Fokus</small></span><Arrow diagonal/></a></section>
      <div className="section hero-introduction">
        <div>
          <p className="eyebrow">LIMOUSINENSERVICE IN MÜNCHEN</p>
          <div className="editorial-text">
            <p>Munich Limo Service bietet Ihnen exklusive Fahrten mit erfahrenen Chauffeuren und modernen Mercedes-Fahrzeugen. Ob geschäftlicher Termin, privater Anlass, Flughafentransfer oder eine Fahrt innerhalb der Stadt – wir sorgen für eine angenehme und stressfreie Reise.</p>
            <p>Unser professioneller Chauffeurservice in München steht Geschäftsreisenden, Familien und VIP-Gästen zur Verfügung. Seit über zehn Jahren bringen wir unsere Fahrgäste sicher und zuverlässig an ihr Ziel. Von der Münchner Innenstadt und Schwabing bis nach Bogenhausen und Ismaning können Sie auf unsere Ortskenntnis und unseren persönlichen Service vertrauen.</p>
            <p>Auch Fahrten zur Messe München, zur <a href="https://allianz-arena.com/">Allianz Arena</a> und zum Flughafen München gehören zu unserem Angebot. Unser Standort in Ismaning ermöglicht eine gute Anbindung an München und die umliegenden Regionen.</p>
          </div>
        </div>
        <ul className="hero-highlights">
          <li><span className="editorial-icon"><HomepageIcon type="car"/></span>Moderne Mercedes-Fahrzeuge</li>
          <li><span className="editorial-icon"><Icon type="case"/></span>Erfahrene Chauffeure</li>
          <li><span className="editorial-icon"><HomepageIcon type="pin"/></span>München &amp; Umgebung</li>
        </ul>
      </div>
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

      <section className="section intro" id="leistungen">
        <div className="chauffeur-intro-heading">
          <p className="eyebrow">MOBILITÄT MIT PERSÖNLICHEM ANSPRUCH</p>
          <h2>Ihr Chauffeurservice <em>in München</em></h2>
        </div>
        <div className="editorial-text chauffeur-intro-copy">
          <p>Ein hochwertiger Limousinenservice München bedeutet mehr als nur eine Fahrt von einem Ort zum anderen. Es geht um persönlichen Komfort, zuverlässige Planung und einen Chauffeur, der Ihre Bedürfnisse versteht. Unsere professionellen Fahrer empfangen Sie freundlich, helfen bei Bedarf mit dem Gepäck und sorgen dafür, dass Sie entspannt ankommen.</p>
          <p>Mit unserem Chauffeurservice München erreichen Sie wichtige Geschäftsadressen, Hotels, Veranstaltungsorte und Sehenswürdigkeiten bequem und stilvoll. Unsere Chauffeure kennen die Stadt und ihre wichtigsten Verkehrsverbindungen. Dadurch können wir Ihre Fahrten vorausschauend planen und flexibel auf die Verkehrslage reagieren.</p>
        </div>
        <div className="chauffeur-intro-visual">
          <Image src="/images/service-chauffeur.webp" alt="Illustration einer schwarzen Limousine mit Chauffeur" fill sizes="(max-width: 760px) 90vw, (max-width: 1680px) 42vw, 670px"/>
        </div>
        <div className="chauffeur-intro-action">
          <Link className="text-link" href="/ueber-uns/">Lernen Sie Munich Limo Service kennen <Arrow diagonal/></Link>
        </div>
      </section>
      <section className="service-features">{[{slug:'limousinenservice-flughafen-munchen',n:'01',tag:'ANKOMMEN & WEITERREISEN',title:'Vom Flughafen direkt\nin Ihren Tag.',text:'Vom Flughafen zum Hotel, zum Meeting oder nach Hause. Fragen Sie Ihren Transfer mit Flugnummer und Gepäckbedarf an.',icon:'plane'},{slug:'chauffeurservice-stundenweise-munchen',n:'02',tag:'ZEIT FÜR DAS WESENTLICHE',title:'Ihr Chauffeur.\nIhr Rhythmus.',text:'Für einzelne Wege oder mehrere Stationen. Eine Fahrt, die sich nach Ihren Plänen richtet.',icon:'clock'},{slug:'business-chauffeur-munchen',n:'03',tag:'GESCHÄFTLICH UNTERWEGS',title:'Fokus auf das,\nwas vor Ihnen liegt.',text:'Zwischen Büro, Hotel und Kundentermin: Stimmen Sie Ihre geschäftlichen Fahrten persönlich ab.',icon:'case'}].map(s=><Link className="service-feature" href={`/${s.slug}/`} key={s.slug}><div className="feature-top"><Icon type={s.icon}/><span>{s.n}</span></div><p className="eyebrow">{s.tag}</p><h3>{s.title}</h3><p>{s.text}</p><span className="text-link">Mehr erfahren <Arrow diagonal/></span></Link>)}</section>
      <section className="city-section section"><div className="city-visual"><Image src="/images/limousinenservice-muenchen.webp" alt="Illustrative schwarze Limousine mit Chauffeur am Münchner Marienplatz in der Abenddämmerung" fill sizes="(max-width: 760px) 100vw, 50vw"/><span>FIRST CLASS · CHAUFFEUR SERVICE</span></div><div className="city-copy"><p className="eyebrow">CITY-TO-CITY TRANSFERS</p><h2>München ist der Start.<br/><em>Ihr Ziel geht weiter.</em></h2><p className="editorial-text">Ob Marienplatz, Englischer Garten, Schloss Nymphenburg oder BMW Welt – wir bringen Sie zu Ihren gewünschten Zielen. Auch längere Fahrten nach Augsburg, Ingolstadt und Rosenheim organisieren wir gerne. Das gilt auch für unseren <a href="/limousinenservice-munchen-salzburg/">Limousinenservice von München nach Salzburg</a>.</p><div className="routes">{['Frankfurt','Stuttgart','Nürnberg','Salzburg'].map(c=><Link href="/kontakt/#anfrage" key={c}><span>München</span><Arrow/><span>{c}</span><Arrow diagonal/></Link>)}</div><small>Routenbeispiele · Verfügbarkeit und Konditionen auf Anfrage</small></div></section>
      <section className="section fleet-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DER PASSENDE RAHMEN FÜR IHRE FAHRT</p>
            <h2>Unsere <em>Mercedes-Flotte</em></h2>
          </div>
          <Link className="text-link" href="/fuhrpark/">Fleet entdecken <Arrow diagonal/></Link>
        </div>
        <p className="editorial-text fleet-intro">Die passende Fahrzeugklasse macht einen wichtigen Unterschied für Ihre Reise. Bei unserem Limousinenservice München können Sie zwischen verschiedenen Mercedes-Modellen wählen. Ob elegante Limousine für Geschäftstermine oder geräumiges Fahrzeug für Familien und Gruppen – unsere Flotte bietet Komfort und ausreichend Platz für unterschiedliche Reisebedürfnisse.</p>
        <FleetTabs/>
        <div className="fleet-care">
          <div className="fleet-care-label">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z m-3-10 2 2 4-4"/>
            </svg>
            <span>Wartung und Kontrolle</span>
          </div>
          <p className="editorial-text">Wir prüfen jedes Auto vor Ihrer Fahrt. Sie können sich zurücklehnen und entspannen. Jedes Fahrzeug in unserer Flotte durchläuft regelmäßige Wartung und Sicherheitsprüfungen. Auch die Chauffeure prüfen das Auto vor jeder Fahrt und kontrollieren, ob es sauber, betankt und einsatzbereit ist. Diese Routine sorgt dafür, dass kleine Probleme nie zu Ihrem Problem auf der Straße werden.</p>
        </div>
      </section>
      <section className="values section">
        <div>
          <p className="eyebrow">WAS UNS WICHTIG IST</p>
          <h2>Warum <em>Munich Limo Service?</em></h2>
          <p className="editorial-text values-intro">Wer einen Limousinenservice München bucht, erwartet Zuverlässigkeit, Komfort und einen professionellen Umgang. Genau darauf legen wir bei jeder Fahrt Wert. Von der Fahrzeugauswahl bis zur Ankunft am Ziel kümmern wir uns um die Details, damit Sie Ihre Reise entspannt genießen können.</p>
        </div>
        <div className="value-list">
          {benefits.map(([title, text], index) => (
            <div key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
        <p className="editorial-text values-followup">Unser Chauffeurservice ist auf Ihre persönlichen Reisepläne abgestimmt. Ihr Fahrer wird im Voraus eingeplant und berücksichtigt Ihre gewünschte Abholzeit sowie Ihre Fahrtstrecke. Dadurch unterscheidet sich unser Service von einer gewöhnlichen Taxifahrt: Sie erhalten eine individuell organisierte Beförderung mit einem festen Ansprechpartner und transparenten Preisen.</p>
      </section>
      <section className="section quality-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">UNSER QUALITÄTSVERSPRECHEN</p>
            <h2>Luxus trifft <em>Zuverlässigkeit</em></h2>
          </div>
        </div>
        <div className="quality-grid">
          <div className="quality-panel quality-quote">
            <span className="quality-quote-mark" aria-hidden="true">„</span>
            <p>Ein Fahrgast hat uns Folgendes erzählt:</p>
            <blockquote>„Mein Fahrer war schon da, als mein Flug zwei Stunden später landete. Ich habe keine extra Gebühr bezahlt.“</blockquote>
          </div>
          <div className="quality-panel quality-experience">
            <span className="editorial-icon"><HomepageIcon type="award"/></span>
            <p><strong>10+</strong> Jahre Erfahrung</p>
          </div>
          <div className="quality-panel quality-planning">
            <span className="editorial-icon"><Icon type="route"/></span>
            <div className="editorial-text">
              <p>Unsere Fahrgäste vertrauen auf unseren professionellen Chauffeurservice. Seit über 10 Jahren bieten wir private Fahrten für Geschäftsreisende, Familien und VIP-Gäste in München und Umgebung. Unser VIP-Chauffeurservice München steht für Pünktlichkeit, Komfort, gepflegte Fahrzeuge und einen zuverlässigen Service.</p>
              <p>Das ist unser Versprechen. Unser VIP-Chauffeurservice München denkt immer voraus. Wir planen Ihre Fahrt vorausschauend und reagieren flexibel auf Änderungen. Brauchen Sie mehrere Stopps an einem Tag? Probieren Sie unseren <a href="/chauffeurservice-stundenweise-munchen/">stundenweisen Chauffeurservice in München</a>. Die Abrechnung erfolgt auf Basis des vereinbarten Stundenpreises.</p>
            </div>
          </div>
          <div className="quality-panel quality-safety">
            <span className="editorial-icon"><HomepageIcon type="shield"/></span>
            <div className="editorial-text">
              <p>Unser Chauffeurservice setzt auf gepflegte Fahrzeuge, erfahrene Fahrer und transparente Preise. Unsere Fahrzeuge werden regelmäßig gewartet und sind entsprechend versichert. Die Fahrer verfügen über die erforderlichen Führerscheine und bleiben auch bei hohem Verkehrsaufkommen professionell. Vor der Buchung erhalten Sie klare Informationen zu Fahrt, Fahrzeug und Preis.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section service-editorial">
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
              <p>Bei Geschäftsreisen sind Pünktlichkeit und eine zuverlässige Planung entscheidend. Ein Termin im ICM – International Congress Center Munich – oder im Munich Business District muss pünktlich beginnen. Unser Business-Chauffeurservice bringt Sie zuverlässig und komfortabel zu Ihren Geschäftsterminen. Wir fahren zum Werksviertel München, zum MOC München und zur <a href="https://messe-muenchen.de/">Messe München</a>. Während der Fahrt können Sie arbeiten, telefonieren oder sich einfach ausruhen. Viele Firmen buchen unseren <a href="/business-chauffeur-munchen/">Business-Chauffeur München</a> für Geschäftsreisen und Messen wie die BAU München, die EXPO REAL, die ISPO München, die Intersolar Europe und die Electronica München.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-airport">
            <div className="service-editorial-top">
              <span className="editorial-icon"><Icon type="plane"/></span>
              <span className="service-index" aria-hidden="true">02</span>
            </div>
            <h3>Exklusive Flughafentransfers</h3>
            <div className="editorial-text">
              <p>Ein verspäteter Flug sollte keinen Stress verursachen. Unser <a href="/limousinenservice-flughafen-munchen/">Limousinenservice zum Flughafen München</a> prüft Ihre Flugzeit und passt die Abholzeit automatisch an. Am <a href="https://www.munich-airport.com/">Flughafen München</a> wartet Ihr Fahrer auf Sie – das ist unser Meet-&amp;-Greet-Service. Ihr Fahrer hilft mit dem Gepäck, und Sie gehen direkt zum Auto. Keine langen Schlangen, keine Taxisuche.</p>
              <p>Das funktioniert in beide Richtungen: von zu Hause oder der Arbeit zum Flughafen München oder zum Flughafen Salzburg (SZG) sowie zum Münchner Hauptbahnhof, zum Münchner Ostbahnhof und zum Bahnhof Pasing. Alles läuft von Tür zu Tür, ganz ohne Umsteigen. Selbst bei einer späten oder frühen Landung entstehen keine zusätzlichen Kosten.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-private">
            <div className="service-editorial-top">
              <span className="editorial-icon"><HomepageIcon type="car"/></span>
              <span className="service-index" aria-hidden="true">03</span>
            </div>
            <h3>Private Chauffeurfahrten</h3>
            <div className="editorial-text">
              <p>Nicht jede Fahrt ist für die Arbeit. Vielleicht haben Sie eine Hochzeit, möchten das Oktoberfest München erleben oder das Deutsche Museum besuchen. Unser Event-Chauffeur München sorgt für eine stilvolle und entspannte Anreise und holt Sie direkt an der Hoteltür ab, zum Beispiel im Hotel Bayerischer Hof, im Mandarin Oriental Munich oder im The Charles Hotel Munich.</p>
              <p>Ein privater Fahrer in München lässt Sie die Stadt in Ihrem eigenen Tempo erleben, etwa den Viktualienmarkt oder die Frauenkirche München. Auch Tagesausflüge zu Schloss Neuschwanstein oder in die Altstadt von Salzburg sind möglich. Familien reisen bei uns mit Platz für Gepäck und Kindersitze. Wenn Sie eine <a href="/limousine-mieten-munchen/">Limousine in München mieten</a> möchten, stehen Ihnen verschiedene Mercedes-Modelle zur Verfügung. Bei Fernfahrten bleibt ein Fahrer die ganze Zeit bei Ihnen.</p>
            </div>
          </article>
          <article className="service-editorial-panel service-editorial-event">
            <div className="service-editorial-top">
              <span className="editorial-icon"><HomepageIcon type="calendar"/></span>
              <span className="service-index" aria-hidden="true">04</span>
            </div>
            <h3>Event-Fahrservice</h3>
            <div className="editorial-text">
              <p>Mit unserem <a href="/event-chauffeur-munchen/">Event-Fahrservice in München</a> reisen Sie stilvoll und stressfrei zu jeder Veranstaltung. Unser exklusiver Limousinenservice München sorgt für Komfort, Pünktlichkeit und Eleganz. Ob Gala, Hochzeit oder Firmenfeier – wir bieten luxuriöse Fahrzeuge und freundliche Chauffeure. Ihr Chauffeur holt Sie ab, bringt Sie sicher zur Veranstaltung und wartet danach wieder auf Sie. Genießen Sie eine komfortable An- und Abreise ohne Parkplatzsuche.</p>
              <p>Wir kennen die großen Locations in München gut, von Hotels bis Eventhallen, und planen die Route im Voraus für eine pünktliche Ankunft. Für Hochzeiten kommen wir früh und helfen beim Ein- und Aussteigen. Unsere Mercedes-Flotte bietet das passende Fahrzeug für jeden Anlass, von der eleganten S-Klasse bis zur geräumigen V-Klasse. Buchen Sie einfach per Telefon, E-Mail oder WhatsApp, mit klarem Festpreis vor der Fahrt.</p>
            </div>
          </article>
        </div>
      </section>
      <Process intro="Die Buchung ist unkompliziert. Teilen Sie uns Ihr Fahrziel, die gewünschte Abholzeit und Ihre bevorzugte Fahrzeugklasse mit. Wir kümmern uns um die weitere Planung und bestätigen Ihre Fahrt schnell und zuverlässig."/>
      <section className="section local-section"><p className="eyebrow">FIRST CLASS CHAUFFEUR SERVICE</p><h2>Für jeden Anlass<br/><em>und Ihren nächsten Moment.</em></h2><div className="local-columns"><p>Ob Flughafen, Hotel, Konferenz oder besondere Abendveranstaltung: Entscheidend ist, dass der Ablauf exakt zu Ihrem Tag passt.</p><div className="service-directory">{services.map(s=><Link href={`/${s.slug}/`} key={s.slug}>{s.name}<Arrow diagonal/></Link>)}</div></div></section>
      <FAQ items={homepageFaq} heading={<>Häufig gestellte <em>Fragen</em></>}/>
      <section className="section booking-section" id="buchung" aria-labelledby="booking-title">
        <div className="booking-editorial">
          <h2 id="booking-title">Jetzt Limousinenservice <em>buchen</em></h2>
          <div className="editorial-text">
            <p>Planen Sie Ihre nächste Fahrt bequem im Voraus. Buchen Sie jetzt Ihren Limousinenservice München. Reisen Sie ruhig zum Flughafen, zu einem Termin oder zu einem großen Event. Rufen Sie uns an unter <a href="tel:+498937049601">+49 89 37049601</a>. Schreiben Sie uns eine E-Mail an <a href="mailto:info@munichlimoservice.com">info@munichlimoservice.com</a>. Oder senden Sie uns eine Nachricht über WhatsApp. Unser Kundenservice steht Ihnen rund um die Uhr zur Verfügung. Unser Büro befindet sich am Carl-Zeiss-Ring 15a, 85737 Ismaning.</p>
            <p>Sind Sie sich nicht sicher, welches Auto zu Ihrer Fahrt passt, oder haben Sie eine Frage zu Kindersitzen, mehreren Stopps oder Stundenpreisen? Unser Team beantwortet diese Fragen, bevor Sie buchen, damit Sie das richtige Fahrzeug mit Sicherheit wählen.</p>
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
      <CTA><p className="editorial-text">Fordern Sie jetzt Ihr kostenloses Angebot an. Spüren Sie den Unterschied eines echten Premium-Chauffeurservices.</p></CTA>
    </main>
  );
}
