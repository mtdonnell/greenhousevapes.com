// Writes the six products/*.html shells: <head>, schema, <noscript> fallback,
// script tags, and an empty #root for prerender.mjs to fill.
//
//   node build/catalog-pages.mjs
//
// These are generated rather than hand-written on purpose. Six near-identical
// heads maintained by hand is six chances to leave the wrong canonical, the
// wrong og:url, or - as products.html actually did - the About page's
// meta keywords sitting on a page about vape hardware.
//
// The Store schema block is not retyped here either; it is lifted from
// products.html at build time, so the shop's address, hours and phone exist in
// exactly one place.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, REVIEWS } from './catalog-curation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://greenhousevapes.com';

const catalog = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'components/catalog.index.js'), 'utf8')
    .replace(/^[\s\S]*?window\.__CATALOG__\s*=\s*/, '')
    .replace(/;\s*$/, ''),
);

// ---------------------------------------------------------------------------
// The Store schema's "description" is the site-wide machine-readable answer to
// "what does this shop sell", and it was hand-copied into all 13 HTML files. It
// had gone stale in the way that matters most: it listed no Puffco, no CBD, and
// none of Twist, LYF or MRKT PLCE - so a department page would have shipped
// structured data contradicting its own H1.
//
// Derive it from the same catalog data the pages render from, and write it into
// every file, so it cannot drift again.
// ---------------------------------------------------------------------------
function storeDescription() {
  const parts = catalog.order.map((r) => {
    const p = catalog.pages[r];
    return `${p.nav}: ${p.brands.slice(0, 6).map((b) => b.name).join(', ')}`;
  });
  return (
    'Locally-owned vape and smoke shop serving Jefferson County, Missouri since 2013, ' +
    'with stores in Festus and De Soto. ' + parts.join('. ') + '. 21+, in-store only.'
  );
}

const DESCRIPTION = storeDescription();

// Rewrites the "description" that sits inside the Store block, and only that
// one - the pages carry several other "description" keys (CollectionPage,
// meta tags) that must not be touched. Anchored on the Store block's own extent
// rather than on a multi-line regex over the whole file.
function syncStoreDescription() {
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && f !== '404.html');
  let changed = 0;

  for (const f of files) {
    const abs = path.join(ROOT, f);
    const html = fs.readFileSync(abs, 'utf8');

    const start = html.indexOf('"@type": "Store"');
    if (start === -1) continue;
    const end = html.indexOf('</script>', start);
    if (end === -1) continue;

    const block = html.slice(start, end);
    const next = block.replace(
      /"description": "(?:[^"\\]|\\.)*"/,
      () => JSON.stringify('description') + ': ' + JSON.stringify(DESCRIPTION),
    );
    if (next === block) continue;

    fs.writeFileSync(abs, html.slice(0, start) + next + html.slice(end), 'utf8');
    changed++;
  }
  return changed;
}

// window.__CATALOG__ is now read by the footer's department links, the home
// page shelf summary and the Yelp buttons on /locations and both store pages -
// so every page needs it, and remembering to add the tag by hand is exactly the
// kind of thing that gets missed. Ensure it, rather than trusting it.
function syncCatalogScript() {
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && f !== '404.html');
  let added = 0;
  for (const f of files) {
    const abs = path.join(ROOT, f);
    const html = fs.readFileSync(abs, 'utf8');
    if (html.includes('/components/catalog.index.js')) continue;

    // Must land before pages.compiled.js: plain scripts, one global scope.
    const at = html.indexOf('<script defer src="/components/shell.compiled.js');
    if (at === -1) continue;
    fs.writeFileSync(
      abs,
      html.slice(0, at) + '<script defer src="/components/catalog.index.js"></script>\n' + html.slice(at),
      'utf8',
    );
    added++;
  }
  return added;
}

// Yelp belongs in each Place's sameAs, next to its Google listing - that is
// where a review profile does any work. Parsing the block as JSON rather than
// regexing it: it is valid JSON, and sameAs is an array.
function syncReviewLinks() {
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && f !== '404.html');
  const byCity = { Festus: REVIEWS.festus?.yelp, 'De Soto': REVIEWS.desoto?.yelp };
  let changed = 0;

  for (const f of files) {
    const abs = path.join(ROOT, f);
    const html = fs.readFileSync(abs, 'utf8');

    const open = html.lastIndexOf('<script type="application/ld+json">', html.indexOf('"@type": "Store"'));
    const close = html.indexOf('</script>', open);
    if (open === -1 || close === -1 || !html.includes('"@type": "Store"')) continue;

    const jsonStart = open + '<script type="application/ld+json">'.length;
    let store;
    try {
      store = JSON.parse(html.slice(jsonStart, close));
    } catch {
      throw new Error(`${f}: the Store JSON-LD block does not parse`);
    }

    // Two different Store shapes live in this repo, and they need opposite
    // treatment. Most pages carry the whole business, with a location[] array
    // holding both shops. But festus.html and de-soto.html each carry a Store
    // that IS that one shop - its own name, address and Google CID, no
    // location[]. Giving that entity both Yelp URLs asserts the De Soto profile
    // describes the Festus store, which is simply false.
    const own = byCity[store.address?.addressLocality];
    const wanted = own ? [own] : Object.values(byCity).filter(Boolean);

    // Authoritative, not additive: drop any yelp.com entry first, so correcting
    // a URL here corrects it everywhere instead of leaving the old one behind.
    const setYelp = (obj, urls) => {
      const before = JSON.stringify(obj.sameAs ?? []);
      obj.sameAs = [...(obj.sameAs ?? []).filter((u) => !u.includes('yelp.com')), ...urls];
      return JSON.stringify(obj.sameAs) !== before;
    };

    let touched = setYelp(store, wanted);
    for (const place of store.location ?? []) {
      const url = byCity[place.address?.addressLocality];
      if (url && setYelp(place, [url])) touched = true;
    }
    if (!touched) continue;

    fs.writeFileSync(abs, html.slice(0, jsonStart) + '\n' + JSON.stringify(store, null, 2) + '\n' + html.slice(close), 'utf8');
    changed++;
  }
  return changed;
}

console.log(`  store description synced in ${syncStoreDescription()} root page(s)`);
console.log(`  catalog.index.js added to ${syncCatalogScript()} page(s)`);
console.log(`  review links synced into ${syncReviewLinks()} page(s)`);

// Lift the LocalBusiness/Store block out of products.html rather than keeping a
// second copy of the addresses and hours. Done AFTER the sync above, so the
// generated pages get the fresh description too.
const productsHtml = fs.readFileSync(path.join(ROOT, 'products.html'), 'utf8');
const storeSchema = productsHtml.match(
  /<script type="application\/ld\+json">\s*\{\s*"@context"[\s\S]*?"@type": "Store"[\s\S]*?<\/script>/,
)?.[0];
if (!storeSchema) throw new Error('could not lift the Store schema out of products.html');
if (!storeSchema.includes(catalog.pages[catalog.order.at(-1)].nav + ': ')) throw new Error('lifted Store schema is missing the synced description');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(def) {
  const data = catalog.pages[def.route];
  const url = ORIGIN + def.url;
  const brandNames = data.brands.map((b) => b.name);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: ORIGIN + '/products' },
      { '@type': 'ListItem', position: 3, name: data.nav, item: url },
    ],
  };

  // A CollectionPage, not a Product/Offer graph: we publish no prices and no
  // per-item availability, and claiming otherwise in schema is the kind of thing
  // that earns a manual action.
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: data.h1,
    description: data.meta,
    url,
    isPartOf: { '@type': 'WebSite', name: 'Greenhouse Vapes', url: ORIGIN },
    about: brandNames.map((n) => ({ '@type': 'Thing', name: n })),
  };

  return `<!DOCTYPE html>
<html lang="en" data-theme="neon">
<head>
<meta charset="UTF-8" />
<script>document.documentElement.classList.add("js");</script>
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="16x16" href="/assets/brand/favicon-16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
<link rel="icon" type="image/png" sizes="48x48" href="/assets/brand/icon-48.png" />
<link rel="icon" type="image/png" sizes="96x96" href="/assets/brand/icon-96.png" />
<link rel="icon" type="image/png" sizes="144x144" href="/assets/brand/icon-144.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/assets/brand/icon-192.png" />
<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#14301f" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<!-- Primary SEO -->
<title>${esc(data.title)} · Greenhouse Vapes</title>
<meta name="description" content="${esc(data.meta)}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="author" content="Greenhouse Vapes" />
<link rel="canonical" href="${url}" />
<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
<script>window.__ROUTE__ = "${def.route}";</script>

<!-- Open Graph -->
<meta property="og:type" content="website" />
<meta property="og:title" content="${esc(data.h1)} · Greenhouse Vapes" />
<meta property="og:description" content="${esc(data.blurb)}" />
<meta property="og:url" content="${url}" />
<meta property="og:locale" content="en_US" />
<meta property="og:image" content="${ORIGIN}/assets/brand/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Greenhouse Vapes - Festus and De Soto, Missouri" />
<meta property="og:site_name" content="Greenhouse Vapes" />
<meta name="twitter:card" content="summary_large_image" />

<!-- Schema.org -->
${storeSchema}
<script type="application/ld+json">
${JSON.stringify(breadcrumb, null, 2)}
</script>
<script type="application/ld+json">
${JSON.stringify(collection, null, 2)}
</script>

<!-- Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..600&family=Geist:wght@400;500;600&display=swap" />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..600&family=Geist:wght@400;500;600&display=swap" rel="stylesheet" />

<link rel="stylesheet" href="/styles.css" />
<link rel="stylesheet" href="/home.css" />

<!-- React (production builds) -->
<script defer src="/vendor/react-18.3.1.min.js"></script>
<script defer src="/vendor/react-dom-18.3.1.min.js"></script>
</head>
<body>

<!-- SEO fallback for crawlers that run no JS. The prerendered #root below is
     the real content; this is the belt to its braces. -->
<noscript>
  <h1>${esc(data.h1)} — Greenhouse Vapes, Festus &amp; De Soto MO</h1>
  <p>${esc(data.blurb)}</p>
  <p>${esc(data.count)} items. ${esc(brandNames.join(', '))}.</p>
  <p>21+ only. In-store availability only — stock changes daily, so call (636) 638-2111 to confirm a specific item.</p>
  <nav><a href="/products">All products</a> · <a href="/">Home</a> · <a href="/locations">Locations</a> · <a href="/contact">Contact</a></nav>
</noscript>

<div id="root"></div>

<!-- catalog.index.js and catalog.${def.route}.js MUST precede pages.compiled.js:
     plain scripts, one shared global scope. -->
<script defer src="/components/catalog.index.js"></script>
<script defer src="/components/catalog.${def.route}.js"></script>
<script defer src="/components/shell.compiled.js"></script>
<script defer src="/components/pages.compiled.js"></script>
<script defer src="/components/app.compiled.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, 'products'), { recursive: true });

for (const def of PAGES) {
  const target = path.join(ROOT, def.file);
  // Never clobber a page that already holds a render: prerender.mjs is what
  // fills #root, and it runs after this. Writing the shell fresh each build is
  // correct precisely because that order is fixed in package.json.
  fs.writeFileSync(target, page(def), 'utf8');
  console.log(`  shell ${def.file}`);
}
