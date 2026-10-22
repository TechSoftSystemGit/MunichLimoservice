import WhatsAppIcon from './WhatsAppIcon';
import BerlinMap from './BerlinMap';
import HeroCars from './HeroCars';
import Link from './Link';
import {Arrow} from './ui-icons';
import {whatsappUrl} from '@/lib/business';
export default function Hero(){return <section className="hero" aria-label="Chauffeurservice in Berlin">
  <div className="hero-content"><p className="eyebrow"><span className="status-dot"/> MUNICH LIMO SERVICE</p><h1>Ihr Chauffeur.<br/>Ihr Moment.<br/><span>Ihre Reise.</span></h1><p className="hero-description">Limousinenservice & Chauffeurservice in München und darüber hinaus.<br/>Für Ihre Termine, Ihre Reise und alles dazwischen.</p><div className="actions"><Link className="button" href="#anfrage">Fahrt anfragen <Arrow/></Link><a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <WhatsAppIcon/></a></div><div className="hero-service-note"><span>PRIVAT & BUSINESS</span><span>INDIVIDUELL ABGESTIMMT</span></div></div>
  <div className="hero-stage"><BerlinMap/><div className="hero-location"><span className="map-pin" aria-hidden="true"/><span>BERLIN, DEUTSCHLAND</span></div><HeroCars/><div className="hero-car-caption"><span>FIRST CLASS. FIRST IMPRESSION.</span><small>Illustrative Fahrzeugdarstellung</small></div></div>
  <div className="hero-bottom"><span>VON BERLIN. ZU IHREM NÄCHSTEN ZIEL.</span><Link className="text-link" href="/fuhrpark/">FLEET ENTDECKEN <Arrow/></Link></div>
  </section>}
