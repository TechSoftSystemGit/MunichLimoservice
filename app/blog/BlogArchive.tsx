import Image from 'next/image';
import Link from '@/components/Link';
import {Arrow} from '@/components/ui';
import {categories, formatDate, getPagePosts, PAGE_SIZE, posts, readingTime, totalPages} from '@/lib/blog';
import styles from './blog.module.css';

function pageHref(page: number) {
  return page === 1 ? '/blog/' : `/blog/seite/${page}/`;
}

function Meta({post}:{post: ReturnType<typeof getPagePosts>[number]}) {
  return (
    <div className={styles.rowMeta}>
      <span>{formatDate(post.date)}</span>
      <span>{readingTime(post.words)} Min. Lesezeit</span>
      <span>{post.category}</span>
    </div>
  );
}

export default function BlogArchive({page}:{page:number}) {
  const pagePosts = getPagePosts(page);
  const featured = page === 1 ? pagePosts[0] : null;
  const listPosts = featured ? pagePosts.slice(1) : pagePosts;
  const offset = (page - 1) * PAGE_SIZE + (featured ? 1 : 0);
  const firstOnPage = page === 1 ? 1 : (page - 1) * PAGE_SIZE + 1;

  return (
    <main id="main" className={styles.page}>
      <header className={styles.masthead}>
        <div className={styles.mastheadTop}>
          <span>Munich Limo Service · Journal</span>
          <span>Chauffeurservice, Reise und München</span>
        </div>
        <div className={styles.mastheadGrid}>
          <div>
            <p className="eyebrow">NOTIZEN AUS DER STADT</p>
            <h1>München lesen. <em>Entspannt ankommen.</em></h1>
          </div>
          <p className={styles.mastheadLead}>
            <strong>Der Blog für Ihre Fahrt.</strong>
            Hinweise zu Flughafentransfers, Businessfahrten, Anlässen und der Frage, wann sich ein
            Chauffeur wirklich lohnt – geschrieben für Reisende, die ihre Zeit lieber anders
            verbringen.
          </p>
        </div>
        <div className={styles.topicBar}>
          <span><b>{posts.length}</b> Beiträge</span>
          {categories.map(category => (
            <span key={category.slug}>{category.name}<b>{category.count}</b></span>
          ))}
        </div>
      </header>

      <div className={styles.archive}>
        {featured && (
          <article className={styles.feature}>
            <div className={styles.featureMedia}>
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                preload
                fetchPriority="high"
                sizes={`(max-width: 1000px) 100vw, (max-width: 1440px) 62vw, ${Math.min(1100, featured.imageWidth)}px`}
              />
            </div>
            <div className={styles.featureBody}>
              <p className={styles.featureKicker}>{featured.category} · Empfohlen</p>
              <h2><Link href={`/blog/${featured.slug}/`}>{featured.title}</Link></h2>
              <p>{featured.excerpt}</p>
              <div className={styles.featureMeta}>
                <span>{formatDate(featured.date)}</span>
                <span>{readingTime(featured.words)} Min. Lesezeit</span>
              </div>
              <Link className={styles.featureLink} href={`/blog/${featured.slug}/`}>
                Beitrag lesen <Arrow diagonal/>
              </Link>
            </div>
          </article>
        )}

        <div className={styles.listHeader}>
          <h2>{page === 1 ? 'Alle Beiträge' : `Seite ${page}`}</h2>
          <span>
            {firstOnPage}–{offset + listPosts.length} von {posts.length}
          </span>
        </div>

        <ol className={styles.list}>
          {listPosts.map((post, index) => (
            <li className={styles.row} key={post.slug}>
              <span className={styles.rowIndex} aria-hidden="true">
                {String(offset + index + 1).padStart(2, '0')}
              </span>
              <div className={styles.rowBody}>
                <h3><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3>
                <p>{post.excerpt}</p>
                <Meta post={post}/>
              </div>
              <Link className={styles.rowImage} href={`/blog/${post.slug}/`} tabIndex={-1} aria-hidden="true">
                <Image src={post.image} alt="" fill sizes="(max-width: 720px) 100vw, 190px"/>
              </Link>
            </li>
          ))}
        </ol>

        <nav className={styles.pagination} aria-label="Blog-Seiten">
          {page > 1
            ? <Link href={pageHref(page - 1)}>← Neuere Beiträge</Link>
            : <span/>}
          <div className={styles.paginationPages}>
            {Array.from({length: totalPages}, (_, index) => index + 1).map(number => (
              number === page
                ? <span key={number} aria-current="page">{number}</span>
                : <Link key={number} href={pageHref(number)} aria-label={`Seite ${number}`}>{number}</Link>
            ))}
          </div>
          {page < totalPages
            ? <Link href={pageHref(page + 1)}>Ältere Beiträge →</Link>
            : <span/>}
        </nav>
      </div>
    </main>
  );
}
