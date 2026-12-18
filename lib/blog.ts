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
