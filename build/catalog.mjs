// data/catalog.md  ->  components/catalog.data.js
//
// The markdown is the register export: 1,464 names across 14 categories, exactly
// as staff read them off a label. build/catalog-curation.mjs decides which of
// those reach a public page and how they group. This file just applies it.
//
//   node build/catalog.mjs            regenerate components/catalog.data.js
//   node build/catalog.mjs --report   ...and print every drop, with its reason
//
// Output is a plain script that sets window.__CATALOG__, matching the idiom the
// rest of components/ already uses. Deliberately NOT a fetch(): the CSP in
// _headers is default-src 'self' with no connect-src, and a data file that loads
// over XHR would be the migration introducing a regression the README warns about.
//
// LOAD ORDER IS LOAD-BEARING. These are plain scripts sharing one global scope,
// so catalog.data.js must come before pages.compiled.js in BOTH places:
//   - the BUNDLES array in build/prerender.mjs
//   - the <script defer> tags in every HTML file that renders a catalog page
// Miss either and the page prerenders empty on a build that exits 0.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, EXCLUDED_SECTIONS, SUPPRESS, RECATEGORISE, BEST_SELLER_NOTES, REVIEWS } from './catalog-curation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'data', 'catalog.md');
const COMPONENTS = path.join(ROOT, 'components');
const report = process.argv.includes('--report');

// --- parse ------------------------------------------------------------------

const md = fs.readFileSync(SRC, 'utf8');

/** section heading -> array of product names, in file order */
function parseSections(text) {
  const out = new Map();
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) {
      current = h[1];
      if (!out.has(current)) out.set(current, []);
      continue;
    }
    const item = line.match(/^-\s+(.+?)\s*$/);
    // Only bullets under a real category count. The prose sections at the top of
    // the file ("How this file works", "Categories") are bulleted too, and their
    // bullets are documentation, not products.
    if (item && current) out.get(current).push(item[1]);
  }
  return out;
}

const sections = parseSections(md);
// The header prose sections are not product categories.
for (const k of ['How this file works', 'Best sellers', 'Categories']) sections.delete(k);

/** Best sellers table: | # | Product | Category | Units | Image | */
function parseBestSellers(text) {
  const block = text.split(/^## Best sellers$/m)[1]?.split(/^## /m)[0] ?? '';
  const rows = [];
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);
    if (m) rows.push({ rank: +m[1], name: m[2], section: m[3] });
  }
  return rows;
}

const bestSellersRaw = parseBestSellers(md);

// --- curate -----------------------------------------------------------------

const drops = [];

function suppressed(name) {
  for (const rule of SUPPRESS) {
    if (rule.test(name)) return rule.why;
  }
  return null;
}

// Apply RECATEGORISE first so a moved item lands in the right section before
// anything counts it.
for (const [name, target] of Object.entries(RECATEGORISE)) {
  for (const [sec, items] of sections) {
    const i = items.indexOf(name);
    if (i !== -1 && sec !== target) {
      items.splice(i, 1);
      if (!sections.has(target)) sections.set(target, []);
      if (!sections.get(target).includes(name)) sections.get(target).push(name);
      drops.push({ kind: 'moved', name, why: `${sec} -> ${target}` });
    }
  }
}

for (const sec of Object.keys(EXCLUDED_SECTIONS)) {
  if (sections.has(sec)) {
    for (const n of sections.get(sec)) drops.push({ kind: 'section', name: n, why: `section "${sec}" excluded` });
    sections.delete(sec);
  }
}

/** Names for one page: every section it covers, suppressed entries removed. */
function itemsFor(page) {
  const seen = new Set();
  const out = [];
  for (const sec of page.sections) {
    for (const name of sections.get(sec) ?? []) {
      const why = suppressed(name);
      if (why) {
        drops.push({ kind: 'suppressed', name, why });
        continue;
      }
      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(name);
    }
  }
  return out.sort((a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }));
}

const pages = {};
const order = [];
let total = 0;

for (const page of PAGES) {
  const items = itemsFor(page);
  total += items.length;
  order.push(page.route);
  pages[page.route] = {
    route: page.route,
    url: page.url,
    nav: page.nav,
    h1: page.h1,
    title: page.title,
    blurb: page.blurb,
    meta: page.meta,
    intro: page.intro,
    count: items.length,
    // A brand block only ships if it actually matches something. Counts come
    // from the data, so the page can never claim a brand the shelf lost.
    brands: page.brands
      .map((b) => ({ name: b.name, note: b.note, lines: b.lines, count: items.filter((n) => b.match.test(n)).length }))
      .filter((b) => b.count > 0),
    items,
  };
}

// Which published page does a best seller live on?
const sectionToRoute = {};
for (const page of PAGES) for (const s of page.sections) sectionToRoute[s] = page.route;

// Photos, if there are any yet.
//
// data/catalog.md defines the filename: lowercase the product name, turn every
// run of non-alphanumerics into a hyphen. The difference from what that file
// suggests is the fallback - there ISN'T one. A photo is emitted only when the
// file is genuinely on disk at build time, so the page can never show a broken
// image or a grey placeholder standing in for a real product. Twelve photos
// among twelve rows looks finished; twelve placeholders looks abandoned.
//
// Drop a file in images/products/ and it appears on the next build. Nothing else
// to edit.
const IMAGE_DIR = path.join(COMPONENTS, '..', 'images', 'products');
const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp'];

function imageSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function findImage(name) {
  const slug = imageSlug(name);
  for (const ext of IMAGE_EXT) {
    if (fs.existsSync(path.join(IMAGE_DIR, slug + ext))) return `/images/products/${slug}${ext}`;
  }
  return null;
}

const bestSellers = bestSellersRaw
  .filter((r) => !suppressed(r.name) && sectionToRoute[r.section])
  .map((r) => ({
    name: r.name,
    page: sectionToRoute[r.section],
    label: pages[sectionToRoute[r.section]].nav,
    note: BEST_SELLER_NOTES[r.name] || '',
    image: findImage(r.name),
    // The filename this product is waiting for, so `--report` can list what is
    // still missing without anyone deriving slugs by hand.
    slug: imageSlug(r.name),
  }));

// --- emit -------------------------------------------------------------------

const generated = new Date().toISOString().slice(0, 10);

const banner = `// GENERATED FILE - do not edit by hand.
// Source: data/catalog.md  +  build/catalog-curation.mjs
// Regenerate: node build/catalog.mjs   (add --report to see what was dropped)
//
// Plain script, not a module and not a fetch: it has to share the same global
// scope as components/*.compiled.js, in both the browser and the prerender vm.
`;

// The index carries every page's copy and counts but NO item names, so the hub
// and the nav can be built from it cheaply. Item names are split one file per
// page: the e-liquid list alone is most of the catalog, and every category page
// already ships those names once in its prerendered HTML. Making all six pages
// carry all six lists on top of that is how HTML outruns its bundle.
const index = {
  generated,
  order,
  total,
  bestSellers,
  reviews: REVIEWS,
  pages: Object.fromEntries(order.map((r) => {
    const { items, ...rest } = pages[r];
    return [r, rest];
  })),
};

fs.writeFileSync(
  path.join(COMPONENTS, 'catalog.index.js'),
  `${banner}window.__CATALOG__ = ${JSON.stringify(index, null, 1)};\n`,
  'utf8',
);

const sizes = {};
for (const r of order) {
  const file = `catalog.${r}.js`;
  fs.writeFileSync(
    path.join(COMPONENTS, file),
    `${banner}window.__CATALOG_ITEMS__ = ${JSON.stringify({ route: r, items: pages[r].items })};\n`,
    'utf8',
  );
  sizes[r] = fs.statSync(path.join(COMPONENTS, file)).size;
}

// --- report -----------------------------------------------------------------

const indexKB = (fs.statSync(path.join(COMPONENTS, 'catalog.index.js')).size / 1024).toFixed(1);
console.log(`catalog: ${total} published names across ${order.length} pages`);
console.log(`  catalog.index.js  ${indexKB} KB  (loaded on every catalog page)`);
for (const r of order) {
  console.log(`  ${String(pages[r].count).padStart(4)}  ${pages[r].url.padEnd(32)} catalog.${r}.js ${(sizes[r] / 1024).toFixed(1)} KB`);
}
console.log(`  dropped ${drops.length} (${new Set(drops.filter((d) => d.kind === 'suppressed').map((d) => d.name)).size} suppressed, ${drops.filter((d) => d.kind === 'section').length} in excluded sections, ${drops.filter((d) => d.kind === 'moved').length} moved)`);

const withPhoto = bestSellers.filter((b) => b.image).length;
console.log(`  best-seller photos: ${withPhoto} of ${bestSellers.length} present in images/products/`);
if (withPhoto < bestSellers.length) {
  console.log('  still needed (any of .png .jpg .webp):');
  for (const b of bestSellers.filter((b) => !b.image)) console.log(`    ${b.slug}.png   <- ${b.name}`);
}

if (report) {
  const byWhy = new Map();
  for (const d of drops) {
    if (!byWhy.has(d.why)) byWhy.set(d.why, []);
    byWhy.get(d.why).push(d.name);
  }
  for (const [why, names] of byWhy) {
    console.log(`\n--- ${why} (${names.length})`);
    for (const n of [...new Set(names)].sort()) console.log(`    ${n}`);
  }
}
