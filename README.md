# hemrajpatel.me

Portfolio of Hemraj Patel, Security Analyst & GRC. Live at **https://hemrajpatel.me**.

Plain HTML, CSS and JavaScript with no build step. GitHub Pages deploys every push to `main`.

## Folder map

```
index.html  about.html  experience.html     the six pages
projects.html  blog.html  contact.html
404.html               shown by GitHub Pages at any missing address; sends
                       a near-miss of a real page (/Projects, /projects/)
                       to that page
DESIGN.md              the design system as built: tokens, components,
                       motion, accessibility rules, known gaps
DESIGN-notes.md        how some of its values were arrived at and measured
                       (history, not rules: re-measure before relying on it)

partials/              blocks every page shares — edit here, then sync
  head.html            <head> tags: social preview, icon, fonts, stylesheets,
                       the inline script (.js, intro, Still water, nav fall-back,
                       hover prefetch)
  top.html             skip link, intro loader, ocean canvas, navigation bar
                       (with the Still water button)
  footer.html          footer
  scripts.html         scripts every page loads

css/
  style.css            design tokens (:root) and every page component
  ui.css               cursor, "View details →", pop-ups, thank-you box

js/
  config.js            site settings: email, contact-form endpoint
  core.js              every page: water colour by depth, skip link, navbar and phone menu,
                       Still water toggle, depth gauge, scroll reveals,
                       counters, card effects, window.HP
                       (incl. HP.inertOutside for overlays)
  ocean.js             every page: caustic light and sea creatures
                       (a still frame under Still water)
  cursor.js            every page, mouse only: bubble cursor
  modal-data.js        pop-up content: projects, roles, certificates, posts
  modals.js            pop-up system and shareable #links; on phones the
                       pop-up is a bottom sheet you can swipe down to close,
                       wider it grows out of the card that opened it
  trunk.js             home and experience pages: the timeline's rope of light; marks the role being read
  toast.js             home page only: first-visit tip
  contact-form.js      contact page only: sends the form (tidying a
                       pasted address); the Email card's Copy button

media/                 résumé, PDFs, slides, social preview image (og-image.png)
  blog/                post covers (athlete-journey.jpg is the owner's own photo)
  certs/               certificate images
  projects/            pop-up screenshots and diagrams; the three large
                       screenshots are WebP (llm-scan-requirements, swiper-ui,
                       swiper-pii-detected, with its email blurred), their
                       old PNGs deleted

tools/
  serve.py             local preview server (answers missing addresses
                       with 404.html, as Pages does)
  sync-partials.mjs    copies partials/ into the pages
  check.mjs            finds broken pop-up keys, slugs, links and files,
                       stat values that differ, images without a width and
                       height, a 404.html without its base, a pop-up card
                       without its no-script anchor, a timeline index
                       missing or out of step with its role cards
                       (/experience: count, order, id, title, employer; a
                       card without an id), a no-break space or other
                       invisible character typed in raw instead of as an
                       escape

.github/workflows/static.yml   deploy (runs both checks first)
```

## Preview locally

```bash
python tools/serve.py
```

Then open http://127.0.0.1:8765. The nav links have no `.html` (`/about`), the way GitHub Pages serves them, so a plain `python -m http.server` returns 404 for them; `serve.py` maps them the same way Pages does.

## Common edits

**Look and behaviour.** `DESIGN.md` describes the design system as it is built: the tokens, every component's sizes, colours and states, motion and reduced-motion rules, the accessibility contract, the review suggestions the owner declined, and the known gaps. Read it before changing how something looks or moves, and update it in the same commit. It holds the rules and their reasons; history and measurements (how the spacing scale was folded, the blog covers' brightness) go in `DESIGN-notes.md`.

**Nav, footer, social tags or the scripts list.** Edit the file in `partials/`, then run:

```bash
node tools/sync-partials.mjs
```

The script marks the current page's nav link, and fills each page's social tags from its own `<title>` and `<meta name="description">`. To change a page's title or description, edit those two tags in the page and run the sync.

**Add a pop-up (project, role, certificate, post).**
1. Add an entry to `js/modal-data.js`. The key's prefix decides which page a shared link opens on: `project-`/`research-` → projects, `exp-`/`cert-` → experience, `blog-` → blog, `athletics-` → about. A new prefix needs a line in `PAGE_OF` in `js/modals.js`.
   Fields: `slug` (the link: `hemrajpatel.me/projects#llm-packageguard`), `kicker`, `title`, `sub`, optional `img` + `imgW`/`imgH` + `imgAlt` (what the picture is, with the words in it, not the post's topic again: a certificate's programme and date, a figure's caption), `sections` (`{ h, p: [...], li: [...], imgs: [{ src, w, h, alt, cap }] }`; a figure's `alt` says what it shows, not what the caption already says: a diagram's steps and labels in words, a screenshot's result, as the project pop-ups do), `tags`, `links` (`{ label, href }`, plus `download: true` for a file to save rather than open; shown as pills right under the sub line), optional `gold: true` for athletics.
   Give every image its real pixel size (`imgW`/`imgH`, `w`/`h`) so its space is kept while it loads; `node tools/check.mjs` fails without it (it checks every `<img>` in the pages for `width` and `height` too). Screenshots go in as WebP (quality ≈82, at most 1350px wide: twice the pop-up's column), e.g. with Pillow: `Image.open('x.png').convert('RGB').save('x.webp', quality=82, method=6)`. `p` and `li` text is HTML, so `&nbsp;` works there (`SOC&nbsp;2`), also before every " — " in running prose (`'… a day&nbsp;— forged …'`), so no line of a paragraph or bullet starts with a dash, and a name with a hyphen stays whole in `<span class="nowrap">GPT-4</span>`; `kicker`, `title`, `sub` and `tags` are plain text, so write a no-break space as `\u00a0`. Use it before every " — " and " · " in those, and inside a place name that ends a line (`'Security Engineer\u00a0— SPAN …'`, `'… Full-time\u00a0· New York,\u00a0NY'`), so no line starts with a dash or a dot and "NY" is never left alone. In `sub` those separators also mark its parts: `modals.js` splits the sub after each `\u00a0· ` and `\u00a0— ` and keeps each part whole on a line (a date range, "Full-time", a place, "NYU Osiris Lab, 2024–2026"), so write them exactly that way. Never type a no-break space in raw, in the data or in the code: it looks like a plain space, so an edit could turn it into one unseen, and `node tools/check.mjs` fails on one. Dates are written as on the cards, with a short month and a no-break space (`'Jul\u00a02026\u00a0– Present'`, `'Jan\u00a02026'`, not "January 2026"). A project's kicker is also its card label on `projects.html` and `index.html`, written there with `&nbsp;—`: keep the three the same.
2. Add a card with `data-modal="your-key"` to the page. On the pop-up's share page (the one its prefix names), the card's first child is `<noscript><span id="your-slug"></span></noscript>`: without JavaScript the card's link can't open the pop-up, so it lands on the card instead. Inside `<noscript>` the anchor exists only when scripts are off; a plain `id` equal to a slug would make the browser scroll to the card and drop focus from the pop-up on a shared link, so `node tools/check.mjs` fails on one, and on a share page without its anchors. The card's "View details →" is `<span class="card-more" aria-hidden="true">` (the title link carries the name). Its title link can be a short name made from words in the full title (the projects card says "Neuraflix", the pop-up "Neuraflix — Movie Recommendation System"), so it stays within two lines from 360 px wide (on a 320 px phone a long one, such as "Adversarial ML & LLM Supply Chain Security", can take three); the pop-up always shows `title` in full. A blog cover that is white or mostly light gets `cover-veil` on its `.blog-card-media` (a water-coloured veil, so it doesn't outshine the other covers), and `cover-top` if its readable part is at the top of the image. `cover-top` also makes the veil lighter (0.3 instead of 0.4), because the Zero Trust table's top is a coloured header band, darker than a white cover; a new cover's mean brightness should land near the athlete photo's, about 110–160 of 255.
3. Run `node tools/check.mjs`.

**Add, change, move or remove a role (the timeline).** A role is a `.timeline-item` card inside `<div class="timeline">` on `experience.html` (all of them) and, for the three most recent, on `index.html`, plus its pop-up (above).
1. On `experience.html` give the card an id of its own, as the others have: `<div class="timeline-item reveal" id="role-employer" data-modal="exp-…">`. Every role card there needs one: the check counts each `.timeline-item`, and fails on one without an id. It reads a tag's attributes by name, so the order they are written in doesn't matter. The id must not be the pop-up's slug (the check fails on an `id` equal to a slug; the `role-` prefix keeps them apart). The home page's cards need no id: there is no index there.
2. On `experience.html` the index above the cards (`<nav class="trunk-index">`) needs one entry per card, in the same order: `<li><a href="#role-employer">Title <span class="trunk-index-org">Employer</span></a></li>`. The title is the card's title link, word for word; the employer is the first part of the card's org line (up to its first `&nbsp;&middot;`), word for word too. Renaming, moving or removing a card means the same change to its entry. The card's address, `hemrajpatel.me/experience#role-employer`, can be shared: it lands the card on the reading line, marked as the role being read.
3. Nothing else is numbered or coloured by hand. A card's number, its colour (`--role-1` to `--role-6` in `:root`, starting again after six) and its dot follow its place in the list, on the card and in the index alike, and `js/trunk.js` measures the cards from the page as it draws the line that joins them. A role keeps one colour on both pages only while the home page's three are /experience's first three, in order.
4. Run `node tools/check.mjs`: it fails when the index and the cards differ in count, order, id, title or employer, when a card has no id, and when the page's timeline is `.trunk-indexed` but its `<nav class="trunk-index">` is missing or can't be read.

**Email or contact-form endpoint.** `js/config.js`. The Copy button on the contact page's Email card copies the `email` set there. The email also appears as plain text in `partials/footer.html`, `contact.html` (twice: the Email card and the email line shown when the form can't run), the home page's closing section and the "Hello there" post in `js/modal-data.js` (a mailto link there, in its text and its `href`).

**"By the numbers" on the home page.** Each figure is written twice: in `data-target` + `data-suffix` (what the counter counts up to) and as the text inside (what shows without JavaScript, under reduced motion and on a home page opened again in the same visit, since the counters count once per visit, and what screen readers hear). Change both; `node tools/check.mjs` fails if they differ.

**Colours and fonts.** The `:root` block at the top of `css/style.css` (`DESIGN.md` says what each token is for; its appendix is a copy of the block, so change both). The timeline's six role colours are there too (`--role-1` to `--role-6`, by position; the first is the aqua, and gold stays out of them). The Google Fonts link is in `partials/head.html` and asks only for the weights in use (Fraunces 300–500 and italic 300, Instrument Sans 400–600 and italic 400, JetBrains Mono 400): a new weight or italic needs adding there. A second link beside it asks for just the arrows → and ↗ (`text=`), which Google's latin subsets leave out; a new arrow or symbol in UI copy goes into its `text=` list. Until the fonts arrive, Georgia and Arial stand in, resized to the web fonts' widths and metrics (the `Fraunces Fallback` and `Instrument Sans Fallback` faces at the top of `style.css`), so the page doesn't move when they swap in; a new display or body font needs those measured again (`DESIGN-notes.md` › Fallback fonts). The water colours at each depth are the `ZONES` table in `js/core.js`; its first row must match `--bg-top` in `:root` and the `theme-color` in `partials/head.html` (`#134563`). That `theme-color` is only the first paint's: `core.js` rewrites it as the water darkens, so the browser's own bar (Chrome on Android) matches the page at every depth, and, while a pop-up, the phone sheet or the thank-you box is open, to what the scrim makes of that water.

## Before pushing

```bash
node tools/sync-partials.mjs --check
node tools/check.mjs
```

The deploy runs both and stops if either fails, so a page that wasn't synced or a broken link never goes live.

## How the scripts fit together

They are classic scripts (not modules), loaded in order at the end of `<body>`. `config.js` sets `window.SITE`; `core.js` sets `window.HP` (`reducedMotion`, `isTouch`, `depth`, `scrollDepth`, `isStill`), which `ocean.js`, `cursor.js`, `toast.js` and `contact-form.js` read. `reducedMotion` is a getter that gives the setting as it is now: the site follows Reduce Motion live, so the scripts that move things also listen for its change (see `DESIGN.md` › Reduced motion). Each script runs on `DOMContentLoaded`, so keep `config.js` and `core.js` first. The one exception is the navbar: `core.js` wires the phone menu and the Still water button as soon as it runs (the navbar is already parsed by then), so a slow script after it can't hold them back. `trunk.js` is written into `index.html` and `experience.html` themselves, after the shared scripts (as `toast.js` is on the home page), not into `partials/scripts.html`. It runs as soon as it loads, does nothing if `window.HP` is missing, reads `HP.reducedMotion` (until `core.js` has set it, on `DOMContentLoaded`, the reduced-motion media query itself) and listens for `hp:still`.

`core.js` also sets `HP.inertOutside(el, …)`, at the top of the file rather than on `DOMContentLoaded`. It makes everything on the page except the elements it is given (and their ancestors) `inert`, so Tab, clicks and screen readers stay inside an open overlay, and returns a function that undoes exactly that call. The phone menu (`core.js`), the pop-ups (`modals.js`) and the contact thank-you box (`contact-form.js`) call it when they open, and call the undo before moving focus back to the page, because an inert element can't take focus. Each of the three also adds a history entry as it opens, so Back closes it rather than leaving the page: a pop-up its `#slug`, the menu and the thank-you box an entry at the same address (`history.state` `{ menu: 1 }`, `{ thanks: 1 }`); closed any other way, each steps off its entry (`history.back()`). `modals.js` and `contact-form.js` fall back to doing nothing if it is missing, so on a page without `core.js` their overlays still open, only without the inert page behind them. `core.js` also sets `HP.closeMenu()`, which `modals.js` calls before a pop-up shows, so a pop-up reached by Forward or an edited address while the phone menu is open isn't left inside the menu's inert page.

The inline script in `partials/head.html` also adds `dived` (the intro loader has already played this visit, or the address carries a shared `#link`, so it is skipped, and the hero plays its short entrance, 0.6 s, instead of the first page's), `surfaced` (the intro has lifted: 0.5 s after it first shows, or at once on any tap, key, wheel or touch; timed there so scripts that arrive late can't keep it up, and `style.css` holds the hero's entrance, and any fade-in block already in view, until then; the click of a tap that lifts it is swallowed, so it never lands on what was under the loader) and `data-still` (the visitor turned on Still water, the wave button in the navbar, remembered in `localStorage` as `hp-still`). Still water stops the ocean on a still frame (`ocean.js`), the marquee and the "Descend" line (`style.css`), the timeline's trunk, which then hangs straight (`trunk.js`), and the first-visit tip (`toast.js`); scripts hear about a change through the `hp:still` event. The ocean and the trunk also pause while a pop-up is open, and the trunk while the phone menu is. Last, in Chromium browsers, it adds a Speculation Rules set: a link to another page of the site that the pointer rests on or presses has that page's HTML prefetched (never prerendered, so no script of it runs until it is opened), leaving out `/media/` files, new-tab and download links, pop-up cards and the current page (`DESIGN.md` › Navigation).

The site still works without JavaScript. The inline script in `partials/head.html` adds `js` to `<html>`, and only then does `style.css` hide the intro loader and the fade-in blocks; `core.js` adds `js-ready` once the fade-ins are wired up. If a script is blocked or breaks before that, a CSS fail-safe shows everything after 3 seconds. The phone menu button and the Still water button show only once `core.js` has wired them up (it adds `nav-ready` to `<html>` as it runs), so a failed `core.js` leaves no dead button; without JavaScript the phone nav shows its links as a row under the wordmark instead, and so it does if `core.js` hasn't wired the nav 3 seconds in (the inline script then adds `nav-late`). In both cases the navbar, which can't turn solid without `core.js`, sits at the top of the page and scrolls away with it rather than staying fixed over the text. Without JavaScript the card links still go somewhere: each lands on its card through a no-script anchor (see "Add a pop-up"; with scripts on but `modals.js` blocked or broken, a card's link reaches the card's page but not the card itself, and so it does when `modal-data.js` is blocked or broken: `modals.js` then has no entry to open and lets the link go rather than cancel it). Without JavaScript the timeline's role cards keep a plain rail through their dots in place of the trunk (the same rail shows after 3 seconds if `trunk.js`, or the `core.js` it needs, is blocked or breaks before the trunk starts), and the entries of /experience's index of roles are plain links to their cards (`#role-…`), as they are with it. The contact form shows only once `contact-form.js` has wired it up (it adds `form-ready` to `<html>`); until then (no JavaScript, or that script or `config.js` blocked or broken) an email line, `.form-fallback` in `contact.html`, stands in its place, so the form can never post natively to nowhere. `contact-form.js` also adds the Email card's Copy button, before and apart from the form (it works if the form can't); without JavaScript there is no button, and the card's mailto link is all there is, as before.

`404.html` is built like the other pages, with one difference: `<base href="/">` right after `<meta charset>`, because GitHub Pages serves it at whatever missing address was asked for (`/a/b/c`), and the partials' relative links would break one folder down. `tools/check.mjs` checks the base and the `noindex` tag; `tools/sync-partials.mjs` points its canonical and `og:url` at the site root and writes its skip link as `404#main` (under the base, `#main` would be the home page's; an inline script at the end of `404.html` points it at the current address when scripts run); `tools/serve.py` serves it for missing addresses, as Pages does. An inline script right after the base sends an address that plainly means one page (any case, a trailing slash, `.html`, `/index` or trailing punctuation: `/Projects`, `/projects/`, `/contact.`) to it with `location.replace` before anything paints, keeping its `?query` and `#pop-up`; it lists the six pages, so a new page goes into that list too (`DESIGN.md` › 404 page). `serve.py` on Windows ignores case, so `/Projects` never reaches it locally.

The contact form posts to a Google Apps Script that adds a row to a private sheet and emails an alert. Analytics are GoatCounter (no cookies).
