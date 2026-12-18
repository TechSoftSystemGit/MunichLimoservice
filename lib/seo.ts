import type { Metadata } from 'next';
import { business, ready } from './business';

export function metadata(title: string, description: string, path = '/'): Metadata {
  const url = business.siteUrl ? `${business.siteUrl}${path}` : undefined;
  const image = business.siteUrl
    ? [{ url: `${business.siteUrl}/images/chauffeur-munich-studio.webp`, width: 1536, height: 1024, alt: 'Illustrative schwarze First-Class-Limousine in Studioansicht' }]
    : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: { index: ready, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: 'de_DE',
      type: 'website',
      images: image,
    },
    twitter: { card: 'summary_large_image', title, description, images: image?.map(item => item.url) },
  };
}
