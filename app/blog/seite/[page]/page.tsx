import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import BlogArchive from '../../BlogArchive';
import {business, ready} from '@/lib/business';
import {totalPages} from '@/lib/blog';

const origin = 'https://munichlimoservice.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({length: Math.max(0, totalPages - 1)}, (_, index) => ({page: String(index + 2)}));
}

function pageNumber(raw: string) {
  const value = Number(raw);
  return Number.isInteger(value) && value >= 2 && value <= totalPages ? value : null;
}

export async function generateMetadata({params}:{params:Promise<{page:string}>}):Promise<Metadata> {
  const page = pageNumber((await params).page);
  if (!page) return {};
  const title = `Blog – Seite ${page} | Munich Limo Service`;
  const description = `Weitere Beiträge aus dem Journal von Munich Limo Service – Seite ${page}.`;
  const path = `/blog/seite/${page}/`;
  const image = origin + '/images/chauffeur-munich-studio.webp';
  const imageAlt = 'Illustrative schwarze First-Class-Limousine in Studioansicht';
  return {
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
}

export default async function BlogPage({params}:{params:Promise<{page:string}>}) {
  const page = pageNumber((await params).page);
  if (!page) notFound();
  return <BlogArchive page={page}/>;
}
