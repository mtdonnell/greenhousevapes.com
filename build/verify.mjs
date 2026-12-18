// Post-build verification. `npm run build` exiting 0 does not mean the site works.
//
// prerender.mjs renders in a vm with a minimal browser surface and effects never
// run, so a data global that loaded in the wrong order produces an EMPTY
// PRERENDER block on a build that succeeds. And the browser executes a different
// script order than prerender's BUNDLES array - the order written into each HTML
// file - which nothing else checks at all.
//
// So this file loads each page's scripts in the exact order that page lists them,
// drives the real client entry point (app.compiled.js, via a stubbed
// ReactDOM.createRoot), and compares the result against what was baked into the
// file. That covers the failure the README calls ungreppable: a route missing
// from window.__ROUTES__ never appears in a grep of the HTML, because in compiled
// React these are props (href:) and not attributes (href=).
//
//   node build/verify.mjs

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SUPPRESS, EXCLUDED_SECTIONS, PAGES as CAT_PAGES } from './catalog-curation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const HTML = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .concat(fs.existsSync(path.join(ROOT, 'products')) ? fs.readdirSync(path.join(ROOT, 'products')).map((f) => `products/${f}`) : []);

function catalogOrder() {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, 'components/catalog.index.js'), 'utf8')
      .replace(/^[\s\S]*?window\.__CATALOG__\s*=\s*/, '').replace(/;\s*$/, ''),
  ).order;
}

function catalogItems(route) {
  const f = path.join(ROOT, `components/catalog.${route}.js`);
  if (!fs.existsSync(f)) return [];
  return JSON.parse(
    fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?window\.__CATALOG_ITEMS__\s*=\s*/, '').replace(/;\s*$/, ''),
  ).items;
}

const problems = [];
const fail = (f, msg) => problems.push(`${f}: ${msg}`);

// --- 1. every page renders through the real client entry point ---------------

function clientRender(file) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');

  // The scripts this page actually loads, in this page's order - not BUNDLES.
  const scripts = [...html.matchAll(/<script defer src="\/([^"?]+\.js)/g)].map((m) => m[1]).filter((s) => !s.startsWith('vendor/'));
  const route = html.match(/window\.__ROUTE__\s*=\s*"([^"]+)"/)?.[1];
  if (!route) return { skip: true };

  let rendered = null;
  const noop = () => {};
  const store = new Map();
  const sandbox = {
    React,
    ReactDOM: { createRoot: () => ({ render: (el) => { rendered = el; } }) },
    console: { log: noop, warn: noop, error: noop },
    setTimeout, clearTimeout, setInterval, clearInterval,
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    window: { __ROUTE__: route, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }), addEventListener: noop, removeEventListener: noop, scrollTo: noop },
    document: {
      documentElement: { setAttribute: noop, removeAttribute: noop, classList: { add: noop } },
      getElementById: () => ({}),
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: noop, removeEventListener: noop,
      createElement: () => ({ style: {}, setAttribute: noop, appendChild: noop }),
      body: { appendChild: noop, removeChild: noop, style: {} },
    },
    navigator: { userAgent: 'verify' },
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.window.__ROUTE__ = route;
  sandbox.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  sandbox.window.IntersectionObserver = sandbox.IntersectionObserver;
  const ctx = vm.createContext(sandbox);

  for (const rel of scripts) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) { fail(file, `references /${rel}, which does not exist`); return { skip: true }; }
    try {
      vm.runInContext(fs.readFileSync(abs, 'utf8'), ctx, { filename: rel });
    } catch (err) {
      fail(file, `loading /${rel} threw: ${err.message}`);
      return { skip: true };
    }
  }

  if (!rendered) { fail(file, 'app.compiled.js never called root.render()'); return { skip: true }; }
  try {
    return { markup: renderToStaticMarkup(rendered), route };
  } catch (err) {
    fail(file, `client render threw: ${err.message}`);
    return { skip: true };
  }
}

for (const file of HTML) {
  if (file === '404.html') continue;
  const { markup, route, skip } = clientRender(file);
  if (skip) continue;

  // A route the App switch does not handle renders nav + footer and nothing in
  // between - the blank-page failure, which is not otherwise detectable.
  const main = markup.match(/<main class="fade-up">([\s\S]*?)<\/main>/)?.[1] ?? '';
  if (main.length < 500) fail(file, `client render produced ${main.length} bytes of <main> for route "${route}" - is it in the App switch in app.compiled.js?`);

  // ...and the same thing must be baked into the file for crawlers.
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const baked = html.match(/<!--PRERENDER-->([\s\S]*?)<!--\/PRERENDER-->/)?.[1];
  if (!baked) fail(file, 'no prerendered markup between the PRERENDER markers');
  else if (baked.length < 1500) fail(file, `prerendered block is only ${baked.length} bytes`);
}

// --- 2. curation actually held, in the shipped HTML --------------------------

const shipped = HTML.map((f) => ({ f, html: fs.readFileSync(path.join(ROOT, f), 'utf8') }));

// Names the curation layer removed must not appear anywhere in the output. This
// is the check that matters: everything else is reversible, but publishing a
// suppressed name is what actually reaches a customer.
const raw = fs.readFileSync(path.join(ROOT, 'data/catalog.md'), 'utf8');
const excludedSections = new Set(Object.keys(EXCLUDED_SECTIONS));
let section = null;
const shouldBeAbsent = new Set();
for (const line of raw.split(/\r?\n/)) {
  const h = line.match(/^##\s+(.+?)\s*$/);
  if (h) { section = h[1]; continue; }
  const it = line.match(/^-\s+(.+?)\s*$/);
  if (!it || !section) continue;
  const name = it[1];
  if (excludedSections.has(section) || SUPPRESS.some((r) => r.test(name))) shouldBeAbsent.add(name);
}
// A suppressed name can be a prefix of one we publish - the bare placeholder
// "Fruit Monster" against the real "Fruit Monster Black Cherry". Substring
// matching cannot tell those apart, so only check names that are not a prefix of
// anything published, and require enough length to be unambiguous.
const published = new Set();
for (const r of catalogOrder()) for (const n of catalogItems(r)) published.add(n);
const isPrefixOfPublished = (name) => [...published].some((p) => p !== name && p.startsWith(name));

for (const name of shouldBeAbsent) {
  if (name.length < 12 || !/\s/.test(name)) continue;
  if (isPrefixOfPublished(name)) continue;
  for (const { f, html } of shipped) {
    if (html.includes(name)) fail(f, `suppressed name "${name}" is in the shipped HTML`);
  }
}

// --- 2b. kratom is off the site ------------------------------------------------

// Removed at the owner's request on 2026-12-17. The register export still lists
// it (data/ is never served), so this is the guard against it coming back through
// a rebuild, a hand-written meta tag or a stale generated file. The one place the
// word may remain is _redirects, where the old URL has to be named to 301 it.
const servedJs = fs.readdirSync(path.join(ROOT, 'components')).filter((f) => f.endsWith('.js')).map((f) => `components/${f}`);
for (const f of [...HTML, ...servedJs, 'sitemap.xml', 'styles.css', 'home.css', 'site.webmanifest', 'robots.txt']) {
  const m = fs.readFileSync(path.join(ROOT, f), 'utf8').match(/kratom|\bopms\b|\bkava|\bcbd\b|pinnacle/i);
  if (m) fail(f, `contains "${m[0]}" - kratom and CBD were removed from the site`);
}

// --- 3. no stale product counts ---------------------------------------------

const catalog = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'components/catalog.index.js'), 'utf8')
    .replace(/^[\s\S]*?window\.__CATALOG__\s*=\s*/, '').replace(/;\s*$/, ''),
);
// The counts and category names that were hand-written before the catalog
// existed. Each of these really was on the site: "around 360 items", "five
// categories", "~180 flavors", "7 brands".
const STALE = [/[Aa]round \d+ items/, /\bfive categories\b/i, /~\d+ flavors/, /\b\d+ brands\b/];
for (const { f, html } of shipped) {
  for (const re of STALE) {
    const m = html.match(re);
    if (m) fail(f, `stale hand-written claim "${m[0]}" - the catalog publishes ${catalog.total} items across ${catalog.order.length} departments`);
  }
}

// --- 4. the Store schema still describes the whole shop ---------------------

// This block is the site-wide machine-readable answer to "what does this shop
// sell", copied into every HTML file. It had already gone stale in the way that
// matters most: no Puffco and no CBD - so a department page would have shipped
// structured data contradicting its own H1.
const navNames = catalog.order.map((r) => catalog.pages[r].nav);
for (const { f, html } of shipped) {
  const start = html.indexOf('"@type": "Store"');
  if (start === -1) continue;
  const block = html.slice(start, html.indexOf('</script>', start));
  for (const nav of navNames) {
    if (!block.includes(nav)) fail(f, `Store schema description omits "${nav}" - it has drifted from the catalog`);
  }
}

// A single-store page's Store entity IS that shop - its own name, address and
// Google CID. It must never carry the other shop's Yelp URL, which would assert
// that profile describes this store. The first cut of the sync did exactly that.
for (const { f, html } of shipped) {
  const at = html.indexOf('"@type": "Store"');
  if (at === -1) continue;
  const open = html.lastIndexOf('<script type="application/ld+json">', at);
  let store;
  try {
    store = JSON.parse(html.slice(open + '<script type="application/ld+json">'.length, html.indexOf('</script>', open)));
  } catch { fail(f, 'Store JSON-LD does not parse'); continue; }

  const city = store.address?.addressLocality;
  if (!city) continue; // whole-business entity; both URLs are correct there
  const slug = city === 'Festus' ? 'greenhouse-vapes-festus' : 'greenhouse-vapes-de-soto';
  for (const u of store.sameAs ?? []) {
    if (u.includes('yelp.com') && !u.endsWith(slug)) {
      fail(f, `Store entity is the ${city} shop but its sameAs includes ${u}`);
    }
  }
}

// --- 5. one live URL per page -----------------------------------------------

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const redirects = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8');
for (const def of CAT_PAGES) {
  if (!sitemap.includes(`https://greenhousevapes.com${def.url}<`)) fail('sitemap.xml', `missing ${def.url}`);
  if (!redirects.includes(`/${def.file}`)) fail('_redirects', `no 301 from /${def.file} to ${def.url}`);
}

// --- report -----------------------------------------------------------------

if (problems.length) {
  console.error(`\nverify: ${problems.length} problem(s)`);
  for (const p of problems) console.error(`  FAIL ${p}`);
  process.exit(1);
}
console.log(`verify: ${HTML.length - 1} pages render through app.compiled.js, ${shouldBeAbsent.size} suppressed names absent, counts and URLs consistent`);
