import type {Metadata} from 'next';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import Link from '@/components/Link';
import {Arrow} from '@/components/ui';
import {business, ready} from '@/lib/business';
import {
  absolute,
  articleHtml,
  formatDate,
  getPost,
  posts,
  postDescription,
  readingTime,
  relatedPosts,
  serviceLinksForPost,
} from '@/lib/blog';
import styles from '../blog.module.css';

const origin = 'https://munichlimoservice.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(post => ({slug: post.slug}));
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}/`;
  const title = `${post.title} | Munich Limo Service`;
  const url = business.siteUrl ? business.siteUrl + path : undefined;
  const image = business.siteUrl ? business.siteUrl + post.image : undefined;
  return {
    title,
    description: postDescription(post),
    alternates: url ? {canonical: url} : undefined,
    robots: {index: ready && business.siteUrl === origin, follow: true},
    openGraph: {
      title,
      description: postDescription(post),
      url,
      siteName: business.name,
      locale: 'de_DE',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modified,
      authors: [business.name],
      section: post.category,
      images: image ? [{url: image, alt: post.imageAlt}] : undefined,
    },
    twitter: {card: 'summary_large_image', title, description: postDescription(post), images: image ? [image] : undefined},
  };
}

function ArticleSchema({slug}:{slug:string}) {
  const post = getPost(slug);
  if (!post) return null;
  const url = absolute(`/blog/${post.slug}/`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': url + '#article',
        mainEntityOfPage: {'@type': 'WebPage', '@id': url},
        url,
        headline: post.title,
        description: postDescription(post),
        image: absolute(post.image),
        datePublished: post.date,
        dateModified: post.modified,
        author: {'@type': 'Organization', '@id': origin + '/#organization', name: business.name, url: origin},
        publisher: {'@type': 'Organization', '@id': origin + '/#organization', name: business.name, url: origin},
        articleSection: post.category,
        inLanguage: 'de-DE',
        wordCount: post.words,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Startseite', item: origin + '/'},
          {'@type': 'ListItem', position: 2, name: 'Blog', item: origin + '/blog/'},
          {'@type': 'ListItem', position: 3, name: post.title, item: url},
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}
    />
  );
}

export default async function BlogPostPage({params}:{params:Promise<{slug:string}>}) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const body = articleHtml(post);
  const links = serviceLinksForPost(post);
  const related = relatedPosts(post);
  const toc = post.toc;

  return (
    <main id="main" className={styles.page}>
      <ArticleSchema slug={post.slug}/>

      <header className={styles.articleHeader}>
        <div className={styles.articleHeaderInner}>
          <nav className={styles.breadcrumbs} aria-label="Brotkrumennavigation">
            <Link href="/">Startseite</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog/">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <p className={styles.articleKicker}>{post.category} · Journal</p>
          <h1>{post.title}</h1>
          <p className={styles.articleLead}>{post.excerpt}</p>
          <div className={styles.articleMeta}>
            <span>{business.name}</span>
            <span>{formatDate(post.date)}</span>
            <span>{readingTime(post.words)} Min. Lesezeit</span>
          </div>
        </div>
      </header>

      <figure className={styles.articleFigure}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={post.imageWidth}
          height={post.imageHeight}
          preload
          fetchPriority="high"
          sizes={`(max-width: 1240px) 94vw, ${Math.min(1160, post.imageWidth)}px`}
        />
        <figcaption>{post.imageAlt}</figcaption>
      </figure>

      <div className={styles.articleLayout}>
        {toc.length > 1 && (
          <nav className={styles.toc} aria-label="Inhaltsverzeichnis">
            <p>In diesem Beitrag</p>
            <ol>
              {toc.map(item => (
                <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>
              ))}
            </ol>
          </nav>
        )}

        <div>
          {toc.length > 1 && (
            <details className={styles.tocMobile}>
              <summary>Inhaltsverzeichnis</summary>
              <ol>
                {toc.map(item => (
                  <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>
                ))}
              </ol>
            </details>
          )}

          <article className={styles.prose} dangerouslySetInnerHTML={{__html: body}}/>

          <section className={styles.articleCta} aria-label="Fahrt anfragen">
            <div>
              <p>Ihre Fahrt in München</p>
              <h2>Passt dieser Beitrag zu Ihrem Plan?</h2>
            </div>
            <div className="ctaActions">
              <Link href="/kontakt/#anfrage">Fahrt anfragen <Arrow diagonal/></Link>
              <a href={`tel:${business.phoneInternational}`}>Anrufen</a>
            </div>
          </section>

          <section className={styles.serviceLinks} aria-label="Passende Leistungen">
            {links.map(link => (
              <Link href={link.href} key={link.href}>
                <span>Passende Leistung</span>
                <strong>{link.title}</strong>
                <small>{link.text}</small>
              </Link>
            ))}
          </section>
        </div>
      </div>

      <section className={styles.related} aria-labelledby="related-title">
        <div className={styles.relatedHeader}>
          <h2 id="related-title">Weiterlesen</h2>
          <Link href="/blog/">Alle Beiträge <Arrow diagonal/></Link>
        </div>
        <div className={styles.relatedGrid}>
          {related.map(item => (
            <article className={styles.relatedCard} key={item.slug}>
              <Link href={`/blog/${item.slug}/`}>
                <Image src={item.image} alt={item.imageAlt} width={item.imageWidth} height={item.imageHeight} sizes="(max-width: 720px) 88vw, 340px"/>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </Link>
              <p>{formatDate(item.date)} · {readingTime(item.words)} Min.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
