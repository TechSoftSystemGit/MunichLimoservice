import GeneralPage from '../[slug]/page';
import {metadata as createMetadata} from '@/lib/seo';
export const metadata=createMetadata('Fleet Berlin | MRD Drive','Entdecken Sie die Fleet für Chauffeurfahrten in Berlin. Vergleichen Sie illustrative Modellbeispiele und informieren Sie sich über Ihre Wunschklasse.','/fuhrpark/');
export default function FleetPage(){return <GeneralPage params={Promise.resolve({slug:'fuhrpark'})}/>}
