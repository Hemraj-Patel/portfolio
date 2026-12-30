/* ============================================================
   POP-UPS (every page with [data-modal] cards) — renders the
   entries in js/modal-data.js and gives each its own #slug link.
   ============================================================ */

document.addEventListener('DOMContentLoaded', initModals);

/* ==============================================================
   MODAL SYSTEM — opens a detail pop-up for any [data-modal] card
   ============================================================== */
function initModals() {
  const DATA = window.MODAL_DATA || {};
  const has = key => Object.prototype.hasOwnProperty.call(DATA, key);

  /* ---- Shareable links ----
     Every pop-up has its own address: opening one adds its #slug to the
     URL (as a history entry, so Back closes it), and a link such as
     /projects#llm-packageguard opens straight into that pop-up. */
  const slugOf = key => DATA[key].slug || key;
  const keyBySlug = Object.create(null);
  Object.keys(DATA).forEach(key => { keyBySlug[key] = key; keyBySlug[slugOf(key)] = key; });
  const keyFromHash = () => keyBySlug[location.hash.slice(1)];
  // The page each kind of pop-up lives on, so a shared link lands in context
  const PAGE_OF = { project: 'projects', research: 'projects', exp: 'experience', cert: 'experience', blog: 'blog', athletics: 'about' };
  // The page is resolved like any relative link, against the document's base:
  // the page's own folder, or the site root on 404.html (<base href="/">),
  // which is served at any missing address, however deep
  function shareUrl(key) {
    const page = PAGE_OF[key.split('-')[0]];
    if (page === undefined) return location.origin + location.pathname + '#' + slugOf(key);
    return new URL(page + '#' + slugOf(key), document.baseURI).href;
  }
  // The share button holds all its icons from the start and shows one by
  // class (.is-native, .is-copied, ui.css), as the menu button does:
  // replacing its children would pull the svg out from under a finger that
  // is dragging the phone sheet by it, and the rest of that touch would
  // never reach the panel (the sheet stuck part-way, later swipes ignored).
  // The chain link is "copy the link"; where the button opens the system
  // share sheet instead (nameShare, below) it shows the share sheet's own
  // glyph, a box with an arrow out of its top.
  const LINK_ICON = '<svg class="share-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  const SHARE_ICON = '<svg class="share-native" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M8.5 9.5H7a2 2 0 0 0-2 2V20a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8.5a2 2 0 0 0-2-2h-1.5"/><path d="M12 15V2.5M8 6.5l4-4 4 4"/></svg>';
  // The close mark, drawn as the other icons are (the navbar menu's ✕), not
  // a text glyph: no font the site loads has one, so a system font drew it
  // (ui.css sizes it with the share icon)
  const CLOSE_ICON = '<svg class="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const CHECK_ICON = '<svg class="share-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M20 6 9 17l-5-5"/></svg>';

  // Build the modal shell once. The panel scrolls (and takes focus on
  // open, so arrow keys and Page Down scroll it); the share and close
  // buttons sit in .modal-bar, a sticky strip at its top, so they never
  // scroll away and still come first in the Tab order.
  // "Link copied" is said twice: the pill is what sighted visitors see
  // (hidden from screen readers), and .modal-share-status is the live
  // region screen readers hear, emptied again once the pill has gone.
  // .modal-grab is the phone sheet's grab handle (decorative; see the
  // swipe below), shown only up to 37.5em (ui.css).
  // The title is an <h2> and the section heads <h3>s: while it is open
  // the page behind is inert, so the pop-up is all a screen reader can
  // reach, and its outline starts at the top, as the page's does (h1 is
  // the page's own title).
  // The link row (GitHub, a credential, a report or slides) sits right
  // under the title and sub line, before the cover and the write-up, so
  // the visitor's next step is on the first view, not a few screens down.
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.innerHTML =
    '<div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
    '  <div class="modal-bar">' +
    '    <span class="modal-grab" aria-hidden="true"></span>' +
    '    <span class="modal-share-note" aria-hidden="true">Link copied</span>' +
    '    <span class="modal-share-status visually-hidden" role="status" aria-live="polite"></span>' +
    '    <button class="modal-share" type="button" aria-label="Copy a link to this pop-up" title="Copy link">' + LINK_ICON + SHARE_ICON + CHECK_ICON + '</button>' +
    '    <button class="modal-close" type="button" aria-label="Close details">' + CLOSE_ICON + '</button>' +
    '  </div>' +
    '  <div class="modal-content">' +
    '    <div class="modal-kicker"></div>' +
    '    <h2 class="modal-title" id="modal-title"></h2>' +
    '    <div class="modal-sub"></div>' +
    '    <div class="modal-links"></div>' +
    '    <div class="modal-media"></div>' +
    '    <div class="modal-body"></div>' +
    '    <div class="modal-tags"></div>' +
    '  </div>' +
    '</div>';
  document.body.appendChild(backdrop);

  const panel = backdrop.querySelector('.modal-panel');
  const bar = backdrop.querySelector('.modal-bar');
  const closeBtn = backdrop.querySelector('.modal-close');
  const shareBtn = backdrop.querySelector('.modal-share');
  const shareNote = backdrop.querySelector('.modal-share-note');
  const shareStatus = backdrop.querySelector('.modal-share-status');
  const elKicker = backdrop.querySelector('.modal-kicker');
  const elTitle = backdrop.querySelector('.modal-title');
  const elSub = backdrop.querySelector('.modal-sub');
  const elMedia = backdrop.querySelector('.modal-media');
  const elBody = backdrop.querySelector('.modal-body');
  const elTags = backdrop.querySelector('.modal-tags');
  const elLinks = backdrop.querySelector('.modal-links');
  const baseTitle = document.title;
  let openKey = null;
  let returnTo = null;      // gets focus back when the pop-up closes
  let releasePage = null;   // undoes the inert page behind the pop-up
  let settle = null;        // { el, y, t }: focus and scroll to keep after a Back step (see holdFocus)
  let noteTimer, statusTimer;
  // the phone sheet's swipe (see "Phone sheet: swipe down to close")
  let sheetY = 0;           // the sheet's offset from its rest, px (+ is down)
  let sheetV = 0;           // its speed while the script moves it, px/ms (+ is down)
  let sheetH = 1;           // its height, read as a drag starts
  let grip = null;          // the touch being followed
  let animId = 0;           // the frame of the sheet's running motion, or 0
  let swipedShut = false;   // hide() is closing a sheet a swipe slid out
  let sheetTimer;
  let quietUntil = 0;       // swallow the click a drag's touch would make
  let openedAt = -Infinity; // when the pop-up last opened (see the backdrop's click)
  const inertOutside = (window.HP && window.HP.inertOutside) || (() => () => {});

  // The control that opens a pop-up on this page: the card's title link,
  // or the element itself when it is a link or button
  function openerFor(key) {
    const el = document.querySelector('[data-modal="' + key + '"]');
    return el && (el.matches('a[href], button') ? el : el.querySelector('.card-link'));
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // An image's real size, so its space is reserved before it loads (no jump)
  const size = (w, h) => (w && h ? ' width="' + w + '" height="' + h + '"' : '');

  function render(entry) {
    elKicker.textContent = entry.kicker || '';
    // gold is the athletics colour: only the athletics pop-up wears it
    panel.classList.toggle('is-gold', !!entry.gold);
    elTitle.textContent = entry.title || '';
    // The sub-line's parts ("Oct 2026 – Present", "Full-time", "New York, NY",
    // "NYU Osiris Lab, 2024–2026") each stay whole, as on the pages' org lines:
    // one span per part (ui.css), split after each "\u00a0· " or "\u00a0— " (the
    // no-break space before the separator, as modal-data.js writes it), so the
    // separator ends the part before it and a line never starts with one. A sub
    // with no separator stays plain text and wraps as usual.
    const parts = (entry.sub || '').replace(/\u00a0([·—]) /g, '\u00a0$1\n').split('\n');
    elSub.textContent = '';
    parts.forEach((part, i) => {
      if (i) elSub.append(' ');
      if (parts.length < 2) { elSub.append(part); return; }
      const span = document.createElement('span');
      span.textContent = part;
      elSub.append(span);
    });
    elSub.style.display = entry.sub ? '' : 'none';

    // the cover comes right after the header (kicker, title, sub and the
    // link row): load it now
    elMedia.innerHTML = entry.img
      ? '<img src="' + entry.img + '"' + size(entry.imgW, entry.imgH) + ' alt="' + esc(entry.imgAlt || entry.title || '') + '">'
      : '';
    elMedia.style.display = entry.img ? '' : 'none';

    let html = '';
    (entry.sections || []).forEach(sec => {
      if (sec.h) html += '<h3>' + esc(sec.h) + '</h3>';
      (sec.p || []).forEach(p => { html += '<p>' + p + '</p>'; });
      if (sec.li && sec.li.length) {
        html += '<ul>' + sec.li.map(li => '<li>' + li + '</li>').join('') + '</ul>';
      }
      // inline figures inside the write-up (further down: loaded as they near view),
      // each with an optional caption
      (sec.imgs || []).forEach(im => {
        html += '<figure class="modal-fig"><img src="' + im.src + '"' + size(im.w, im.h) + ' alt="' + esc(im.alt || '') + '" loading="lazy" decoding="async">' +
          (im.cap ? '<figcaption>' + esc(im.cap) + '</figcaption>' : '') + '</figure>';
      });
    });
    elBody.innerHTML = html;

    elTags.innerHTML = (entry.tags || []).map(t => '<span class="tag tag-raised">' + esc(t) + '</span>').join('');
    elTags.style.display = (entry.tags || []).length ? '' : 'none';

    // { download: true } saves the file (↓); every other link opens in a new
    // tab (↗, which screen readers hear as "opens in a new tab")
    elLinks.innerHTML = (entry.links || [])
      .map(l => l.download
        ? '<a href="' + l.href + '" download>' + esc(l.label) + ' <span aria-hidden="true">&#8595;</span></a>'
        : '<a href="' + l.href + '" target="_blank" rel="noopener">' + esc(l.label) + ' <span aria-hidden="true">&#8599;</span>' +
          '<span class="visually-hidden"> (opens in a new tab)</span></a>')
      .join('');
    elLinks.style.display = (entry.links || []).length ? '' : 'none';
  }

  // The pill fades, the icon returns and the live region is emptied, so
  // no stale "Link copied" is left for a screen reader to find later
  function resetShare() {
    window.clearTimeout(noteTimer);
    window.clearTimeout(statusTimer);
    shareNote.classList.remove('show');
    shareStatus.textContent = '';
    shareBtn.classList.remove('is-copied');
  }

  // Once the panel has scrolled, the bar gets a backing (ui.css), so text
  // passes under a clean strip instead of between the round buttons
  panel.addEventListener('scroll', () => {
    panel.classList.toggle('is-scrolled', panel.scrollTop > 0);
  }, { passive: true });

  // Wider than a phone, a pop-up opened from a card grows out of that card
  // and shrinks back into it (ui.css, .from-card): its transform-origin is
  // the card's centre, measured from where the panel sits when open
  // (offsetLeft/Top ignore transforms). Without a card (a shared link,
  // Back/Forward) or on a phone (sheetQuery, the swipe below) it keeps the
  // usual rise or sheet, untouched. The switch itself isn't animated: the
  // panel jumps to its starting point (transition off, style flushed), so
  // the open transition starts there. Reopened while it is still shrinking
  // or fading out (within the close's 0.25 s), it turns round from where
  // it is on screen, as a close in mid-grow does: from the same card the
  // running transition simply reverses; from another card (or none) its
  // current scale, place and opacity are carried over to the new origin,
  // and it grows from there.
  const pxPair = s => String(s).split(' ').map(parseFloat);
  function aimAt(card) {
    const on = !!card && !sheetQuery.matches;
    if (!on && !panel.classList.contains('from-card')) return;
    let origin = '';
    if (on) {
      // the card's centre, kept on screen (a card half scrolled out of view)
      const c = card.getBoundingClientRect();
      const x = Math.min(Math.max(c.left + c.width / 2, 0), window.innerWidth);
      const y = Math.min(Math.max(c.top + c.height / 2, 0), window.innerHeight);
      origin = Math.round(x - panel.offsetLeft) + 'px ' + Math.round(y - panel.offsetTop) + 'px';
    }
    const was = getComputedStyle(panel);
    const midClose = !backdrop.classList.contains('open') && parseFloat(was.opacity) > 0.01;
    let carry = null;
    if (midClose) {
      if (on && panel.classList.contains('from-card') && panel.style.transformOrigin) {
        const a = pxPair(panel.style.transformOrigin), b = pxPair(origin);
        if (Math.abs(a[0] - b[0]) <= 2 && Math.abs(a[1] - b[1]) <= 2) return;   // the same card: let it reverse
      }
      // (read now: `was` is live, and changes with the switch below)
      const t = was.transform;
      carry = {
        m: !t || t === 'none' ? 'none' : window.DOMMatrixReadOnly ? new DOMMatrixReadOnly(t) : null,
        from: pxPair(was.transformOrigin),
        opacity: was.opacity,
      };
    }
    const inline = panel.style.transition;
    panel.style.transition = 'none';
    panel.classList.toggle('from-card', on);
    panel.style.transformOrigin = origin;
    if (carry && carry.m === 'none') panel.style.transform = 'none';
    else if (carry && carry.m) {
      // The same picture about the new origin: p → O + L(p − O) + t keeps
      // every point where it is if t' = t + d − L·d, d = old O − new O
      const m = carry.m, to = pxPair(getComputedStyle(panel).transformOrigin);
      const dx = carry.from[0] - to[0], dy = carry.from[1] - to[1];
      const e = m.e + dx - (m.a * dx + m.c * dy), f = m.f + dy - (m.b * dx + m.d * dy);
      panel.style.transform = 'matrix(' + [m.a, m.b, m.c, m.d, e, f].map(n => +n.toFixed(4)).join(', ') + ')';
    }
    if (carry) panel.style.opacity = carry.opacity;
    void panel.offsetWidth;
    // the open transition (show() adds .open next) starts from that point
    if (carry) { panel.style.transform = ''; panel.style.opacity = ''; }
    panel.style.transition = inline;
  }

  // Show / hide only; the address is handled by open, close and followAddress
  function show(key, opener) {
    const from = opener || openerFor(key);
    if (from || !openKey) returnTo = from || document.activeElement;
    settle = null;
    // a pop-up reached by Forward or an edited address while the phone menu
    // is open: close the menu first, so its inert page (which includes this
    // backdrop) is lifted before the pop-up makes the rest inert
    if (window.HP && window.HP.closeMenu) window.HP.closeMenu();
    restSheet();   // a sheet a swipe has just slid out comes back to rest first
    openKey = key;
    openedAt = performance.now();
    render(DATA[key]);
    resetShare();
    // one em dash per tab title: a title with its own (a role, Neuraflix)
    // takes " · " before the name ("IT Analyst — Luvansh · Hemraj Patel")
    const title = DATA[key].title;
    document.title = title + (title.indexOf('—') > -1 ? ' · Hemraj Patel' : ' — Hemraj Patel');
    // first, so the page is locked when the card is measured (it keeps its
    // scrollbar's room, scrollbar-gutter in style.css, so the card stays put;
    // where that isn't supported the scrollbar is already gone)
    document.body.classList.add('modal-open');
    // opened from a card: grow out of it (wider than a phone, ui.css)
    aimAt(opener ? opener.closest('[data-modal]') || opener : null);
    backdrop.classList.add('open');   // visible at once (ui.css), so focus can land
    backdrop.setAttribute('aria-hidden', 'false');
    // The page behind is out of reach (Tab, clicks, screen readers) until it closes
    if (!releasePage) releasePage = inertOutside(backdrop);
    panel.scrollTop = 0;
    panel.classList.remove('is-scrolled');
    panel.focus();
  }

  // Returns the element focus went back to (or null)
  function hide() {
    if (!openKey) return null;
    openKey = null;
    document.title = baseTitle;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    resetShare();
    releaseSheet();
    // Lift inert first: an inert element can't take focus
    if (releasePage) { releasePage(); releasePage = null; }
    const to = returnTo && returnTo.isConnected && returnTo.focus ? returnTo : null;
    if (to) to.focus();
    returnTo = null;
    return to;
  }

  // Stepping Back onto an address with a #fragment of its own (the skip
  // link's #main, a link to a section) makes the browser move focus to that
  // target, or drop it to <body>, and start scrolling there, right after the
  // pop-up has handed focus back to its card. Remember where focus and the
  // page belong; settleFocus puts them back once the step has landed.
  function holdFocus(el) {
    settle = el ? { el, y: window.scrollY, t: performance.now() } : null;
  }
  function settleFocus() {
    const s = settle;
    settle = null;
    // stale (no step followed within a second), a pop-up open again, or the card gone
    if (!s || openKey || !s.el.isConnected || performance.now() - s.t > 1000) return;
    if (document.activeElement !== s.el) s.el.focus({ preventScroll: true });
    // The browser's smooth scroll to the fragment starts a few frames later:
    // for half a second, keep the page where it was (an instant scroll also
    // ends a smooth one), unless the visitor scrolls, taps or types meanwhile
    let held = true;
    const release = () => { held = false; };
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    inputs.forEach(t => window.addEventListener(t, release, { capture: true, passive: true, once: true }));
    const until = performance.now() + 500;
    (function hold() {
      if (held && !openKey && performance.now() < until) {
        if (Math.abs(window.scrollY - s.y) > 1) window.scrollTo({ top: s.y, behavior: 'instant' });
        requestAnimationFrame(hold);
      } else inputs.forEach(t => window.removeEventListener(t, release, { capture: true }));
    })();
  }

  // From a card: show it, with its own history entry (#slug)
  function open(key, opener) {
    if (!has(key)) return;
    show(key, opener);
    const hash = '#' + slugOf(key);
    if (location.hash !== hash) history.pushState({ modal: key }, '', location.pathname + location.search + hash);
  }

  // From the X, the backdrop or Escape: step off the #slug entry too
  function close() {
    if (!openKey) return;
    const to = hide();
    if (history.state && history.state.modal) {
      holdFocus(to);
      history.back();
    } else history.replaceState(history.state, '', location.pathname + location.search);
  }

  // Back / Forward, or an address edited by hand. The browser fires
  // popstate, then (once it has moved focus to any #fragment) hashchange.
  function followAddress(e) {
    const key = keyFromHash();
    if (key && key !== openKey) show(key);
    else if (!key && openKey) holdFocus(hide());
    if (e.type === 'hashchange') settleFocus();
  }
  window.addEventListener('popstate', followAddress);
  window.addEventListener('hashchange', followAddress);

  // Share: phones get the native share sheet, everything else copies the
  // link. The button's name and icon say which of the two it does (the
  // share-sheet glyph or the chain link, .is-native; set again if the
  // pointer changes, e.g. a tablet docked to a keyboard and trackpad).
  const touchOnly = window.matchMedia('(hover: none) and (pointer: coarse)');
  const sharesNatively = () => !!navigator.share && touchOnly.matches;
  function nameShare() {
    const native = sharesNatively();
    shareBtn.setAttribute('aria-label', native ? 'Share a link to this pop-up' : 'Copy a link to this pop-up');
    shareBtn.title = native ? 'Share link' : 'Copy link';
    shareBtn.classList.toggle('is-native', native);
  }
  nameShare();
  if (touchOnly.addEventListener) touchOnly.addEventListener('change', nameShare);

  shareBtn.addEventListener('click', () => {
    if (!openKey) return;
    const url = shareUrl(openKey);
    if (sharesNatively()) {
      navigator.share({ title: document.title, url }).catch(() => {});
      return;
    }
    const copied = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject();
    copied.then(() => {
      // up to 700 px wide the pill sits just above the panel (ui.css): where its top is now
      backdrop.style.setProperty('--sheet-top', Math.round(panel.getBoundingClientRect().top) + 'px');
      shareNote.classList.add('show');
      shareBtn.classList.add('is-copied');
      // Empty the live region, then fill it a beat later: a fresh change,
      // so a second copy is announced again
      window.clearTimeout(statusTimer);
      shareStatus.textContent = '';
      statusTimer = window.setTimeout(() => { shareStatus.textContent = 'Link copied'; }, 100);
      window.clearTimeout(noteTimer);
      noteTimer = window.setTimeout(resetShare, 1800);
    }, () => window.prompt('Copy this link:', url));
  });

  // Open: any element carrying data-modal. Cards hold a real title link
  // (<a class="card-link" href="projects#slug">) stretched over the card,
  // so Enter and clicks reach it like any link.
  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-modal]');
    if (!trigger) return;
    // Let real external links inside a card behave normally
    if (e.target.closest('a[href^="http"], a[href^="mailto"]')) return;
    // ...and a card link opened in a new tab or window (Ctrl/Cmd/Shift-click;
    // middle-click never fires "click"), which lands on PAGE#slug
    if (e.target.closest('a[href]') && (e.ctrlKey || e.metaKey || e.shiftKey)) return;
    // ...and a card with no entry to show (js/modal-data.js blocked or
    // broken leaves none): its link goes to PAGE#slug, as without modals.js,
    // rather than being cancelled for a pop-up that can't open
    const key = trigger.getAttribute('data-modal');
    if (!has(key)) return;
    e.preventDefault();
    open(key, trigger.matches('a[href], button') ? trigger : trigger.querySelector('.card-link'));
  });

  // Close: X button, backdrop click, Escape.
  // A double-click on a card (a double tap on a phone) opens the pop-up
  // with its first click; its second lands wherever the panel isn't (yet):
  // the scrim beside the growing panel, above the rising sheet, or beside
  // the open panel. That click is part of the one that opened it, so it
  // doesn't close it: the second click of a double-click (e.detail > 1),
  // or any click within 0.4 s of opening, as the panel grows in. Its
  // mousedown would also take focus off the panel, so that is kept too.
  const echo = e => e.detail > 1 || performance.now() - openedAt < 400;
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('mousedown', e => { if (e.target === backdrop && echo(e)) e.preventDefault(); });
  backdrop.addEventListener('click', e => { if (e.target === backdrop && !echo(e)) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  /* ---- Phone sheet: swipe down to close ----
     Up to 37.5em the pop-up is a bottom sheet with a grab handle (ui.css).
     Dragging down on the handle or the sticky bar, or anywhere in the
     content while it is scrolled to its top (or has nothing to scroll),
     moves the sheet with the finger, 1:1; dragged up past its rest it
     follows less and less (a rubber-band). A scroll that brings the
     content back to its top hands over to the sheet as the finger goes on
     down, in the same touch. On release it closes if it went
     down more than a quarter of its height or was flicked down (not after
     a hand-over), unless the finger is pushing it back up as it lifts (the
     visitor has changed their mind): it carries on from where the finger left it, at the finger's
     speed, gathering speed until it is out of sight, and then close() runs
     as for ✕ (history, inert page and focus all the same). Otherwise it
     springs back, from there and at that speed. A finger can catch the sheet again
     during either, where it is, and so while it is still rising into place
     as it opens. Under reduced motion the sheet still
     follows the finger, then closes or goes back at once.
     Touch events, not pointer events: a pull at the top of the content has
     to stop the panel's own scrolling, which only a cancelable touchmove
     can do. */
  const sheetQuery = window.matchMedia('(max-width: 37.5em)');
  const calmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const SLOP = 8;           // px a touch moves before it counts as a drag, or not
  const SHUT_SHARE = 0.25;  // of the sheet's height: let go further down, it closes
  const FLICK = 0.5;        // px/ms: a release faster than this goes its own way
  const BACK = 0.05;        // px/ms: a finger moving up faster than this is taking the sheet back
  const DIRECTION_MS = 50;  // ms: the finger's last stretch, which says which way it is going
  const FALL = 0.018;       // px/ms²: how fast a closing sheet gathers speed
  const RESPONSE = 0.3;     // s: the spring back's response (Apple's sheet value)
  const STRETCH = 64;       // px: the most the rubber-band can ever give
  const BAND = 0.55;        // the rubber-band's constant (Apple's)
  const CLOSED_Y = 48;      // px: the closed sheet's offset (ui.css, translateY(48px))

  const touchIn = (list, id) => Array.prototype.find.call(list, t => t.identifier === id);
  // Past the rest: finger travel → sheet travel, its slope there, and back
  const rubber = d => (d * STRETCH * BAND) / (STRETCH + BAND * d);
  const rubberSlope = d => (STRETCH * STRETCH * BAND) / Math.pow(STRETCH + BAND * d, 2);
  const unrubber = r => (r * STRETCH) / (BAND * (STRETCH - Math.min(r, STRETCH - 1)));
  // where the finger's travel d (from the rest, + is down) puts the sheet
  const sheetAt = d => (d >= 0 ? d : -rubber(-d));

  function moveSheet(y) {
    sheetY = y;
    panel.style.transform = 'translate3d(0, ' + y.toFixed(1) + 'px, 0)';
    // the scrim thins as the sheet goes down (ui.css)
    backdrop.style.setProperty('--sheet-dim', Math.min(1, Math.max(0, 1 - y / sheetH)).toFixed(3));
  }

  function stopSheet() {
    if (animId) cancelAnimationFrame(animId);
    animId = 0;
  }

  // Calls step(dt in ms) every frame until it returns true, then done().
  // Time runs from `since` (the finger's release), so the first frame moves
  // the sheet as far as the time since then, wherever the frame falls.
  function animateSheet(step, done, since) {
    stopSheet();
    let last = since;
    const frame = now => {
      const dt = Math.min(64, Math.max(0, now - last));
      last = Math.max(last, now);
      if (step(dt)) { animId = 0; done(); } else animId = requestAnimationFrame(frame);
    };
    animId = requestAnimationFrame(frame);
  }

  // Where the sheet is on screen, px below its rest. While it rises into
  // place as it opens (its CSS transition) that isn't sheetY's 0 yet.
  function liveOffset() {
    const t = getComputedStyle(panel).transform;
    if (!t || t === 'none' || !window.DOMMatrixReadOnly) return 0;
    return new DOMMatrixReadOnly(t).m42;
  }

  // The script moves the sheet from here on: the panel's transform
  // transition is off (.is-dragging, ui.css). "Link copied" is placed
  // against the screen only while the panel has no transform, so a showing
  // pill goes (at once, ui.css).
  function holdSheet() {
    if (!backdrop.classList.contains('is-dragging')) {
      sheetH = panel.offsetHeight || 1;
      backdrop.classList.add('is-dragging');
    }
    if (shareNote.classList.contains('show')) resetShare();
  }

  // Back to rest without a movement: clear the offset while the transitions
  // are still off, then give the panel its own transitions back
  function restSheet() {
    window.clearTimeout(sheetTimer);
    stopSheet();
    grip = null;
    swipedShut = false;
    sheetY = 0;
    if (!backdrop.classList.contains('is-dragging')) return;
    panel.style.transform = '';
    backdrop.style.removeProperty('--sheet-dim');
    void panel.offsetHeight;   // commit that before the transitions return
    backdrop.classList.remove('is-dragging');
  }

  // From hide(). A sheet a swipe slid out stays below the screen while the
  // backdrop fades, then goes back to rest unseen. A sheet that was held or
  // moving when the pop-up closed another way (Escape, Back, a tap on the
  // scrim) fades out with the scrim as for ✕, and never turns back up the
  // screen: from no lower than the closed state (CLOSED_Y down) its own
  // transition takes it there, as ✕'s close does; from further down it
  // carries on down and out from where it is, at the speed it was going
  // down (none if it wasn't), gathering speed as a swipe's exit does, and
  // goes back to rest unseen. (The scrim keeps its thinned dim meanwhile.)
  function releaseSheet() {
    const g = grip;
    grip = null;
    window.clearTimeout(sheetTimer);
    if (swipedShut) {
      swipedShut = false;
      sheetTimer = window.setTimeout(restSheet, calmQuery.matches ? 0 : 450);
      return;
    }
    if (backdrop.classList.contains('is-dragging') && sheetY > CLOSED_Y && !calmQuery.matches) {
      const now = performance.now();
      const v = g && g.mode === 'drag' ? fingerSpeed(g, now) : animId ? sheetV : 0;
      let y = sheetY;
      let speed = Math.max(0, v);
      animateSheet(dt => {
        speed += FALL * dt;
        y += speed * dt;
        moveSheet(y);
        return y >= sheetH + 4;
      }, () => {}, now);
      sheetTimer = window.setTimeout(restSheet, 450);
      return;
    }
    stopSheet();
    sheetY = 0;
    if (!backdrop.classList.contains('is-dragging')) return;
    panel.style.transform = '';
    backdrop.style.removeProperty('--sheet-dim');
    backdrop.classList.remove('is-dragging');
  }

  // Back to rest on a damped spring, from where the sheet is, at v (px/ms),
  // from the time `since`. Damping 1 settles without overshoot; a release
  // that carried momentum gets a little bounce (0.8).
  function springBack(v, since) {
    if (calmQuery.matches) { restSheet(); return; }
    const w = 2 * Math.PI / RESPONSE;   // rad/s
    const damping = Math.abs(v) > 0.3 ? 0.8 : 1;
    let x = sheetY;
    let speed = v * 1000;               // px/s
    animateSheet(dt => {
      for (let left = dt / 1000; left > 0; left -= 0.004) {   // small steps keep it steady
        const h = Math.min(left, 0.004);
        speed += (-w * w * x - 2 * damping * w * speed) * h;
        x += speed * h;
      }
      const still = Math.abs(x) < 0.5 && Math.abs(speed) < 10;
      sheetV = speed / 1000;
      moveSheet(still ? 0 : x);
      return still;
    }, restSheet, since);
  }

  // Out: on from where the sheet is, at v (px/ms) from the time `since`,
  // gathering speed until it is out of sight; then the pop-up closes, as with ✕
  function slideOut(v, since) {
    const shut = () => { swipedShut = true; close(); };
    if (calmQuery.matches) { shut(); return; }
    let y = sheetY;
    let speed = v;
    animateSheet(dt => {
      speed += FALL * dt;
      y += speed * dt;
      sheetV = speed;
      moveSheet(y);
      return y >= sheetH + 4;
    }, shut, since);
  }

  panel.addEventListener('touchstart', e => {
    quietUntil = 0;
    // A grip whose touch the panel never heard end (its target left the
    // page mid-drag, or the end went elsewhere) would ignore every later
    // swipe: drop it, and if it was dragging, take the sheet over where it
    // was left. A touch that starts with the grip's id is a new one too
    // (Android reuses ids), not the old one carrying on.
    let stale = false;
    if (grip && (touchIn(e.changedTouches, grip.id) || !touchIn(e.touches, grip.id))) {
      stale = grip.mode === 'drag';
      grip = null;
    }
    if (grip || !openKey || !sheetQuery.matches || e.touches.length > 1) return;
    const t = e.changedTouches[0];
    const caught = !!animId || stale;   // springing back, sliding out or left part-way: caught where it is
    stopSheet();
    const inBar = t.clientY <= bar.getBoundingClientRect().bottom;
    const free = inBar || panel.scrollHeight <= panel.clientHeight + 1;
    grip = {
      id: t.identifier, x: t.clientX, y: t.clientY,
      free,   // the bar, or a sheet with nothing to scroll: every move is the sheet's
      // the content takes the drag only from its top; scrolled, it scrolls
      mode: caught ? 'drag' : (free || panel.scrollTop <= 0) ? 'wait' : 'scroll',
      // the finger's travel from the rest is from + clientY - at
      from: sheetY < 0 ? -unrubber(-sheetY) : sheetY,
      at: t.clientY,
      lastY: t.clientY,   // where the last move left it (which way it goes)
      trail: [{ t: e.timeStamp, y: t.clientY }],   // the finger, for its speed
    };
    if (caught) holdSheet();
  }, { passive: true });

  const track = (g, t, y) => {
    g.trail.push({ t, y });
    if (g.trail.length > 12) g.trail.shift();
  };

  panel.addEventListener('touchmove', e => {
    const g = grip;
    if (!g) return;
    const t = touchIn(e.touches, g.id);
    if (!t) return;
    const wasY = g.lastY;
    g.lastY = t.clientY;
    if (g.mode === 'scroll') {
      // The content has scrolled back to its top and the finger goes on
      // down: from here the sheet follows it, in the same gesture, as an
      // iOS sheet does (not after a sideways start: that is a pan)
      if (g.side || t.clientY <= wasY || panel.scrollTop > 0) return;
      g.mode = 'drag';
      g.handed = true;
      g.from = sheetY;
      // still rising into place as it opens: on from where it is on screen
      if (!backdrop.classList.contains('is-dragging')) g.from = Math.max(0, liveOffset());
      g.at = t.clientY;
      g.trail = [];
      holdSheet();
    }
    // Handed over while the browser's own scroll owns the touch (it started
    // scrolling the content, so no move can be cancelled now): the sheet
    // takes only the travel the content can't, the finger's travel less what
    // the content has scrolled since. Pushed back up, the content scrolls
    // under the finger and the sheet stays where it is, never above its
    // rest (no rubber-band: that travel is the content's), so nothing moves
    // twice as far as the finger.
    if (g.handed && !e.cancelable) {
      g.native = true;
      g.low = Math.max(g.low === undefined ? t.clientY : g.low, t.clientY);   // the finger's lowest point
      let travel = g.from + t.clientY - g.at + panel.scrollTop;
      if (travel < 0) { g.at += travel; travel = 0; g.trail = []; }
      track(g, e.timeStamp, g.at - g.from + travel);   // the sheet's own path, for its speed
      moveSheet(travel);
      return;
    }
    track(g, e.timeStamp, t.clientY);
    if (g.mode === 'wait') {
      const dx = t.clientX - g.x;
      const dy = t.clientY - g.y;
      // at the content's top, a move up is the panel's own scroll
      if ((!g.free && dy < -2) || !e.cancelable) { g.mode = 'scroll'; return; }
      e.preventDefault();   // hold the panel still until the direction is clear
      if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
      if (Math.abs(dx) > Math.abs(dy)) { g.mode = 'scroll'; g.side = true; return; }
      if (!g.free && dy < 0) { g.mode = 'scroll'; return; }
      g.mode = 'drag';
      g.at = g.y + Math.sign(dy) * SLOP;   // the slop only decides; the sheet takes the rest
      // still rising into place as it opens: on from where it is on screen,
      // not from its rest (read before .is-dragging stops the transition)
      if (!backdrop.classList.contains('is-dragging')) {
        const live = liveOffset();
        g.from = live < 0 ? -unrubber(-live) : live;
      }
      holdSheet();
    }
    if (e.cancelable) e.preventDefault();
    moveSheet(sheetAt(g.from + t.clientY - g.at));
  }, { passive: false });

  // The finger's speed over its last `span` ms (none if it had stopped by
  // `now`), px/ms, as the sheet's. 100 ms gives a steady flick speed; the
  // way it is going as it lifts is read over the last 50 ms (DIRECTION_MS),
  // so a short push back up just before letting go isn't outweighed by
  // the drag down before it (a few samples, so a jitter at lift-off isn't
  // a change of mind)
  function fingerSpeed(g, now, span = 100) {
    const last = g.trail[g.trail.length - 1];
    const first = g.trail.find(p => last.t - p.t <= span);
    if (now - last.t >= 80 || last.t <= first.t) return 0;
    const v = (last.y - first.y) / (last.t - first.t);
    const d = g.from + last.y - g.at;
    return d < 0 ? v * rubberSlope(-d) : v;   // past the rest the sheet moves slower than the finger
  }

  function letGo(e) {
    const g = grip;
    if (!g || !touchIn(e.changedTouches, g.id)) return;
    grip = null;
    if (g.mode !== 'drag') return;
    quietUntil = e.timeStamp + 350;   // no click from a drag, or from catching the sheet
    const ended = e.type === 'touchend';
    const v = ended ? fingerSpeed(g, e.timeStamp) : 0;                    // how fast
    const vNow = ended ? fingerSpeed(g, e.timeStamp, DIRECTION_MS) : 0;  // which way, as it lifts
    // on its way back up: the visitor has changed their mind. So too after
    // a hand-over the browser's scroll kept, if the finger has come back up
    // since its lowest point (the content scrolled under it; the sheet stayed)
    const back = vNow < -BACK || (!!g.native && g.low - g.lastY > SLOP);
    // a flick down closes it; so does letting go past a quarter of its
    // height, unless the finger is on its way back up (the direction
    // decides, not only the place). A drag a scroll handed over closes by
    // the distance only: a quick swipe that scrolls the content back to
    // its top and runs on a little is still fast as it lifts, and that is
    // reading, not a flick to close.
    const shut = ended && sheetY > 0 && !back &&
      ((v > FLICK && !g.handed) || sheetY > SHUT_SHARE * sheetH);
    // pushed back up, it springs back at the finger's speed as it lifted
    if (shut) slideOut(v, e.timeStamp); else springBack(back ? vNow : v, e.timeStamp);
  }
  panel.addEventListener('touchend', letGo);
  panel.addEventListener('touchcancel', letGo);

  panel.addEventListener('click', e => {
    if (e.timeStamp < quietUntil) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // Arriving on a shared link: open straight into that pop-up, its card in view behind it
  const linked = keyFromHash();
  if (linked) {
    const card = document.querySelector('[data-modal="' + linked + '"]');
    if (card) card.scrollIntoView({ block: 'center', behavior: 'instant' });
    show(linked);
  }
}
