#!/usr/bin/env node
/* ============================================================
   SITE CHECK — catches broken references before they go live.

     node tools/check.mjs

   Fails (exit 1) when:
   - a card's data-modal="key" has no entry in js/modal-data.js
   - two pop-ups share a slug, or a slug clashes with an element id
     (one that exists with scripts on: see the no-script anchors below)
   - a pop-up key's prefix (project-, exp-, …) has no share page in
     PAGE_OF (js/modals.js), so its shared link would land nowhere
   - a pop-up's share page lacks its no-script anchor,
     <noscript><span id="slug"></span></noscript> (in the card, first),
     or has one for a slug that isn't one of its own pop-ups: without
     JavaScript a card's link (PAGE#slug) can't open the pop-up, and
     the anchor makes it land on the card instead. Inside <noscript> it
     exists only without scripts, so it never takes a #slug from the
     pop-up (the browser would scroll to it and drop focus to <body>)
   - a link such as blog#phishing-awareness points at neither an
     element id on that page nor a pop-up slug
   - a local file (media/…, css/…, js/…, a page) doesn't exist
   - the timeline's index of roles (/experience) and its cards are out of
     step: a different count or order, a card with no id, a wrong link, or
     a different title or employer
   - a stat counter's number in the HTML differs from its data-target
     + data-suffix (the HTML value is what no-JS visitors, screen
     readers and link previews get)
   - an image has no width and height: an <img> in a page without both
     attributes, or a pop-up image without imgW/imgH (cover) or w/h
     (figures) in js/modal-data.js (they keep its space while it loads)
   - 404.html lacks <base href="/"> before its first link, or its
     noindex tag (GitHub Pages serves it at any missing address, so
     without the base its relative links break one folder down)
   - a script, stylesheet, page, partial or tool has an invisible character
     typed in raw (a no-break space, a zero-width space, a soft hyphen…):
     it looks like a plain space or nothing, so an edit can turn it into
     one unseen. modals.js splits the pop-up sub-lines on "\u00a0· " and
     "\u00a0— ", so that one would quietly stop working. Write it as an
     escape: \u00a0 in JS, \a0 in CSS, &nbsp; in HTML
   Plain Node, no dependencies. The deploy runs this.
   ============================================================ */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const errors = [];
const fail = msg => errors.push(msg);

// Pop-up content: run modal-data.js the way a browser would
const sandbox = { window: {} };
vm.runInNewContext(read('js/modal-data.js'), sandbox);
const DATA = sandbox.window.MODAL_DATA || {};
const slugOf = key => DATA[key].slug || key;

// Share pages, from PAGE_OF in modals.js
const pageOfSrc = read('js/modals.js').match(/const PAGE_OF = (\{[^}]*\})/);
if (!pageOfSrc) fail('js/modals.js: PAGE_OF not found');
const PAGE_OF = pageOfSrc ? vm.runInNewContext('(' + pageOfSrc[1] + ')') : {};

const pages = readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
const html = Object.fromEntries(pages.map(f => [f, read(f)]));
// <noscript> content is markup only when scripts are off; with them on it is
// plain text, so its ids are kept apart: the no-script anchors (check 5)
const NOSCRIPT = /<noscript>[\s\S]*?<\/noscript>/g;
const idsOn = f => new Set([...html[f].replace(NOSCRIPT, '').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const allIds = new Set(pages.flatMap(f => [...idsOn(f)]));

// 1. Pop-up entries
const slugs = new Map();
for (const key of Object.keys(DATA)) {
  const slug = slugOf(key);
  if (slugs.has(slug)) fail(`modal-data.js: "${key}" and "${slugs.get(slug)}" share the slug "${slug}"`);
  slugs.set(slug, key);
  if (allIds.has(slug)) fail(`modal-data.js: slug "${slug}" (${key}) is also an element id; the link would be ambiguous`);
  if (!(key.split('-')[0] in PAGE_OF)) fail(`modal-data.js: "${key}" has no share page; add "${key.split('-')[0]}" to PAGE_OF in js/modals.js`);
  const e = DATA[key];
  const files = [e.img, ...(e.sections || []).flatMap(s => (s.imgs || []).map(i => (typeof i === 'string' ? i : i.src))),
    ...(e.links || []).map(l => l.href || l.url)];
  files.filter(Boolean).forEach(f => checkLocal(f, `modal-data.js "${key}"`));
  if (e.img && !(e.imgW > 0 && e.imgH > 0)) fail(`modal-data.js "${key}": the cover ${e.img} needs imgW and imgH (its pixel size)`);
  (e.sections || []).flatMap(s => s.imgs || []).forEach(i => {
    if (typeof i === 'string' || !(i.w > 0 && i.h > 0)) fail(`modal-data.js "${key}": the figure ${typeof i === 'string' ? i : i.src} needs w and h (its pixel size)`);
  });
}

// 2. Pages: data-modal keys, local files, #fragments
for (const f of pages) {
  for (const m of html[f].matchAll(/data-modal="([^"]+)"/g)) {
    if (!(m[1] in DATA)) fail(`${f}: data-modal="${m[1]}" has no entry in js/modal-data.js`);
  }
  for (const m of html[f].matchAll(/\s(?:href|src)="([^"]+)"/g)) checkLocal(m[1], f);
  for (const m of html[f].matchAll(/<img\b[^>]*>/g)) {
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0])) fail(`${f}: ${m[0].slice(0, 70)}… needs width and height attributes (its pixel size)`);
  }
  // 3. Counters: <div class="stat-number" data-target="200" data-suffix="+">200+</div>
  for (const m of html[f].matchAll(/<[^>]*\sdata-target="([^"]*)"[^>]*>([^<]*)</g)) {
    const suffix = (m[0].match(/\sdata-suffix="([^"]*)"/) || [])[1] || '';
    const want = m[1] + suffix, got = m[2].trim();
    if (got !== want) fail(`${f}: a counter reads "${got}" in the HTML but its data-target + data-suffix make "${want}"`);
  }
}

// 4. The 404 page
if (html['404.html']) {
  const page = html['404.html'];
  const base = page.search(/<base href="\/">/);
  const firstRef = page.search(/\s(?:href|src)="(?!\/")/);
  if (base < 0) fail('404.html: needs <base href="/"> (right after <meta charset>) so its links work at any missing address');
  else if (firstRef >= 0 && firstRef < base) fail('404.html: <base href="/"> must come before the first href/src');
  if (!/<meta name="robots" content="noindex">/.test(page)) fail('404.html: needs <meta name="robots" content="noindex">');
}

// 5. No-script anchors: every pop-up whose card is on its share page has one
// <noscript><span id="slug"></span></noscript> there, and each such anchor is
// the slug of one of that page's own pop-ups
for (const f of pages) {
  const anchors = [...html[f].matchAll(NOSCRIPT)].flatMap(m => [...m[0].matchAll(/\sid="([^"]+)"/g)].map(a => a[1]));
  const seen = new Set();
  for (const id of anchors) {
    const key = slugs.get(id);
    if (!key) fail(`${f}: the no-script anchor id="${id}" is not a pop-up slug`);
    else if (PAGE_OF[key.split('-')[0]] + '.html' !== f) fail(`${f}: the no-script anchor "${id}" belongs on ${PAGE_OF[key.split('-')[0]]}.html, ${key}'s share page`);
    if (seen.has(id)) fail(`${f}: two no-script anchors "${id}"`);
    seen.add(id);
  }
  for (const m of html[f].matchAll(/data-modal="([^"]+)"/g)) {
    const key = m[1];
    if (!(key in DATA) || PAGE_OF[key.split('-')[0]] + '.html' !== f) continue;
    if (!seen.has(slugOf(key))) fail(`${f}: "${key}" needs <noscript><span id="${slugOf(key)}"></span></noscript>, first in its card, so its link lands there without JavaScript`);
  }
}

// 5b. The timeline's index (/experience): one entry per role card, in the
// same order, each linking to its card's id and repeating its title and
// employer. Tags are read by attribute name, so the order their attributes
// are written in doesn't matter, and a page whose timeline is .trunk-indexed
// but has no index that can be read fails rather than passes
const attrOf = (tag, name) => (tag.match(new RegExp('\\s' + name + '="([^"]*)"')) || [])[1] || '';
for (const f of pages) {
  if (!/\sclass="[^"]*\btrunk-index(?:ed)?\b/.test(html[f])) continue;
  const nav = [...html[f].matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)].map(m => m[0])
    .find(n => attrOf(n.match(/^<nav\b[^>]*>/)[0], 'class').split(/\s+/).includes('trunk-index'));
  if (!nav) { fail(`${f}: the timeline is .trunk-indexed but has no <nav class="trunk-index">`); continue; }
  const entries = [...nav.matchAll(/<a\b([^>]*)>([^<]*)(?:<span\b[^>]*>([^<]*)<\/span>)?/g)]
    .map(m => ({ id: attrOf(m[1], 'href').replace(/^#/, ''), title: m[2].trim(), org: (m[3] || '').trim() }));
  // every role card of the page, with or without an id
  const roles = html[f].split(/(?=<div\b[^>]*\sclass="(?:[^"]*\s)?timeline-item[\s"])/).slice(1).map(s => ({
    id: attrOf(s.match(/^<div\b[^>]*>/)[0], 'id'),
    title: ((s.match(/<h3 class="timeline-title"><a\b[^>]*>([^<]*)<\/a>/) || [])[1] || '').trim(),
    org: ((s.match(/<div class="timeline-org">([\s\S]*?)(?:&nbsp;&middot;|<)/) || [])[1] || '').trim(),
  }));
  if (entries.length !== roles.length) fail(`${f}: the Roles index has ${entries.length} entries but the timeline has ${roles.length} cards`);
  roles.forEach((r, i) => {
    const e = entries[i];
    if (!r.id) fail(`${f}: timeline card ${i + 1} ("${r.title}") has no id for its Roles index entry to link to`);
    else if (e && (e.id !== r.id || e.title !== r.title || e.org !== r.org)) fail(`${f}: Roles index entry ${i + 1} is "${e.title}", "${e.org}" (#${e.id}) but card ${i + 1} is "${r.title}", "${r.org}" (#${r.id})`);
  });
}

// 6. No invisible characters typed in raw: written as escapes, they can be seen
// in the source (and a tool that tidies whitespace can't turn them into spaces)
const INVISIBLE = /[\u00a0\u00ad\u200b-\u200d\u2007\u2011\u202f\u2060\ufeff]/;
const sources = [
  ...['js', 'css', 'partials', 'tools'].flatMap(dir => readdirSync(join(ROOT, dir)).filter(n => /\.(js|mjs|css|html)$/.test(n)).map(n => `${dir}/${n}`)),
  ...pages,
];
for (const f of sources) {
  read(f).split(/\r?\n/).forEach((line, i) => {
    const m = line.match(INVISIBLE);
    if (!m) return;
    const hex = m[0].codePointAt(0).toString(16).padStart(4, '0');
    fail(`${f}:${i + 1}: a raw U+${hex.toUpperCase()} (invisible in the source): write it as an escape (\\u${hex} in JS, \\${hex} in CSS, &#x${hex}; in HTML, or &nbsp; for a no-break space)`);
  });
}

function checkLocal(ref, where) {
  if (/^(https?:|mailto:|tel:|data:|\/\/|javascript:)/i.test(ref)) return;
  const [pathPart, frag] = ref.split('#');
  let target = pathPart.split('?')[0];
  // Root-relative ("/", "/about"): the site lives at the domain root
  if (target.startsWith('/')) target = target.slice(1) || './';
  if (target === '' ) target = where.endsWith('.html') ? where : '';
  else if (target === './' || target === '.') target = 'index.html';
  else if (!target.includes('.') && existsSync(join(ROOT, target + '.html'))) target += '.html';
  if (target && !existsSync(join(ROOT, decodeURI(target)))) { fail(`${where}: "${ref}" — file not found`); return; }
  if (frag && target.endsWith('.html') && html[target] && !idsOn(target).has(frag) && !slugs.has(frag)) {
    fail(`${where}: "${ref}" — no id or pop-up slug "${frag}"`);
  }
}

if (errors.length) {
  console.error(errors.map(e => '✗ ' + e).join('\n'));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages, ${Object.keys(DATA).length} pop-ups: every reference resolves.`);
