export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
};

/**
 * The six individually designed Munich service pages. The header, footer and
 * cross-page links read from this list so retired Berlin routes cannot reappear.
 */
export const services: Service[] = [
  {slug: 'limousinenservice-flughafen-munchen', name: 'Flughafentransfer', eyebrow: 'Vom Flug in Ihren Tag'},
  {slug: 'business-chauffeur-munchen', name: 'Business Chauffeur', eyebrow: 'Unterwegs mit Fokus'},
  {slug: 'chauffeurservice-stundenweise-munchen', name: 'Stundenweise Chauffeur', eyebrow: 'Ein Plan. Mehrere Stationen.'},
  {slug: 'limousine-mieten-munchen', name: 'Limousine mieten', eyebrow: 'Der passende Rahmen'},
  {slug: 'limousinenservice-munchen-salzburg', name: 'München – Salzburg', eyebrow: 'Über die Stadt hinaus'},
  {slug: 'event-chauffeur-munchen', name: 'Event & Hochzeit', eyebrow: 'Der Anlass gibt den Takt vor'},
];

export const defaultFaq: [string, string][] = [
  ['Wie frage ich eine Fahrt an?', 'Tragen Sie Ihre Reisedaten in das Anfrageformular ein. Sie können die Zusammenfassung über WhatsApp an Munich Limo Service senden. Eine Buchung entsteht erst nach persönlicher Abstimmung und Bestätigung.'],
  ['Was kostet die Fahrt?', 'Ein Angebot richtet sich nach Strecke, Zeitplan, Personenzahl und Fahrzeugwunsch. Preise und enthaltene Leistungen werden individuell abgestimmt.'],
];
