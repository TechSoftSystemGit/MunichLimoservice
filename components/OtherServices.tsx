import {services} from '@/lib/services';
import {serviceMedia} from '@/lib/service-media';
import CardCarousel from './CardCarousel';
export default function OtherServices({exclude}:{exclude:string}){return <section className="section other-services"><div className="section-heading"><div><p className="eyebrow">PASSEND ZU IHRER REISE</p><h2>Weitere Services</h2></div><p>Weitere Wege. Persönlich für Sie abgestimmt.</p></div><CardCarousel label="Weitere Services" items={services.filter(s=>s.slug!==exclude).map(s=>({name:s.name,href:`/${s.slug}/`,...serviceMedia[s.slug],description:s.eyebrow}))}/></section>}
