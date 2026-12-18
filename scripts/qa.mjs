import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';

/**
 * Munich Limo Service QA script.
 *
 * - Canonical Munich routes only (retired routes are redirects, never pages).
 * - Redirects are verified separately with raw HTTP requests (no auto-follow).
 * - Canonical duplicates are checked only on non-redirecting routes.
 * - Works in both preview mode (SITE_READY=false: noindex, empty sitemap) and
 *   production-index mode (SITE_READY=true + NEXT_PUBLIC_SITE_URL: 42 URLs).
 * - Never submits a real enquiry: POST /api/booking/ is intercepted.
 */
const base = (process.env.QA_URL || 'http://127.0.0.1:3001').replace(/\/$/, '');
const baseOrigin = new URL(base).origin;
const resultsDir = 'docs/qa';
const results = {
  base,
  generatedAt: new Date().toISOString(),
  mode: null,
  counts: {},
  redirects: { checked: 0, passed: 0, productionDestination: null },
  pages: [],
  sitemap: null,
  robots: null,
  internalLinks: { paths: 0, fragments: 0 },
  missingPages: [],
  overflow: [],
  functional: {},
  errors: [],
};
const assert = (condition, message) => {
  if (!condition) throw Error(message);
};

const read = path => fs.readFile(path, 'utf8');
const [servicesSource, fleetSource, redirectSource, postsJson] = await Promise.all([
  read('lib/services.ts'),
  read('lib/fleet.ts'),
  read('lib/redirects.ts'),
  read('lib/blog-posts.json'),
]);
const posts = JSON.parse(postsJson);
const services = [...servicesSource.matchAll(/slug: '([^']+)'/g)].map(match => match[1]);
const vehicles = [...fleetSource.matchAll(/image:\s*'([^']+)'/g)].map(match => match[1]);
const redirects = [...redirectSource.matchAll(/source:\s*"([^"]+)",\s*destination:\s*"([^"]+)",\s*statusCode:\s*(\d+)/g)].map(
  match => ({ source: match[1], destination: match[2], statusCode: Number(match[3]) }),
);
assert(services.length === 6, `Expected 6 services, found ${services.length}`);
assert(vehicles.length === 5, `Expected 5 fleet vehicles, found ${vehicles.length}`);
assert(posts.length === 23, `Expected 23 blog posts, found ${posts.length}`);
assert(redirects.length === 174, `Expected 174 redirects, found ${redirects.length}`);

const legalRoutes = ['/impressum/', '/datenschutz/', '/agb/'];
const blogPages = Math.max(1, Math.ceil(posts.length / 9));
const canonicalRoutes = [
  '/',
  ...services.map(slug => `/${slug}/`),
  '/book-online/',
  '/fuhrpark/',
  ...vehicles.map(slug => `/fuhrpark/${slug}/`),
  '/ueber-uns/',
  '/kontakt/',
  ...legalRoutes,
  '/blog/',
  ...Array.from({ length: Math.max(0, blogPages - 1) }, (_, index) => `/blog/seite/${index + 2}/`),
  ...posts.map(post => `/blog/${post.slug}/`),
];
const indexableRoutes = canonicalRoutes.filter(route => !legalRoutes.includes(route));
const routeTypes = new Map([
  ...services.map(slug => [`/${slug}/`, 'service']),
  ...vehicles.map(slug => [`/fuhrpark/${slug}/`, 'fleet-detail']),
  ...legalRoutes.map(route => [route, 'legal']),
  ...posts.map(post => [`/blog/${post.slug}/`, 'blog-post']),
]);
assert(new Set(canonicalRoutes).size === canonicalRoutes.length, 'Duplicate canonical route in inventory');
assert(canonicalRoutes.length === 45, `Expected 45 canonical routes, found ${canonicalRoutes.length}`);
assert(indexableRoutes.length === 42, `Expected 42 indexable routes, found ${indexableRoutes.length}`);
const redirectSources = new Set(redirects.map(item => item.source));
assert(redirectSources.size === redirects.length, 'Duplicate redirect source');
assert(!canonicalRoutes.some(route => redirectSources.has(route)), 'A canonical route is also a redirect source');

await fs.mkdir(resultsDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failure = null;
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const raw = (path, options = {}) => context.request.get(base + path, { maxRedirects: 0, ...options });
  const pathOf = (location, fallbackPath) => {
    if (!location) return null;
    if (location.startsWith('http://') || location.startsWith('https://')) {
      const url = new URL(location);
      return url.pathname + url.search + url.hash;
    }
    return new URL(location, base + fallbackPath).pathname + new URL(location, base + fallbackPath).search + new URL(location, base + fallbackPath).hash;
  };

  // 1. Genuine HTTP status codes for every canonical route (no redirect follow).
  console.log('Checking canonical HTTP status codes...');
  for (const route of canonicalRoutes) {
    const response = await raw(route);
    assert(response.status() === 200, `${route}: expected direct HTTP 200, got ${response.status()}`);
    const contentType = response.headers()['content-type'] || '';
    assert(contentType.includes('text/html'), `${route}: unexpected content-type ${contentType}`);
    assert(!response.headers()['location'], `${route}: canonical route redirects to ${response.headers()['location']}`);
  }

  // 2. Legacy redirects verified separately with raw 301 responses and final 200.
  console.log(`Checking ${redirects.length} redirects separately (301 + final 200)...`);
  for (const redirect of redirects) {
    assert(redirect.statusCode === 301, `${redirect.source}: inventory statusCode ${redirect.statusCode}`);
    const response = await raw(redirect.source);
    assert(response.status() === 301, `${redirect.source}: expected HTTP 301, got ${response.status()}`);
    const location = response.headers()['location'];
    const actual = pathOf(location, redirect.source);
    const expected = new URL(redirect.destination, base + redirect.source);
    assert(
      actual && new URL(actual, base).pathname === expected.pathname,
      `${redirect.source}: expected Location ${redirect.destination}, got ${location}`,
    );
    const destinationPath = expected.pathname + expected.search;
    assert(!redirectSources.has(destinationPath), `${redirect.source}: redirect chain to ${destinationPath}`);
    const final = await raw(destinationPath);
    assert(final.status() === 200, `${redirect.source}: destination ${destinationPath} returned HTTP ${final.status()}`);
    results.redirects.passed += 1;
  }
  results.redirects.checked = redirects.length;
  const privateRedirect = await raw('/privater-fahrer-munchen/');
  assert(privateRedirect.status() === 301, `Private driver redirect: expected 301, got ${privateRedirect.status()}`);
  assert(
    new URL(pathOf(privateRedirect.headers()['location'], '/privater-fahrer-munchen/'), base).pathname === '/limousine-mieten-munchen/',
    'Private driver redirect must point to /limousine-mieten-munchen/',
  );
  results.redirects.productionDestination = privateRedirect.headers()['location'] || null;

  // 3. Robots and sitemap consistency (gated preview vs production-index mode).
  console.log('Checking robots.txt and sitemap.xml consistency...');
  const robotsResponse = await raw('/robots.txt');
  assert(robotsResponse.status() === 200, `robots.txt: HTTP ${robotsResponse.status()}`);
  const robotsText = await robotsResponse.text();
  assert(/Allow:\s*\//i.test(robotsText), 'robots.txt: missing Allow: /');
  assert(/Disallow:\s*\/api\//i.test(robotsText), 'robots.txt: missing Disallow: /api/');
  assert(/Disallow:\s*\/admin\//i.test(robotsText), 'robots.txt: missing Disallow: /admin/');
  const robotsSitemap = robotsText.match(/Sitemap:\s*(\S+)/i)?.[1] || null;

  const sitemapResponse = await raw('/sitemap.xml');
  assert(sitemapResponse.status() === 200, `sitemap.xml: HTTP ${sitemapResponse.status()}`);
  const sitemapXml = await sitemapResponse.text();
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());
  const lastmods = [...sitemapXml.matchAll(/<url>[\s\S]*?<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)].map(match => match[1]);
  const gated = locs.length === 0;
  results.mode = gated ? 'preview-noindex-gated' : 'production-index';
  results.sitemap = { urlCount: locs.length, lastmodCount: lastmods.length, gated };
  results.robots = { sitemapReference: robotsSitemap, gated };
  assert(new Set(locs).size === locs.length, 'sitemap.xml: duplicate URLs');
  if (gated) {
    assert(!robotsSitemap, 'Gated preview must not advertise a sitemap in robots.txt');
    assert(!/<url>\s*<loc>/i.test(sitemapXml), 'Gated preview sitemap must be empty');
  } else {
    assert(robotsSitemap, 'Production robots.txt must reference the sitemap');
    const siteOrigin = new URL(locs[0]).origin;
    assert(robotsSitemap === `${siteOrigin}/sitemap.xml`, `robots.txt sitemap must be ${siteOrigin}/sitemap.xml, got ${robotsSitemap}`);
    const sitemapPaths = locs.map(loc => new URL(loc).pathname);
    assert(sitemapPaths.length === indexableRoutes.length, `Sitemap has ${sitemapPaths.length} URLs, expected ${indexableRoutes.length}`);
    const expectedSet = new Set(indexableRoutes);
    assert(sitemapPaths.every(path => expectedSet.has(path)), `Sitemap contains non-indexable path: ${sitemapPaths.find(path => !expectedSet.has(path))}`);
    assert(indexableRoutes.every(route => sitemapPaths.includes(route)), 'Sitemap is missing an indexable canonical route');
    assert(sitemapPaths.includes('/book-online/'), 'Sitemap must include /book-online/');
    assert(!legalRoutes.some(route => sitemapPaths.includes(route)), 'Sitemap must exclude legal pages');
    assert(!sitemapPaths.includes('/privater-fahrer-munchen/'), 'Sitemap must exclude the redirected private driver route');
    assert(lastmods.length === posts.length, `Sitemap lastmod count ${lastmods.length}, expected ${posts.length}`);
    results.sitemap.siteOrigin = siteOrigin;
  }

  // 4. Canonical pages: status, metadata, headings, structured data, axe (no redirects followed).
  console.log(`Checking ${canonicalRoutes.length} canonical pages (metadata, H1, JSON-LD, axe)...`);
  const titles = new Map();
  const descriptions = new Map();
  const linksByPath = new Map();
  const pageErrors = [];
  const blogBySlug = new Map(posts.map(post => [`/blog/${post.slug}/`, post]));
  const page = await context.newPage();
  page.on('pageerror', error => pageErrors.push(error.message));
  for (const route of canonicalRoutes) {
    pageErrors.length = 0;
    const response = await page.goto(base + route, { waitUntil: 'load' });
    assert(response && response.status() === 200, `${route}: page.goto HTTP ${response?.status()}`);
    assert(new URL(page.url()).pathname === route, `${route}: navigated to ${new URL(page.url()).pathname}`);
    const headingCount = await page.locator('h1').count();
    assert(headingCount === 1, `${route}: expected 1 H1, found ${headingCount}`);
    const title = (await page.title()).trim();
    assert(title.length > 0, `${route}: empty title`);
    assert(!titles.has(title), `Duplicate title "${title}" on ${route} and ${titles.get(title)}`);
    titles.set(title, route);
    const description = ((await page.locator('meta[name="description"]').getAttribute('content')) || '').trim();
    assert(description.length > 0, `${route}: empty meta description`);
    assert(!descriptions.has(description), `Duplicate description on ${route} and ${descriptions.get(description)}`);
    descriptions.set(description, route);
    const lang = await page.locator('html').getAttribute('lang');
    assert(lang && lang.toLowerCase().startsWith('de'), `${route}: html lang is "${lang}"`);
    const robots = ((await page.locator('meta[name="robots"]').getAttribute('content')) || '').toLowerCase();
    if (gated) {
      assert(robots.includes('noindex'), `${route}: preview mode must be noindex, got "${robots}"`);
    } else if (legalRoutes.includes(route)) {
      assert(robots.includes('noindex') && robots.includes('follow'), `${route}: legal page must be noindex, follow, got "${robots}"`);
    } else {
      assert(robots.includes('index') && !robots.includes('noindex') && robots.includes('follow'), `${route}: indexable page must be index, follow, got "${robots}"`);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      assert(canonical === results.sitemap.siteOrigin + route, `${route}: canonical ${canonical} expected ${results.sitemap.siteOrigin + route}`);
    }

    const jsonLdTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const jsonLdTypes = [];
    for (const text of jsonLdTexts) {
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch {
        throw Error(`${route}: invalid JSON-LD`);
      }
      assert(!text.includes('AggregateRating'), `${route}: unexpected AggregateRating schema`);
      const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      for (const node of nodes) {
        for (const type of Array.isArray(node['@type']) ? node['@type'] : [node['@type']]) if (type) jsonLdTypes.push(type);
      }
    }
    const type = routeTypes.get(route) || (route === '/' ? 'home' : route === '/book-online/' ? 'booking' : 'page');
    if (type === 'home') {
      for (const required of ['Organization', 'LocalBusiness', 'WebSite', 'WebPage', 'FAQPage']) {
        assert(jsonLdTypes.includes(required), `${route}: missing ${required} JSON-LD`);
      }
      const faqCount = await page.locator('#faq details').count();
      const schemaFaq = jsonLdTexts
        .map(text => JSON.parse(text))
        .flatMap(data => (Array.isArray(data['@graph']) ? data['@graph'] : [data]))
        .find(node => node['@type'] === 'FAQPage');
      assert(schemaFaq?.mainEntity?.length === faqCount, `${route}: FAQ schema count does not match visible FAQ count`);
    }
    if (type === 'service') assert(jsonLdTypes.includes('Service'), `${route}: missing Service JSON-LD`);
    if (type === 'blog-post') {
      const post = blogBySlug.get(route);
      assert(jsonLdTypes.includes('BlogPosting'), `${route}: missing BlogPosting JSON-LD`);
      const h1Text = ((await page.locator('h1').first().innerText()) || '').replace(/\s+/g, ' ').trim();
      assert(h1Text === post.title, `${route}: H1 "${h1Text}" does not match migrated title "${post.title}"`);
      assert(title.includes(post.title), `${route}: title does not include blog title`);
      const schemaPost = jsonLdTexts
        .map(text => JSON.parse(text))
        .flatMap(data => (Array.isArray(data['@graph']) ? data['@graph'] : [data]))
        .find(node => node['@type'] === 'BlogPosting');
      assert(schemaPost?.headline === post.title, `${route}: BlogPosting headline mismatch`);
      assert(schemaPost?.datePublished === post.date, `${route}: BlogPosting datePublished mismatch`);
    }

    const hrefs = await page.locator('a[href]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')));
    for (const href of hrefs) {
      if (!href) continue;
      let url;
      try {
        url = new URL(href, base + route);
      } catch {
        continue;
      }
      if (!['http:', 'https:'].includes(url.protocol)) continue;
      if (url.origin !== baseOrigin && url.hostname !== 'munichlimoservice.com') continue;
      let path = url.pathname;
      assert(path.startsWith('/'), `${route}: unexpected internal link ${href}`);
      if (!linksByPath.has(path)) linksByPath.set(path, new Set());
      if (url.hash) linksByPath.get(path).add(decodeURIComponent(url.hash.slice(1)));
    }

    // Host-page accessibility only. The cross-origin ETO booking iframe is supplied by a
    // third party, cannot be changed here, and is tracked separately in
    // docs/migration/reports/prelaunch-audit/eto-iframe-axe.json.
    const axe = await new AxeBuilder({ page })
      .exclude('#eto-booking-frame')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    assert(
      axe.violations.length === 0,
      `${route}: ${axe.violations.length} host-page axe violations: ${axe.violations.map(item => `${item.id}(${item.impact})`).join(', ')}`,
    );
    assert(pageErrors.length === 0, `${route}: browser errors: ${pageErrors.join(' | ')}`);
    results.pages.push({ route, type, title, h1Count: headingCount, jsonLdTypes, axeViolations: 0 });
    console.log(`Checked ${route}`);
  }
  await page.close();

  // 5. Internal links and fragments (including legacy redirect links and assets).
  console.log(`Checking ${linksByPath.size} internal link targets and fragments...`);
  let fragmentCount = 0;
  for (const [path, hashes] of linksByPath) {
    const response = await raw(path);
    assert(response.status() === 200, `Broken internal link ${path}: HTTP ${response.status()}`);
    if (hashes.size > 0) {
      const fragmentPage = await context.newPage();
      try {
        await fragmentPage.goto(base + path, { waitUntil: 'load' });
        for (const hash of hashes) {
          const exists = await fragmentPage.evaluate(id => {
            return Boolean(document.getElementById(id) || document.getElementsByName(id).length || document.querySelector(`a[name="${CSS.escape(id)}"]`));
          }, hash);
          assert(exists, `Missing fragment #${hash} on ${path}`);
          fragmentCount += 1;
        }
      } finally {
        await fragmentPage.close();
      }
    }
  }
  for (const asset of [
    '/robots.txt',
    '/sitemap.xml',
    '/favicon.svg',
    '/images/limousinenservice-muenchen.webp',
    '/images/service-limousine.webp',
    '/images/chauffeur-munich-studio.webp',
  ]) {
    const response = await raw(asset);
    assert(response.status() === 200, `Missing static asset ${asset}: HTTP ${response.status()}`);
  }
  results.internalLinks = { paths: linksByPath.size, fragments: fragmentCount };

  // 6. Missing pages must return genuine 404 responses.
  console.log('Checking missing pages return 404...');
  for (const missing of ['/does-not-exist/', '/blog/does-not-exist/', '/fuhrpark/does-not-exist/']) {
    const response = await raw(missing);
    assert(response.status() === 404, `${missing}: expected HTTP 404, got ${response.status()}`);
    results.missingPages.push({ path: missing, status: response.status() });
  }

  // 7. Responsive overflow: all canonical routes at 320/1280, key pages at all 9 widths.
  console.log('Checking responsive overflow...');
  const widths = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];
  const sweepRoutes = [
    '/',
    '/book-online/',
    '/kontakt/',
    '/fuhrpark/',
    '/limousinenservice-flughafen-munchen/',
    '/limousine-mieten-munchen/',
    '/blog/',
    '/impressum/',
    '/datenschutz/',
    '/agb/',
  ];
  const overflowPage = await context.newPage();
  await overflowPage.setViewportSize({ width: 1280, height: 900 });
  for (const route of canonicalRoutes) {
    for (const width of [320, 1280]) {
      await overflowPage.setViewportSize({ width, height: 900 });
      await overflowPage.goto(base + route, { waitUntil: 'load' });
      const size = await overflowPage.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      assert(size.scrollWidth <= size.innerWidth, `Overflow on ${route} at ${width}px: ${size.scrollWidth} > ${size.innerWidth}`);
    }
  }
  const screenshots = new Set([1440, 1024, 820, 768, 390, 320]);
  for (const width of widths) {
    await overflowPage.setViewportSize({ width, height: 960 });
    for (const route of sweepRoutes) {
      await overflowPage.goto(base + route, { waitUntil: 'load' });
      const size = await overflowPage.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      assert(size.scrollWidth <= size.innerWidth, `Overflow on ${route} at ${width}px: ${size.scrollWidth} > ${size.innerWidth}`);
      results.overflow.push({ route, width, scrollWidth: size.scrollWidth, innerWidth: size.innerWidth });
      if (route === '/' && screenshots.has(width)) {
        await overflowPage.screenshot({ path: `${resultsDir}/home-${width}.png`, fullPage: true });
      }
    }
  }
  await overflowPage.close();

  // 8. Functional checks: form, prepared state, WhatsApp fallback, prefill, FAQ, fleet tabs, language, mobile menu.
  console.log('Checking interactive components and form safety...');
  const functionalPage = await context.newPage();
  functionalPage.on('pageerror', error => pageErrors.push(error.message));
  let bookingPostAttempted = false;
  await functionalPage.route('**/api/booking/', route => {
    if (route.request().method() === 'POST') {
      bookingPostAttempted = true;
      // Never let QA submit a real enquiry. Return a clearly unconfigured response.
      return route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'not_configured', email: 'not_configured', whatsapp: 'not_configured' }),
      });
    }
    return route.continue();
  });
  const capabilityResponse = await raw('/api/booking/');
  assert(capabilityResponse.status() === 200, `/api/booking/: GET HTTP ${capabilityResponse.status()}`);
  const capability = await capabilityResponse.json();
  assert(typeof capability.email === 'boolean' && typeof capability.whatsapp === 'boolean', '/api/booking/: unexpected capability payload');
  results.functional.apiCapability = capability;

  await functionalPage.setViewportSize({ width: 1280, height: 900 });
  await functionalPage.goto(base + '/kontakt/', { waitUntil: 'load' });
  const serviceSelect = functionalPage.getByRole('combobox', { name: /^Service/ });
  await serviceSelect.selectOption('Stundenbuchung');
  assert(await functionalPage.getByLabel('Gewünschte Stunden').isVisible(), 'Hourly conditional field not visible');
  assert((await functionalPage.getByLabel('Flugnummer', { exact: true }).count()) === 0, 'Airport field shown for hourly service');
  await serviceSelect.selectOption('Flughafentransfer');
  assert(await functionalPage.getByLabel('Flugnummer', { exact: true }).isVisible(), 'Airport field not visible');
  await functionalPage.getByLabel('Abholort', { exact: true }).fill('Flughafen München');
  await functionalPage.getByLabel('Ziel', { exact: true }).fill('Hotel in München');
  await functionalPage.getByLabel('Datum', { exact: true }).fill('2027-01-10');
  await functionalPage.getByLabel('Uhrzeit', { exact: true }).fill('13:00');
  await functionalPage.getByLabel('Ihr Name', { exact: true }).fill('Test Gast');
  await functionalPage.getByLabel('Telefon', { exact: true }).fill('+491234567890');
  await functionalPage.getByLabel('E-Mail', { exact: true }).fill('test@example.org');
  await functionalPage.getByRole('checkbox').check();
  await functionalPage.getByRole('button', { name: /Anfrage (vorbereiten|senden)/ }).click();
  const summaryHeading = functionalPage.locator('#request-summary h3');
  await summaryHeading.waitFor();
  assert((await summaryHeading.innerText()) === 'Ihre Anfrage ist vorbereitet.', 'Unconfigured delivery must show prepared state, not success');
  assert((await functionalPage.locator('#request-summary').innerText()).includes('Eine Fahrt gilt erst nach persönlicher Bestätigung als gebucht.'), 'Booking confirmation disclaimer missing');
  if (!capability.email && !capability.whatsapp) {
    assert(!bookingPostAttempted, 'Form POSTed although no delivery channel is configured');
    assert(!(await functionalPage.locator('#request-summary').innerText()).includes('Zum Versand übernommen'), 'Misleading success message shown when delivery is disabled');
  }
  const whatsappHref = await functionalPage.getByRole('link', { name: 'In WhatsApp öffnen' }).getAttribute('href');
  assert(whatsappHref?.startsWith('https://wa.me/4915777779110?text='), 'Unexpected WhatsApp destination');
  const decodedWhatsapp = decodeURIComponent(whatsappHref);
  assert(decodedWhatsapp.includes('Flughafen München') && decodedWhatsapp.includes('Hotel in München'), 'WhatsApp message missing booking details');
  results.functional.form = { conditionalFields: true, preparedState: true, misleadingSuccess: false, bookingPostAttempted, whatsappOk: true };

  await functionalPage.goto(base + '/kontakt/?klasse=First%20Class', { waitUntil: 'load' });
  await functionalPage.waitForFunction(() => document.querySelector('select[name="Fleet"]')?.value === 'First Class');
  assert(await functionalPage.getByText('Gewünschte Fleet: First Class').isVisible(), 'Vehicle preselection message missing');
  results.functional.klassePrefill = true;

  await functionalPage.goto(base + '/', { waitUntil: 'load' });
  assert((await functionalPage.locator('#anfrage').count()) >= 1, 'Home #anfrage anchor missing');
  assert((await functionalPage.locator('a[href="#anfrage"]').count()) >= 1, 'Home enquiry link missing');
  const firstFaq = functionalPage.locator('#faq details').first();
  assert(!(await firstFaq.evaluate(node => node.open)), 'First FAQ should start closed');
  await firstFaq.locator('summary').click();
  assert(await firstFaq.evaluate(node => node.open), 'FAQ did not open');
  await firstFaq.locator('summary').click();
  assert(!(await firstFaq.evaluate(node => node.open)), 'FAQ did not close');
  results.functional.faq = true;

  const languageTrigger = functionalPage.locator('.language-trigger');
  await languageTrigger.click();
  assert((await functionalPage.locator('.language-option').count()) === 7, 'Language selector must show 7 options');
  await functionalPage.keyboard.press('Escape');
  assert((await functionalPage.locator('.language-option').count()) === 0, 'Language selector did not close on Escape');
  assert(await languageTrigger.evaluate(node => node === document.activeElement), 'Language focus did not return to trigger');
  results.functional.language = true;

  await functionalPage.setViewportSize({ width: 390, height: 900 });
  await functionalPage.goto(base + '/', { waitUntil: 'load' });
  const menuButton = functionalPage.getByRole('button', { name: 'Navigation öffnen' });
  await menuButton.click();
  assert(await functionalPage.locator('#mobile-site-menu').isVisible(), 'Mobile menu did not open');
  assert((await functionalPage.locator('#mobile-site-menu a').count()) === 12, 'Mobile menu must contain 12 links');
  await functionalPage.keyboard.press('Escape');
  assert((await functionalPage.locator('#mobile-site-menu').count()) === 0, 'Mobile menu did not close on Escape');
  assert(await menuButton.evaluate(node => node === document.activeElement), 'Mobile menu focus did not return');
  results.functional.mobileMenu = true;
  await functionalPage.close();

  const fleetPage = await context.newPage();
  await fleetPage.setViewportSize({ width: 1280, height: 900 });
  await fleetPage.goto(base + '/fuhrpark/', { waitUntil: 'load' });
  const businessTab = fleetPage.getByRole('tab', { name: 'Business Class', exact: true });
  await businessTab.focus();
  await fleetPage.keyboard.press('End');
  await fleetPage.waitForFunction(() =>
    [...document.querySelectorAll('[role="tab"][aria-selected="true"]')].some(node => node.textContent?.includes('Group Van')),
  );
  await fleetPage.keyboard.press('ArrowRight');
  await fleetPage.waitForFunction(() =>
    [...document.querySelectorAll('[role="tab"][aria-selected="true"]')].some(node => node.textContent?.includes('Business Class')),
  );
  results.functional.fleetTabs = true;
  await fleetPage.close();

  // ETO booking embed: no third-party request before explicit consent; real iframe + dynamic resizing after.
  const etoPage = await context.newPage();
  const thirdPartyBeforeConsent = [];
  etoPage.on('request', request => {
    const url = new URL(request.url());
    if (url.origin !== baseOrigin && !url.href.startsWith('data:')) thirdPartyBeforeConsent.push(url.hostname);
  });
  await etoPage.goto(base + '/book-online/', { waitUntil: 'load' });
  await etoPage.waitForTimeout(600);
  assert((await etoPage.locator('#eto-booking-frame').count()) === 0, 'ETO iframe loaded before consent');
  assert(thirdPartyBeforeConsent.length === 0, `Third-party request before consent: ${[...new Set(thirdPartyBeforeConsent)].join(', ')}`);
  const loadBookingButton = etoPage.getByRole('button', { name: 'Buchungssystem laden' });
  await loadBookingButton.waitFor();
  assert((await etoPage.locator('a[href="/kontakt/#anfrage"]').count()) >= 1, 'Booking fallback link missing');
  await loadBookingButton.click();
  await etoPage.locator('#eto-booking-frame').waitFor({ state: 'attached', timeout: 10000 });
  const etoSrc = await etoPage.locator('#eto-booking-frame').getAttribute('src');
  assert(etoSrc?.startsWith('https://app.munichlimoservice.com/booking?site_key='), `Unexpected ETO iframe src: ${etoSrc}`);
  await etoPage.locator('.booking-embed.is-sized').waitFor({ timeout: 20000 });
  const etoHeight = await etoPage.locator('#eto-booking-frame').evaluate(node => node.getBoundingClientRect().height);
  assert(etoHeight > 180, `ETO iframe did not resize: ${etoHeight}px`);
  results.functional.eto = { consentGate: true, thirdPartyBeforeConsent: 0, iframeLoaded: true, resized: true, frameHeight: Math.round(etoHeight) };
  await etoPage.close();
  assert(pageErrors.length === 0, `Browser errors during functional checks: ${pageErrors.join(' | ')}`);

  results.errors = pageErrors;
  results.axeScope = 'host page only; third-party #eto-booking-frame excluded (see eto-iframe-axe.json)';
  results.counts = {
    canonicalRoutes: canonicalRoutes.length,
    indexableRoutes: indexableRoutes.length,
    legalRoutes: legalRoutes.length,
    blogPosts: posts.length,
    redirects: redirects.length,
    internalLinkPaths: linksByPath.size,
    fragmentsChecked: fragmentCount,
    widths,
  };
  await fs.writeFile(`${resultsDir}/results.json`, JSON.stringify(results, null, 2));
  assert(results.pages.every(item => item.axeViolations === 0), 'Accessibility violations found; see docs/qa/results.json');
  console.log(
    `PASS: ${canonicalRoutes.length} canonical pages (${results.mode}), ${posts.length} blog posts, ${redirects.length} redirects (301 + final 200), ${linksByPath.size} internal links/${fragmentCount} fragments, ${widths.length} widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404.`,
  );
} catch (error) {
  failure = error;
  results.failure = error instanceof Error ? error.message : String(error);
  try {
    await fs.writeFile(`${resultsDir}/results.json`, JSON.stringify(results, null, 2));
  } catch {
    // Ignore result write errors on failure.
  }
  throw error;
} finally {
  await browser.close();
  if (failure) process.exitCode = 1;
}
