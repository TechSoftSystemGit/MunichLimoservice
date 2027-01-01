import WhatsAppIcon from '@/components/WhatsAppIcon';
import PageIntro from '@/components/PageIntro';
import {notFound} from 'next/navigation';
import Link from '@/components/Link';
import {metadata as createMetadata} from '@/lib/seo';
import {business,whatsappUrl} from '@/lib/business';
import {CTA,Process,Schema,Arrow} from '@/components/ui';
import BookingForm from '@/components/BookingForm';
import FleetTabs from '@/components/FleetTabs';
import documents from '@/lib/legal-documents.json';

const extra:Record<string,{name:string;title:string;description:string;seoTitle?:string}> = {
  fuhrpark:{name:'Fleet',title:'Der passende Rahmen für Ihre Reise.',description:'Fleet für Ihre Chauffeurfahrt: von Business Class bis Business Van. Entdecken Sie Planungsbeispiele und fragen Sie Ihre Wunschklasse bei Munich Limo Service an.'},
  'ueber-uns':{name:'Über uns',title:'Persönlich unterwegs. Mit Munich Limo Service.',seoTitle:'Über Munich Limo Service | Chauffeurservice in München',description:'Lernen Sie Munich Limo Service kennen: Chauffeur- und Transferanfragen mit persönlicher Abstimmung. Für Geschäftsreisen, private Wege und besondere Anlässe.'},
  kontakt:{name:'Kontakt',title:'Kontakt. Ihre Fahrt beginnt hier.',seoTitle:'Kontakt & Fahrtanfrage | Chauffeurservice München',description:'Kontaktieren Sie Munich Limo Service. Fragen Sie Ihren Chauffeurservice, Flughafentransfer oder eine individuelle Fahrt mit Ihren Reisedaten an.'},
  impressum:{name:'Impressum',title:'Impressum',description:'Anbieterinformationen und Unternehmensangaben für Munich Limo Service.'},
  datenschutz:{name:'Datenschutz',title:'Datenschutzhinweise',description:'Informationen zur Verarbeitung personenbezogener Daten bei Munich Limo Service.'},
};

export function generateStaticParams(){return Object.keys(extra).filter(slug=>slug!=='fuhrpark').map(slug=>({slug}))}
export const dynamicParams=false;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const e=extra[slug];
  if(!e)return {};
  const m=createMetadata(e.seoTitle ?? `${e.name} | Munich Limo Service`,e.description,`/${slug}/`);
  if(['impressum','datenschutz'].includes(slug))m.robots={index:false,follow:true};
  return m;
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const e=extra[slug];
  if(!e)notFound();
  return <main id="main">
    <Schema name={e.name} path={`/${slug}/`} type={slug==='ueber-uns'?'AboutPage':slug==='kontakt'?'ContactPage':'WebPage'}/>
    <PageIntro name={e.name} title={e.title} intro={e.description} route={slug}/>
    {slug==='fuhrpark'?<>
      <section className="section" aria-labelledby="fleet-overview-title"><h2 id="fleet-overview-title" className="sr-only">Unsere Flotte in München</h2><FleetTabs/></section>
      <section className="section related"><h2>Für jeden Reiseanlass <em>die passende Anfrage.</em></h2><div>{['limousinenservice-flughafen-munchen','business-chauffeur-munchen','chauffeurservice-stundenweise-munchen'].map(service=><Link href={`/${service}/`} key={service}>{service==='limousinenservice-flughafen-munchen'?'Flughafentransfer':service==='business-chauffeur-munchen'?'Business Chauffeur':'Stundenweise Chauffeur'}<Arrow diagonal/></Link>)}</div></section>
      <CTA/>
    </>:slug==='kontakt'?<section className="section contact-layout">
      <aside className="contact-sidebar">
        <p className="eyebrow">DIREKTER KONTAKT</p>
        <h2>Wir freuen uns<br/><em>auf Ihre Pläne.</em></h2>
        <p>{business.legalName}<br/>{business.street}<br/>{business.postalCode} {business.locality}</p>
        <a className="button button-call" href={`tel:${business.phoneInternational}`}>{business.phoneDisplay}<Arrow diagonal/></a>
        <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp öffnen<WhatsAppIcon/></a>
        <div className="contact-guidance"><h3>Persönlich für Sie da.</h3><p>Rufen Sie uns an oder schreiben Sie uns über WhatsApp. Für ein individuelles Angebot können Sie Ihre Reisedaten im Formular vorbereiten.</p><span>Transfers &amp; Chauffeurservice</span></div>
      </aside>
      <BookingForm/>
    </section>:slug==='ueber-uns'?<>
      <section className="section about-content">
        <p className="eyebrow">UNSER SERVICEVERSTÄNDNIS</p>
        <h2>Aufmerksamkeit beginnt<br/><em>vor der Abfahrt.</em></h2>
        <div className="about-columns"><p>Munich Limo Service ist Ihr Ansprechpartner für Chauffeur- und Transferanfragen. Wir richten die Planung an Ihrem Anlass aus: an der Geschäftsreise, dem privaten Besuch oder einem besonderen Tag.</p><p>Unser Anspruch sind Zuverlässigkeit, Pünktlichkeit und Diskretion. Dazu gehören klare Absprachen zu Abholort und Zeit, ein passender Fahrzeugwunsch und ein persönlich abgestimmtes Angebot. Welche Leistungen Ihre Fahrt umfasst, wird vor der Buchung festgehalten.</p></div>
        <Link href="/chauffeurservice-stundenweise-munchen/" className="text-link">Chauffeurservice kennenlernen <Arrow diagonal/></Link>
      </section>
      <section className="section about-content" aria-labelledby="about-provider-title">
        <p className="eyebrow">ANBIETER &amp; KONTAKT</p>
        <h2 id="about-provider-title">Wer hinter <em>Munich Limo Service steht.</em></h2>
        <div className="about-columns"><p>Anbieter ist die {business.legalName} mit Sitz in {business.locality} bei München. Der Serviceauftritt auf dieser Website läuft unter der Marke {business.name}. Die vollständigen Anbieterangaben stehen im <Link href="/impressum/">Impressum</Link>.</p><p>Sie erreichen uns telefonisch unter <a href={`tel:${business.phoneInternational}`}>{business.phoneDisplay}</a>, per E-Mail an <a href={`mailto:${business.email}`}>{business.email}</a> oder über das <Link href="/kontakt/#anfrage">Anfrageformular</Link>. Adresse, Verfügbarkeit und Preis bestätigen wir persönlich.</p></div>
      </section>
      <Process/>
      <CTA/>
    </>:<section className="section legal">
      {slug==='impressum'?<>
        <h2>Impressum</h2>
        <h3>Angaben gemäß § 5 DDG</h3>
        <p>{business.legalName}<br/>handelnd unter der Geschäftsbezeichnung Munich Limo<br/>{business.street}<br/>{business.postalCode} {business.locality}<br/>Deutschland</p>
        <h3>Vertretungsberechtigter Geschäftsführer</h3>
        <p>{business.managingDirector}</p>
        <h3>Kontakt</h3>
        <p>Telefon: <a href={`tel:${business.phoneInternational}`}>{business.phoneDisplay}</a><br/>E-Mail: <a href={`mailto:${business.email}`}>{business.email}</a></p>
        <h3>Registereintrag</h3>
        <p>Eingetragen im Handelsregister.<br/>Registergericht: {business.registerCourt}<br/>Registernummer: {business.registerNumber}</p>
        <h3>Umsatzsteuer-Identifikationsnummer</h3>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {business.vatId}</p>
        <h3>Zuständige Aufsichts- und Genehmigungsbehörde</h3>
        <p>{business.supervisoryAuthority}</p>
        <p>Die Tätigkeit als Taxi- beziehungsweise Mietwagenunternehmen unterliegt der Genehmigungspflicht nach dem Personenbeförderungsgesetz.</p>
        <h3>Verbraucherstreitbeilegung</h3>
        <p>Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        <h3>Haftung für Inhalte</h3>
        <p>Als Diensteanbieter sind wir für die eigenen Inhalte auf dieser Website nach den allgemeinen gesetzlichen Bestimmungen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen allgemein zu überwachen oder aktiv nach Umständen zu suchen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Sobald uns eine konkrete Rechtsverletzung bekannt wird, werden wir die betreffenden Inhalte unverzüglich entfernen.</p>
        <h3>Haftung für externe Links</h3>
        <p>Diese Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte haben wir keinen Einfluss. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber der verlinkten Website verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf erkennbare Rechtsverstöße überprüft. Eine dauerhafte inhaltliche Kontrolle verlinkter Seiten ist ohne konkrete Hinweise auf eine Rechtsverletzung nicht zumutbar. Wenn uns eine Rechtsverletzung bekannt wird, entfernen wir den betreffenden Link unverzüglich.</p>
        <h3>Urheberrecht</h3>
        <p>Die durch den Websitebetreiber erstellten Inhalte und Werke auf dieser Website unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung oder sonstige Verwertung außerhalb der Grenzen des Urheberrechts bedarf der vorherigen schriftlichen Zustimmung des jeweiligen Rechteinhabers. Downloads und Kopien dieser Website sind ausschließlich für den privaten, nicht kommerziellen Gebrauch gestattet, soweit nicht ausdrücklich etwas anderes angegeben ist.</p>
      </>:<>
        <h2>Datenschutzerklärung</h2>
        <div className="legal-document" dangerouslySetInnerHTML={{__html: documents.datenschutz.html}}/>
      </>}
    </section>}
  </main>;
}
