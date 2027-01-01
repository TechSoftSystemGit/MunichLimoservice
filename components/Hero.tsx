import WhatsAppIcon from './WhatsAppIcon';
import MunichMap from './MunichMap';
import HeroCars from './HeroCars';
import Link from './Link';
import {Arrow} from './ui-icons';
import {whatsappUrl} from '@/lib/business';
export default function Hero(){return <section className="hero" aria-labelledby="homepage-title">
  <div className="hero-content"><p className="eyebrow"><span className="status-dot"/> MUNICH LIMO SERVICE</p><h1 id="homepage-title">Limousinenservice <span>München</span></h1><p className="hero-description">Sie suchen einen zuverlässigen Limousinenservice in München, der Komfort, Pünktlichkeit und erstklassigen Service verbindet?</p><div className="actions"><Link className="button" href="/book-online/">Preis berechnen &amp; buchen <Arrow/></Link><a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <WhatsAppIcon/></a></div><p className="hero-special"><Link href="#anfrage">Sonderwunsch? Individuelles Angebot anfragen</Link></p><div className="hero-service-note"><span>PRIVAT & BUSINESS</span><span>INDIVIDUELL ABGESTIMMT</span></div></div>
  <div className="hero-stage"><MunichMap/><div className="hero-location"><span className="map-pin" aria-hidden="true"/><span>MÜNCHEN, DEUTSCHLAND</span></div><HeroCars/><div className="hero-car-caption"><span>Erste Klasse. Ein bleibender Eindruck.</span><small>Illustrative Fahrzeugdarstellung</small></div></div>
  <div className="hero-bottom"><span>VON MÜNCHEN. ZU IHREM NÄCHSTEN ZIEL.</span><Link className="text-link" href="/fuhrpark/">FLEET ENTDECKEN <Arrow/></Link></div>
  </section>}
