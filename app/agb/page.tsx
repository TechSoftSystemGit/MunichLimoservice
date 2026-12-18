import type {Metadata} from 'next';
import {Breadcrumbs} from '@/components/ui';
import {business, ready} from '@/lib/business';
import documents from '@/lib/legal-documents.json';

const origin = 'https://munichlimoservice.com';
const path = '/agb/';
const title = 'Allgemeine Geschäftsbedingungen | Munich Limo Service';
const description =
  'Allgemeine Geschäftsbedingungen der HeyDriver GmbH für Personenbeförderung, Flughafentransfers und Chauffeurservice.';
const image = origin + '/images/chauffeur-munich-studio.webp';
const imageAlt = 'Illustrative schwarze First-Class-Limousine in Studioansicht';

export const metadata: Metadata = {
  title,
  description,
  alternates: business.siteUrl ? {canonical: business.siteUrl + path} : undefined,
  robots: {index: false, follow: true},
  openGraph: {
    title,
    description,
    url: business.siteUrl ? business.siteUrl + path : undefined,
    siteName: business.name,
    locale: 'de_DE',
    type: 'website',
    images: [{url: image, width: 1536, height: 1024, alt: imageAlt}],
  },
  twitter: {card: 'summary_large_image', title, description, images: [image]},
};

export default function AgbPage() {
  return (
    <main id="main">
      <section className="inner-hero">
        <Breadcrumbs name="AGB"/>
        <div className="page-hero-copy">
          <p className="eyebrow">RECHTLICHES</p>
          <h1>Allgemeine Geschäftsbedingungen</h1>
          <p>
            Bedingungen der {business.legalName} für Personenbeförderung, Flughafentransfers und
            Chauffeurservice. Stand: 28. Juli 2026.
          </p>
        </div>
      </section>
      <section className="section legal">
        <div className="legal-document" dangerouslySetInnerHTML={{__html: documents.agb.html}}/>
      </section>
    </main>
  );
}
