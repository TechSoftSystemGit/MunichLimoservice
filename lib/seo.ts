import type { Metadata } from 'next';
import { business, ready } from './business';
export function metadata(title: string, description: string, path = '/'): Metadata {
 const url = business.siteUrl ? `${business.siteUrl}${path}` : undefined;
 return {title, description, alternates: url ? {canonical:url}:undefined, robots:{index:ready,follow:true}, openGraph:{title,description,url,siteName:business.name,locale:'de_DE',type:'website',images: business.siteUrl ? [{url:`${business.siteUrl}/images/chauffeur-berlin-studio.webp`,width:1536,height:1024,alt:'Illustrative schwarze First-Class-Limousine in Studioansicht'}]:undefined},twitter:{card:'summary_large_image',title,description}};
}
