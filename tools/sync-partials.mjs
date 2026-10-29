#!/usr/bin/env node
/* ============================================================
   SYNC PARTIALS — copies the shared blocks in partials/ into every
   page, so the nav, footer, <head> tags and scripts are edited once.

     node tools/sync-partials.mjs           update the pages
     node tools/sync-partials.mjs --check   only report; exits 1 if a
                                            page is out of date (the
                                            deploy runs this)

   Each page marks where a block goes:
     <!-- partial:footer -->  …filled in here…  <!-- /partial:footer -->
   In partials/head.html, {{title}}, {{description}} and {{url}} come
   from the page's own <title>, <meta name="description"> and file
   name. In partials/top.html, the nav link to the current page gets
   class="active" aria-current="page".
   404.html is the page GitHub Pages shows at any missing address, so
   its {{url}} (canonical, og:url) is the site root rather than /404,
   and no nav link is marked. It carries <base href="/"> so the
   partials' relative paths resolve at any depth (tools/check.mjs
   checks that), and its skip link targets "404#main", not "#main"
   (which the base would send to the home page).
   Plain Node, no dependencies. The published site stays plain HTML.
   ============================================================ */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://hemrajpatel.me/';
const PARTS = ['head', 'top', 'footer', 'scripts'];
const checkOnly = process.argv.includes('--check');

const lf = s => s.replace(/\r\n/g, '\n');
const parts = Object.fromEntries(PARTS.map(name =>
  [name, lf(readFileSync(join(ROOT, 'partials', name + '.html'), 'utf8')).trimEnd()]));

const stale = [];
for (const file of readdirSync(ROOT).filter(f => f.endsWith('.html')).sort()) {
  const raw = readFileSync(join(ROOT, file), 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const html = lf(raw);
  const page = file.replace(/\.html$/, '');
  const isRoot = page === 'index' || page === '404';
  const field = (rx, what) => {
    const m = html.match(rx);
    if (!m) throw new Error(`${file}: no ${what} found`);
    return m[1];
  };
  const vars = {
    title: field(/<title>([^<]*)<\/title>/, '<title>'),
    description: field(/<meta name="description" content="([^"]*)">/, '<meta name="description">'),
    url: SITE_URL + (isRoot ? '' : page)
  };
  const navHref = page === 'index' ? './' : page === '404' ? null : page;

  let out = html;
  for (const name of PARTS) {
    const rx = new RegExp(`([ \\t]*)<!-- partial:${name} -->[\\s\\S]*?<!-- /partial:${name} -->`);
    const m = out.match(rx);
    if (!m) throw new Error(`${file}: missing <!-- partial:${name} --> … <!-- /partial:${name} --> markers`);
    let body = parts[name].replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key]);
    if (name === 'top' && navHref) {
      body = body.replace(`<a href="${navHref}">`, `<a href="${navHref}" class="active" aria-current="page">`);
    }
    // Under 404.html's <base href="/">, "#main" would mean the home page's
    // main. "404#main" is this page's (GitHub Pages and serve.py serve
    // 404.html at /404), so the skip link works without scripts too; with
    // them, an inline script in 404.html points it at the current address.
    if (name === 'top' && page === '404') {
      const skip = '<a class="skip-link" href="#main">';
      if (!body.includes(skip)) throw new Error(`partials/top.html: no ${skip} for 404.html to retarget`);
      body = body.replace(skip, '<a class="skip-link" href="404#main">');
    }
    const indent = m[1];
    const block = [`<!-- partial:${name} -->`, ...body.split('\n'), `<!-- /partial:${name} -->`]
      .map(line => (line ? indent + line : line)).join('\n');
    out = out.replace(rx, () => block);
  }

  if (out !== html) {
    stale.push(file);
    if (!checkOnly) writeFileSync(join(ROOT, file), out.replace(/\n/g, eol));
  }
}

if (checkOnly && stale.length) {
  console.error(`Out of date with partials/: ${stale.join(', ')}\nRun: node tools/sync-partials.mjs`);
  process.exit(1);
}
console.log(stale.length ? `Updated: ${stale.join(', ')}` : 'All pages match partials/.');
