import type {MetadataRoute} from 'next';
import {business,ready} from '@/lib/business';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/api/','/admin/']},...(ready?{sitemap:`${business.siteUrl}/sitemap.xml`}:{})}}
