import data from './blog-posts.json';
import {business} from './business';

export type TocItem = {id: string; text: string};
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  modified: string;
  author: string;
  category: string;
  excerpt: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  html: string;
  toc: TocItem[];
  words: number;
};

export const posts = [...(data as BlogPost[])].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
export const PAGE_SIZE = 9;
export const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));

export const categories = [...new Set(posts.map(post => post.category))]
  .map(name => ({name, count: posts.filter(post => post.category === name).length, slug: categorySlug(name)}))
  .sort((a, b) => a.name.localeCompare(b.name, 'de'));

export function categorySlug(name: string) {
  return name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getPost(slug: string) {
  return posts.find(post => post.slug === slug);
}

/** Remove a leading hero image when it repeats the featured image. */
export function articleHtml(post: BlogPost) {
  const match = post.html.match(/^\s*<img[^>]*src="([^"]+)"[^>]*>/);
  if (match && match[1] === post.image) return post.html.slice(match[0].length).trimStart();
  return post.html;
}

export function getPagePosts(page: number) {
  return posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('de-DE', {day: '2-digit', month: 'long', year: 'numeric'}).format(new Date(iso));
}

export function readingTime(words: number) {
  return Math.max(1, Math.round(words / 200));
}

export function relatedPosts(post: BlogPost, limit = 3) {
  return posts
    .filter(candidate => candidate.slug !== post.slug)
    .sort((a, b) => {
      const score = (candidate: BlogPost) => (candidate.category === post.category ? 2 : 0);
      return score(b) - score(a) || Date.parse(b.date) - Date.parse(a.date);
    })
    .slice(0, limit);
}

const postMetaDescriptions: Record<string, string> = {
  'chauffeur-kosten-pro-stunde': 'Was kostet ein Chauffeur pro Stunde in München? Der Stundenpreis hängt von Fahrzeug, Dauer, Tageszeit und Extras ab. So vergleichen Sie Angebote.',
  'chauffeur-stundenbuchung': 'Chauffeur Stundenbuchung oder Einzelfahrt? Der Vergleich zeigt, wann sich die Buchung nach Stunden lohnt – mit Kosten, Wartezeit und Flexibilität im Blick.',
  'fahrservice-fur-mehrere-termine': 'Mehrere Termine an einem Tag in München: So ordnen Sie Besuche, planen Pufferzeiten und stimmen den Ablauf mit dem Chauffeur vorher ab.',
  'so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen': 'Flughafentransfer München planen: 12 Tipps zu Anbieterwahl, Flugverfolgung, Treffpunkt, Gepäck und Absprachen mit dem Fahrer.',
  'privater-chauffeurservice-fur-geschaftsreisen-in-munchen': 'Chauffeurservice für Geschäftsreisen in München: Warum Firmen auf Pünktlichkeit, Privatsphäre und planbare Abläufe setzen – und worauf es ankommt.',
  'was-kostet-ein-limousinenservice-in-munchen': 'Was kostet ein Limousinenservice in München? Fahrzeug, Strecke, Dauer und Extras bestimmen den Preis. So vergleichen Sie Angebote und fragen richtig an.',
  'chauffeurservice-fur-fuhrungskrafte': 'Warum Führungskräfte einen Chauffeurservice nutzen: gewonnene Arbeitszeit, Ruhe während der Fahrt und ein klarer Ablauf. So sparen Sie Zeit im Terminalltag.',
  'transport-fur-geschaftsgaste': 'So organisieren Sie den Transport für internationale Geschäftsgäste: alle Angaben vorab senden, Empfang am Flughafen abstimmen und Anschlussfahrten planen.',
  'geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise': 'Geschäftsreise nach München: mit klarer Planung, Pufferzeiten und abgestimmtem Transfer vom Bahnhof oder Flughafen entspannt und pünktlich ankommen.',
  'wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt': 'Vom Flughafen München in die Innenstadt: S-Bahn, Taxi oder privater Chauffeur im Vergleich – mit Hinweisen zu Zeit, Gepäck und Komfort.',
  'wie-funktioniert-die-buchung-eines-limousinenservices': 'So funktioniert die Buchung eines Limousinenservices: Fahrt planen, Fahrzeug wählen, Angaben abstimmen und die Bestätigung abwarten.',
};

export function postDescription(post: BlogPost) {
  if (postMetaDescriptions[post.slug]) return postMetaDescriptions[post.slug];
  const escaped = post.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stripped = post.excerpt.replace(new RegExp(`^${escaped}\\s*[:–-]?\\s*`, 'i'), '').trim();
  return stripped || post.excerpt;
}

export const serviceLinkCatalog = {
  airport: {href: '/limousinenservice-flughafen-munchen/', title: 'Flughafentransfer München', text: 'Ankunft und Abflug mit Flugnummer und Gepäck abstimmen.'},
  business: {href: '/business-chauffeur-munchen/', title: 'Business Chauffeur München', text: 'Geschäftstermine, Gäste und Messetage mit persönlich abgestimmtem Ablauf.'},
  hourly: {href: '/chauffeurservice-stundenweise-munchen/', title: 'Chauffeurservice stundenweise', text: 'Flexible Zeitfenster für Termine, Stopps und Wartezeiten.'},
  limousine: {href: '/limousine-mieten-munchen/', title: 'Limousine mieten München', text: 'Fahrzeugklasse und Leistungsumfang für Ihre Anfrage vergleichen.'},
  event: {href: '/event-chauffeur-munchen/', title: 'Event Chauffeur München', text: 'Hochzeit, Gala und besondere Abende mit passender Fahrzeugklasse.'},
  salzburg: {href: '/limousinenservice-munchen-salzburg/', title: 'München – Salzburg', text: 'Der private Transfer zwischen München und Salzburg.'},
} as const;

const postServiceLinks: Record<string, (keyof typeof serviceLinkCatalog)[]> = {
  'chauffeurservice-wartezeit': ['airport', 'hourly'],
  'fahrservice-fur-mehrere-termine': ['hourly', 'business'],
  'chauffeur-stundenbuchung': ['hourly', 'limousine'],
  'chauffeur-kosten-pro-stunde': ['hourly', 'limousine'],
  'firmenfahrservice-oder-mietwagen': ['business', 'limousine'],
  'chauffeurservice-fur-fuhrungskrafte': ['business', 'limousine'],
  'messe-munchen-anreise': ['business', 'airport'],
  'transport-fur-geschaftsgaste': ['airport', 'business'],
  'geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise': ['business', 'airport'],
  'wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt': ['airport', 'limousine'],
  'wie-funktioniert-die-buchung-eines-limousinenservices': ['limousine', 'hourly'],
  'fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen': ['event', 'limousine'],
  'woran-erkennt-man-einen-professionellen-limousinenservice': ['limousine', 'business'],
  'taxi-oder-limousinenservice-was-sind-die-unterschiede': ['limousine', 'business'],
  'was-kostet-ein-limousinenservice-in-munchen': ['limousine', 'hourly'],
  'oktoberfest-munchen-termine-tipps-infos': ['event', 'limousine'],
  'wie-man-munchen-wie-ein-promi-bereist': ['limousine', 'event'],
  'wie-man-eine-hochzeit-in-munchen-plant': ['event', 'limousine'],
  'die-besten-strandresorts-in-munchen-fur-ihren-kurzurlaub': ['limousine', 'hourly'],
  'privater-chauffeurservice-fur-geschaftsreisen-in-munchen': ['business', 'limousine'],
  'so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen': ['airport', 'business'],
};

export function serviceLinksForPost(post: BlogPost) {
  const keys = postServiceLinks[post.slug];
  return keys ? keys.map(key => serviceLinkCatalog[key]) : (serviceLinks[post.category] ?? serviceLinks.Ratgeber);
}

export const serviceLinks: Record<string, {href: string; title: string; text: string}[]> = {
  Business: [
    {href: '/business-chauffeur-munchen/', title: 'Business Chauffeur München', text: 'Geschäftstermine, Gäste und Messetage mit persönlich abgestimmtem Ablauf.'},
    {href: '/chauffeurservice-stundenweise-munchen/', title: 'Chauffeur stundenweise', text: 'Mehrere Stationen an einem Tag mit einem festen Ansprechpartner.'},
  ],
  'Preise & Kosten': [
    {href: '/limousine-mieten-munchen/', title: 'Limousine mieten München', text: 'Fahrzeugklasse und Leistungsumfang für Ihre Anfrage vergleichen.'},
    {href: '/limousinenservice-flughafen-munchen/', title: 'Flughafentransfer München', text: 'Ankunft und Abflug mit Flugnummer und Gepäck abstimmen.'},
  ],
  'Planung & Buchung': [
    {href: '/chauffeurservice-stundenweise-munchen/', title: 'Chauffeurservice stundenweise', text: 'Flexible Zeitfenster für Termine, Stopps und Wartezeiten.'},
    {href: '/limousinenservice-flughafen-munchen/', title: 'Limousinenservice Flughafen', text: 'Transfer vom und zum Flughafen München anfragen.'},
  ],
  Anlässe: [
    {href: '/event-chauffeur-munchen/', title: 'Event Chauffeur München', text: 'Hochzeit, Gala und besondere Abende mit passender Fahrzeugklasse.'},
    {href: '/limousine-mieten-munchen/', title: 'Limousine mieten München', text: 'Ein Wunschfahrzeug für Ihren Anlass anfragen.'},
  ],
  'München & Anreise': [
    {href: '/limousinenservice-flughafen-munchen/', title: 'Flughafentransfer München', text: 'Vom Flughafen ins Hotel, zur Messe oder nach Hause.'},
    {href: '/limousinenservice-munchen-salzburg/', title: 'München – Salzburg', text: 'Der private Transfer zwischen München und Salzburg.'},
  ],
  Ratgeber: [
    {href: '/limousine-mieten-munchen/', title: 'Limousine mieten München', text: 'Private Fahrten und besondere Anlässe individuell planen.'},
    {href: '/business-chauffeur-munchen/', title: 'Business Chauffeur München', text: 'Zuverlässige Mobilität für Geschäftsreisen und Gäste.'},
  ],
};

export function absolute(path: string) {
  return business.siteUrl ? `${business.siteUrl}${path}` : path;
}
