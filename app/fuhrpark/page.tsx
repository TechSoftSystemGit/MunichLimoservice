import GeneralPage from '../[slug]/page';
import {metadata as createMetadata} from '@/lib/seo';
export const metadata=createMetadata('Flotte München | Munich Limo Service','Entdecken Sie die Flotte für Chauffeurfahrten in München. Vergleichen Sie illustrative Modellbeispiele und informieren Sie sich über Ihre Wunschklasse.','/fuhrpark/');
export default function FleetPage(){return <GeneralPage params={Promise.resolve({slug:'fuhrpark'})}/>}
