import {fleet} from '@/lib/fleet';
import type {MetadataRoute} from 'next';
import {business,ready} from '@/lib/business';
import {services} from '@/lib/services';
export default function sitemap():MetadataRoute.Sitemap {return ready?['/',...services.map(s=>`/${s.slug}/`),'/fuhrpark/',...fleet.map(f=>`/fuhrpark/${f.image}/`),'/ueber-uns/','/kontakt/'].map(path=>({url:business.siteUrl+path})):[]}
