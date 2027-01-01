import type {Metadata} from 'next';
import BlogArchive from './BlogArchive';
import {business, ready} from '@/lib/business';
import {absolute, posts} from '@/lib/blog';

const origin = 'https://munichlimoservice.com';
const url = origin + '/blog/';
const title = 'Chauffeur-Blog München | Tipps zu Transfer, Business & Anlass';
const description =
  'Chauffeur-Blog für München: Hinweise zu Flughafentransfers, Businessfahrten, besonderen Anlässen und zur Planung Ihrer Fahrt mit Munich Limo Service.';
const image = origin + '/images/chauffeur-munich-studio.webp';
const imageAlt = 'Illustrative schwarze First-Class-Limousine in Studioansicht';

export const metadata: Metadata = {
  title,
  description,
  alternates: business.siteUrl ? {canonical: business.siteUrl + '/blog/'} : undefined,
  robots: {index: ready && business.siteUrl === origin, follow: true},
  openGraph: {
    title,
    description,
    url: business.siteUrl ? business.siteUrl + '/blog/' : undefined,
    siteName: business.name,
    locale: 'de_DE',
    type: 'website',
    images: [{url: image, width: 1536, height: 1024, alt: imageAlt}],
  },
  twitter: {card: 'summary_large_image', title, description, images: [image]},
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': url + '#blog',
  url,
  name: title,
  description,
  inLanguage: 'de-DE',
  publisher: {'@type': 'Organization', '@id': origin + '/#organization', name: business.name, url: origin},
  blogPost: posts.map(post => absolute(`/blog/${post.slug}/`)),
};

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}
      />
      <BlogArchive page={1}/>
    </>
  );
}
