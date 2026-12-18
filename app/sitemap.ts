import {fleet} from '@/lib/fleet';
import type {MetadataRoute} from 'next';
import {business,ready} from '@/lib/business';
import {services} from '@/lib/services';
import {posts, totalPages} from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!ready) return [];

  const paths = ['/', ...services.map(service => `/${service.slug}/`), '/book-online/', '/fuhrpark/',
    ...fleet.map(item => `/fuhrpark/${item.image}/`), '/ueber-uns/', '/kontakt/', '/blog/',
    ...posts.map(post => `/blog/${post.slug}/`)];

  if (totalPages > 1) {
    for (let page = 2; page <= totalPages; page += 1) paths.push(`/blog/seite/${page}/`);
  }

  return paths.map(path => ({
    url: business.siteUrl + path,
    ...(path.startsWith('/blog/') && path !== '/blog/'
      ? {lastModified: posts.find(post => path === `/blog/${post.slug}/`)?.modified}
      : {}),
  }));
}
