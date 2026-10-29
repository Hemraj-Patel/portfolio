/* ============================================================
   TOAST (home page only) — the once-per-visit hint that the
   ocean is interactive. Reads window.HP from core.js.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const { isTouch } = window.HP;
  const isStill = window.HP.isStill || (() => false);
  // where the ocean isn't drawn at all: reduced motion, Increase Contrast and
  // Reduce Transparency (style.css hides the canvas, js/ocean.js stops it), read live
  const noOcean = window.matchMedia('(prefers-reduced-motion: reduce), (prefers-contrast: more), (prefers-reduced-transparency: reduce)');

  /* ============ FIRST-VISIT TIP — home-page hint that the ocean is alive ============
     Home only (the one page whose hero isn't a .page-hero), once per visit.
     It waits until the visitor has scrolled past about 60% of the hero and
     the scrolling has come to rest (one long jump, such as a Tab to a card
     far down or End, doesn't flash it past), so it never covers the hero's
     buttons (at a large text size, where they sit lower in a taller hero,
     it also waits until they are clear of it: overButtons). It goes on ✕,
     after one more screen of scrolling down, or on scrolling back up into
     the top half of the hero, where the buttons are (no timer). Never under
     reduced motion, Increase Contrast, Reduce Transparency or Still water:
     it is about the moving ocean, which isn't moving then (with the first
     three it isn't drawn at all, so there are no fish to click). One of
     them switched on while it shows closes it. */
  const hero = document.querySelector('.hero:not(.page-hero)');
  if (noOcean.matches || !hero) return;
  try { if (sessionStorage.getItem('hp-toast')) return; } catch (e) { /* storage blocked: show it */ }

  let toast = null;
  let shownAt = 0;
  const tipText = (isTouch ? 'Tap' : 'Click') + ' near a fish to scatter the school. New creatures live deeper down.';
  // measured up front and again after resizes and font loads, not in every scroll event
  let heroH = hero.offsetHeight;
  const measure = () => { heroH = hero.offsetHeight; };
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  // While it shows, focus keeps clear of it as it does of the navbar: the
  // room it takes at the bottom of the screen (its height plus its offset)
  // goes to --tip-room, and html.tip-open turns that into scroll padding
  // (style.css), so a Tab to a role or a button that would land under the
  // tip scrolls it into view above the tip instead
  const root = document.documentElement;
  function reserveRoom() {
    if (!toast) return 0;
    const room = Math.ceil(toast.offsetHeight + (parseFloat(getComputedStyle(toast).bottom) || 0));
    root.style.setProperty('--tip-room', room + 'px');
    root.classList.add('tip-open');
    return room;
  }
  // A Tab far down can be what brings the tip in: if the focused control
  // (for a card's link, the card, which carries its focus ring) sits where
  // the tip lands, bring it up above the tip
  function clearFocus(room) {
    const a = document.activeElement;
    if (!toast || !a || a === document.body || toast.contains(a)) return;
    const el = (a.classList.contains('card-link') && a.closest('[data-modal]')) || a;
    const r = el.getBoundingClientRect(), t = toast.getBoundingClientRect();
    if (r.height > window.innerHeight / 2) return;   // <main> after the skip link, a tall card
    if (r.bottom > window.innerHeight - room && r.top < window.innerHeight &&
        r.right > t.left && r.left < t.right) el.scrollIntoView({ block: 'nearest' });
  }
  function releaseRoom() {
    window.removeEventListener('resize', reserveRoom);
    root.classList.remove('tip-open');
    root.style.removeProperty('--tip-room');
  }

  // Where focus goes if the tip's ✕ has it as the tip goes (Escape, Enter
  // on the ✕, scrolling on): back to where it was before (the last element
  // focused outside the tip), or into <main> (focusable only until focus
  // leaves it, as the skip link does in core.js), never to <body>, which
  // would send the next Tab, and a screen reader, back to the top
  let lastFocus = null;
  document.addEventListener('focusin', e => {
    if (!toast || !toast.contains(e.target)) lastFocus = e.target;
  });
  function focusBack() {
    const to = lastFocus;
    if (to && to !== document.body && to.isConnected && typeof to.focus === 'function') {
      to.focus({ preventScroll: true });
      if (document.activeElement === to) return;
    }
    const main = document.getElementById('main');
    if (!main) return;
    main.setAttribute('tabindex', '-1');
    main.focus({ preventScroll: true });
    main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true });
  }
  // Escape closes it as ✕ does, unless focus is in a field or a pop-up or
  // the phone menu is open: that Escape is theirs (this listens in the
  // capture phase, so it still sees them open, and one Escape never
  // closes both)
  function onKey(e) {
    if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
    if (document.body.classList.contains('modal-open') || root.classList.contains('menu-open')) return;
    const a = document.activeElement;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    hideToast();
  }

  function hideToast() {
    if (!toast) return;
    const el = toast;
    toast = null;
    window.removeEventListener('scroll', onScrollAway);
    window.removeEventListener('hp:still', hideToast);
    window.removeEventListener('keydown', onKey, true);
    if (noOcean.removeEventListener) noOcean.removeEventListener('change', onNoOcean);
    releaseRoom();
    el.classList.remove('show');
    if (el.contains(document.activeElement)) focusBack();
    window.setTimeout(() => el.remove(), 600);
  }

  function onScrollAway() {
    const y = window.scrollY;
    if (y > shownAt + window.innerHeight || y < heroH * 0.5) hideToast();
  }
  function onNoOcean() { if (noOcean.matches) hideToast(); }

  function showToast() {
    try { sessionStorage.setItem('hp-toast', '1'); } catch (e) { /* storage blocked */ }
    shownAt = window.scrollY;
    toast = document.createElement('aside');
    toast.className = 'toast';
    toast.setAttribute('aria-label', 'Tip');
    // the fish is drawn in currentColor (aqua, from .toast-icon in style.css)
    toast.innerHTML =
      '<div class="toast-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
      '<path d="M21 12c-3-4-7-5.2-10.5-3C9 10 8 12 8 12s1 2 2.5 3C14 17.2 18 16 21 12Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M8 12 3.5 8.8v6.4L8 12Z" fill="currentColor" opacity="0.8"/>' +
      '<circle class="toast-eye" cx="17.2" cy="11.2" r="0.9"/>' +
      '<circle cx="20" cy="6.2" r="1" stroke="currentColor" stroke-width="1"/>' +
      '<circle cx="22" cy="3.8" r="0.7" stroke="currentColor" stroke-width="1" opacity="0.6"/>' +
      '</svg>' +
      '</div>' +
      // a polite live region, filled once it is on the page so it is read out
      '<div class="toast-body" role="status"></div>' +
      // the close mark as an icon (as the pop-ups' ✕, js/modals.js), not a glyph
      '<button class="toast-close" type="button" aria-label="Dismiss tip">' +
      '<svg class="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
    // Right after <main>, not at the end of <body>: in the Tab order and the
    // reading order it comes after the page's content and before the
    // footer, rather than after everything
    const main = document.getElementById('main');
    if (main) main.after(toast);
    else document.body.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', hideToast);
    window.addEventListener('scroll', onScrollAway, { passive: true });
    window.addEventListener('hp:still', hideToast);
    window.addEventListener('keydown', onKey, true);
    if (noOcean.addEventListener) noOcean.addEventListener('change', onNoOcean);

    const el = toast;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (toast !== el) return;
      const title = document.createElement('div');
      title.className = 'toast-title';
      title.textContent = 'Scroll to dive';
      const text = document.createElement('div');
      text.className = 'toast-text';
      text.textContent = tipText;
      el.querySelector('.toast-body').append(title, text);
      el.classList.add('show');
      clearFocus(reserveRoom());
      window.addEventListener('resize', reserveRoom, { passive: true });
    }));
  }

  // Would the tip, if it showed now, sit over the hero's buttons? At the
  // default text size they are well above it by 60% of the hero, so this
  // changes nothing there; at a large text size on a phone the hero is
  // much taller and its buttons sit lower than 60% of it, so the tip waits
  // until they have scrolled clear of the spot it takes. Measured on a
  // hidden copy of the tip (its text included), in its resting place.
  const cta = hero.querySelector('.hero-cta');
  function overButtons() {
    if (!cta) return false;
    const c = cta.getBoundingClientRect();
    if (c.bottom <= 0 || c.top >= window.innerHeight) return false;
    const probe = document.createElement('div');
    probe.className = 'toast toast-probe';   // hidden, in its resting place (style.css)
    probe.setAttribute('aria-hidden', 'true');
    probe.innerHTML = '<div class="toast-icon"></div><div class="toast-body">' +
      '<div class="toast-title">Scroll to dive</div><div class="toast-text">' + tipText + '</div></div>';
    document.body.appendChild(probe);
    const t = probe.getBoundingClientRect();
    probe.remove();
    return c.bottom > t.top && c.top < t.bottom && c.right > t.left && c.left < t.right;
  }

  // Decide once the scrolling has stopped: on scrollend where the browser
  // has it, otherwise 150 ms after the last scroll event
  let restTimer = 0;
  function onRest() {
    window.clearTimeout(restTimer);
    // not over an open pop-up (a shared #link scrolls its card into view)
    if (window.scrollY < heroH * 0.6 || document.body.classList.contains('modal-open')) return;
    if (overButtons()) return;
    window.removeEventListener('scroll', onScrollIn);
    window.removeEventListener('scrollend', onRest);
    // Still water, reduced motion, Increase Contrast or Reduce Transparency on at this point
    // (switched on since the page loaded): no tip on this page view
    if (!isStill() && !noOcean.matches) showToast();
  }
  function onScrollIn() {
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(onRest, 150);
  }
  window.addEventListener('scroll', onScrollIn, { passive: true });
  window.addEventListener('scrollend', onRest, { passive: true });
});
