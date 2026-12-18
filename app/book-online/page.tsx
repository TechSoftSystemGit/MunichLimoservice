import type {Metadata} from 'next';
import Link from '@/components/Link';
import BookingEmbed from '@/components/BookingEmbed';
import {Arrow, Breadcrumbs} from '@/components/ui';
import {business, ready} from '@/lib/business';

const origin = 'https://munichlimoservice.com';
const path = '/book-online/';
const title = 'Online buchen | Munich Limo Service';
const description =
  'Buchen Sie Ihre Fahrt mit Munich Limo Service online über das Buchungssystem von ETO oder fragen Sie telefonisch und per Formular an.';
const image = origin + '/images/chauffeur-munich-studio.webp';
const imageAlt = 'Illustrative schwarze First-Class-Limousine in Studioansicht';

export const metadata: Metadata = {
  title,
  description,
  alternates: business.siteUrl ? {canonical: business.siteUrl + path} : undefined,
  robots: {index: ready && business.siteUrl === origin, follow: true},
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

const steps = [
  ['01', 'Fahrt beschreiben', 'Strecke, Datum, Uhrzeit und Fahrzeugklasse auswählen.'],
  ['02', 'Verfügbarkeit prüfen', 'Das Buchungssystem zeigt die möglichen Fahrzeuge und Konditionen.'],
  ['03', 'Bestätigung erhalten', 'Erst mit der Buchungsbestätigung ist Ihre Fahrt verbindlich vereinbart.'],
];

export default function BookOnlinePage() {
  return (
    <main id="main" className="booking-page">
      <section className="booking-page-intro">
        <Breadcrumbs name="Online buchen"/>
        <div className="booking-page-copy">
          <p className="eyebrow">DIREKT ZUR BUCHUNG</p>
          <h1>Ihre Fahrt.<br/><em>In wenigen Schritten.</em></h1>
          <p>
            Für die Online-Buchung nutzen wir das Buchungssystem unseres Partners ETO. Sie können
            Ihre Fahrt dort selbst zusammenstellen oder uns telefonisch beziehungsweise über das
            Anfrageformular kontaktieren.
          </p>
          <div className="actions">
            <a className="button" href={`tel:${business.phoneInternational}`}>
              {business.phoneDisplay} <Arrow diagonal/>
            </a>
            <Link className="text-link" href="/kontakt/#anfrage">Zum Anfrageformular</Link>
          </div>
        </div>
        <ol className="booking-page-steps">
          {steps.map(([number, heading, text]) => (
            <li key={number}>
              <span aria-hidden="true">{number}</span>
              <div><h2>{heading}</h2><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section booking-page-provider" aria-labelledby="provider-title">
        <div className="booking-page-provider-head">
          <p className="eyebrow">EXTERNER BUCHUNGSPARTNER</p>
          <h2 id="provider-title">Das Buchungssystem</h2>
          <p>
            Das Buchungssystem wird direkt auf dieser Seite geladen. Dabei werden technische Zugriffsdaten
            und Ihre Buchungsangaben an ETO übermittelt. Es gelten die Bedingungen des Anbieters.
          </p>
        </div>
        <BookingEmbed/>
      </section>
    </main>
  );
}
