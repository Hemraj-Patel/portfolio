/* ============================================================
   HEMRAJ PATEL — Portfolio · core (every page)
   Clean URLs, intro loader, the descent (water colour follows
   scroll depth), skip link, navbar + mobile menu, Still water toggle, depth
   gauge, scroll reveals, counters, card glow + tilt, magnetic
   buttons. Shares reducedMotion, isTouch, depth,
   scrollDepth and isStill with the other scripts as window.HP, so
   it must load before them.
   ============================================================ */

/* ============ INERT PAGE BEHIND AN OVERLAY ============
   Pop-ups, the phone menu and the thank-you box call
   HP.inertOutside(el, …) when they open: everything on the page except
   those elements (and their ancestors) becomes inert, so Tab and screen
   readers stay inside the overlay. It returns a function that undoes
   exactly what that call changed, so overlays can stack. Call the undo
   BEFORE moving focus back to the page: an inert element can't take focus. */
window.HP = window.HP || {};
window.HP.inertOutside = function (...keep) {
  const changed = [];
  (function walk(parent) {
    Array.prototype.forEach.call(parent.children, el => {
      if (keep.indexOf(el) !== -1 || el.tagName === 'SCRIPT') return;
      if (keep.some(k => el.contains(k))) { walk(el); return; }
      if (!el.inert) { el.inert = true; changed.push(el); }
    });
  })(document.body);
  return () => changed.forEach(el => { el.inert = false; });
};

/* ============ NAVBAR, PHONE MENU AND STILL WATER ============
   Wired as soon as this script runs, not on DOMContentLoaded: the scripts
   sit at the end of <body>, so the navbar is already parsed, and
   DOMContentLoaded waits for every script after this one (ocean.js,
   modal-data.js, modals.js). One of those arriving late must not hold the
   navbar's buttons back, or set off the <head> script's 3 s fall-back
   (html.nav-late, meant for a core.js that is blocked or broken), which
   turns the phone nav into a row of links and moves the first screen
   down, then back up. (Should the navbar not be there yet, a page that
   loads this script earlier, it waits for DOMContentLoaded.) */
(function () {
  const wireNav = () => {
    const root = document.documentElement;
    const isStill = () => root.hasAttribute('data-still');

    /* ---- Navbar ---- */
    const navbar = document.querySelector('.navbar');
    const onScrollNav = () => navbar && navbar.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();

    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const stillBtn = document.querySelector('.still-toggle');
    if (menuBtn && navLinks) {
      // Same breakpoint as the phone menu in style.css
      const phoneNav = window.matchMedia('(max-width: 56.25em)');
      let releasePage = null;
      // Back closes the open menu, as it closes a pop-up (Android's Back
      // button, a swipe back), rather than leaving the page: opening it adds
      // a history entry at the same address ({ menu: 1 }), and Back steps
      // off it (popstate, below). Closed any other way (✕, Escape, a link
      // that stays on the page, widening past the breakpoint), it steps off
      // that entry itself; a link to a page steps off it before it goes
      // (the link clicks, below), so the entry never stays in the history.
      const onMenuEntry = () => !!(history.state && history.state.menu);
      // A page loaded afresh onto the menu's entry (reloaded with the menu
      // open) starts with the menu closed: drop the mark, or ✕ would later
      // step back onto the entry of the page as it was before, and load it
      if (onMenuEntry()) { try { history.replaceState(null, ''); } catch (e) { /* history blocked */ } }
      // The one switch for the phone menu: its state, the button (✕ while
      // open), the scroll lock, the inert page behind it, focus and its
      // history entry. via 'history': Back or Forward did it (the entry is
      // already where it should be); 'link': a link tap that steps off the
      // entry itself before it leaves.
      const setMenu = (open, via) => {
        open = open && phoneNav.matches;
        const was = navLinks.classList.contains('open');
        if (open && !was && !onMenuEntry()) {
          try { history.pushState({ menu: 1 }, ''); } catch (e) { /* history blocked: Back leaves the page, as before */ }
        } else if (!open && was && !via && onMenuEntry()) history.back();
        navLinks.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
        // html.menu-open: style.css keeps the first-visit tip out of sight meanwhile
        root.classList.toggle('menu-open', open);
        if (open && !releasePage) {
          // the Still water toggle stays in reach beside the ✕ (it sits above the menu)
          releasePage = window.HP.inertOutside(navLinks, menuBtn, ...(stillBtn ? [stillBtn] : []));
          const first = navLinks.querySelector('a');
          if (first) {
            first.focus();
            // Should a transition still hold the list hidden for a moment, focus
            // can't land yet: try again two frames on, unless it has moved on
            if (document.activeElement !== first) {
              requestAnimationFrame(() => requestAnimationFrame(() => {
                const at = document.activeElement;
                if (navLinks.classList.contains('open') && (at === menuBtn || at === document.body || !at)) first.focus();
              }));
            }
          }
        } else if (!open && releasePage) {
          releasePage();
          releasePage = null;
        }
      };
      menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
      navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
        // A link that leaves for another page (a plain tap, in this tab)
        // steps off the menu's entry first and goes once it has (popstate),
        // so Back from that page comes straight back here, with the menu
        // closed, and the page still in the back/forward cache
        const leaves = !a.target && e.button === 0 && !e.defaultPrevented &&
          !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) && navLinks.classList.contains('open') && onMenuEntry();
        if (leaves) {
          e.preventDefault();
          setMenu(false, 'link');
          let gone = false;
          const go = () => {
            if (gone) return;
            gone = true;
            window.removeEventListener('popstate', go);
            location.href = a.href;
          };
          window.addEventListener('popstate', go);
          window.setTimeout(go, 400);   // should the step back never be reported
          history.back();
          return;
        }
        setMenu(false);
        // the Resume link opens a tab: come back to the button, not a hidden link
        if (a.target === '_blank') menuBtn.focus();
      }));
      // Back (or Forward) onto or off the menu's entry: open or close it to
      // match. Closed by Back, focus returns to the button, as after Escape.
      // Not reopened under a pop-up or the thank-you box this same step closes
      // (body.modal-open): they hand focus back to the page behind.
      window.addEventListener('popstate', () => {
        const want = onMenuEntry();
        if (want === navLinks.classList.contains('open')) return;
        if (want && document.body.classList.contains('modal-open')) return;
        setMenu(want, 'history');
        if (!want) menuBtn.focus();
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
          setMenu(false);
          menuBtn.focus();
        }
      });
      // Widening the window or rotating a tablet past the breakpoint closes
      // the menu, so the page is never left locked behind it.
      phoneNav.addEventListener('change', e => { if (!e.matches) setMenu(false); });
      // A pop-up that opens while the menu is open (Forward, an edited
      // address) closes it first (js/modals.js), so the pop-up isn't left
      // inside the menu's inert page
      window.HP.closeMenu = () => { if (navLinks.classList.contains('open')) setMenu(false); };
    }

    /* ---- Still water ----
       One switch for everything that moves on its own: the ocean freezes on
       a still frame (ocean.js), the marquee and the "Descend" line stop
       (style.css) and the first-visit tip stays away (toast.js). Remembered
       across visits in localStorage; the <head> script applies it as
       html[data-still] before first paint. Other scripts listen for hp:still
       (and read HP.isStill as they start, so a switch made before they run
       still counts). */
    if (stillBtn) {
      const syncStill = () => {
        const on = isStill();
        stillBtn.setAttribute('aria-pressed', String(on));
        stillBtn.title = on ? 'Still water is on: let the ocean move again' : 'Still water: pause the moving ocean';
      };
      syncStill();
      stillBtn.addEventListener('click', () => {
        const on = !isStill();
        root.toggleAttribute('data-still', on);
        syncStill();
        try {
          if (on) localStorage.setItem('hp-still', '1');
          else localStorage.removeItem('hp-still');
        } catch (e) { /* storage blocked: it lasts for this page only */ }
        window.dispatchEvent(new CustomEvent('hp:still', { detail: { on } }));
      });
    }
    // The menu button and Still water now work: style.css keeps them hidden
    // until then, so a blocked or broken core.js never leaves a dead button
    root.classList.add('nav-ready');
  };
  if (document.querySelector('.navbar') || document.readyState !== 'loading') wireNav();
  else document.addEventListener('DOMContentLoaded', wireNav);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Reduced motion is read live, not once: a visitor who turns it on
  // mid-visit (because the motion bothers them) gets it at once, without a
  // reload (the counters, tilt and magnetic pull below; ocean.js, cursor.js
  // and toast.js listen for it too)
  // The setting is kept in calmNow, which only its change event updates:
  // reading .matches on every mouse move (tilt, magnetic pull) can use up a
  // change before it is announced (Chrome then fires no event), and the
  // event is what puts counters on their values and lets go of a tilt.
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let calmNow = motionQuery.matches;
  const calm = () => calmNow;
  const onMotionChange = fn => {
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', fn);
    else if (motionQuery.addListener) motionQuery.addListener(fn);
  };
  onMotionChange(e => { calmNow = e.matches; });   // first, so the listeners below read the new value
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* ============ CLEAN URLS ============
     GitHub Pages (and most static hosts) happily serve about.html at
     /about — this just tidies the address bar when someone arrives on
     a .html URL directly, e.g. /portfolio/index.html → /portfolio/ */
  if (location.protocol !== 'file:' && /\.html$/i.test(location.pathname)) {
    const clean = location.pathname.replace(/index\.html$/i, '').replace(/\.html$/i, '');
    history.replaceState(null, '', clean + location.search + location.hash);
  }

  /* ============ LOADER ============
     The water-fill intro plays on the first page of a visit only, for
     0.5 s plus a 0.3 s fade, and any tap, key, wheel or touch lifts it at
     once. Pages opened after that, and arrivals on a shared #link, skip
     it. No intro under reduced motion (style.css hides it). The inline
     script in each <head> runs it: it adds .dived to <html> before first
     paint (so the loader never flashes), and html.surfaced when the
     intro lifts, timed from when it first shows, not from here, so scripts
     that arrive late don't keep it up longer. style.css hides the loader
     on .surfaced and holds the hero's entrance until then, so it is seen.
     Here: remember that this visit has had its intro. */
  const root = document.documentElement;
  try { sessionStorage.setItem('hp-dived', '1'); } catch (e) { /* storage blocked: play the intro every page */ }
  // Backstop for a page whose <head> script doesn't lift it (an older copy
  // still in a cache after a deploy): don't hold the hero for good
  if (!root.classList.contains('surfaced')) window.setTimeout(() => root.classList.add('surfaced'), 500);

  /* ============ SCROLL REVEALS ============
     Set up before anything else that could fail. The html.js-ready
     class added below switches off style.css's fail-safe, which shows
     every .reveal block after 3 s if this code never gets to run. */
  const reveals = document.querySelectorAll('.reveal');
  // Stagger children: 0.06 s apart, capped at 0.24 s so a long row
  // doesn't keep its last items waiting
  document.querySelectorAll('.stagger-children').forEach(parent => {
    parent.querySelectorAll('.reveal').forEach((child, i) => {
      child.style.setProperty('--d', Math.min(i * 0.06, 0.24).toFixed(2) + 's');
    });
  });
  if (reveals.length) {
    // On a connection so slow that the fail-safe has already shown
    // everything, keep it shown (.instant: no second fade-in)
    if (performance.now() > 3000) reveals.forEach(el => el.classList.add('visible', 'instant'));
    // A block fades in once 12% of it is in view (above the bottom 6% of
    // the window); one taller than the window, once it fills 12% of the
    // window (12% of it can need most of the screen, or more than there
    // is). On the first look, as the page opens, a block already on the
    // first screen fades in however little of it shows: on a short laptop
    // window the first section can start near the foot of the first screen,
    // and that strip (a section's title, its first cards) mustn't stay
    // blank. (The observer reports every block once when it starts.)
    const looked = new WeakSet();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const el = e.target, firstLook = !looked.has(el);
        looked.add(el);
        const r = e.boundingClientRect;
        const show = firstLook
          ? r.height > 0 && r.top < window.innerHeight && r.bottom > 0
          : e.isIntersecting && (e.intersectionRatio >= 0.12 ||
              (!!e.rootBounds && e.intersectionRect.height >= 0.12 * e.rootBounds.height));
        if (show) {
          el.classList.add('visible');
          io.unobserve(el);
        }
      });
    }, { threshold: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12], rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
    // Keyboard focus can land in a block before it has faded in, or while
    // it is still fading in (the smooth scroll to one Tab stop brings the
    // next into view). Show it, and any reveal block around it, in full at
    // once (.instant ends the fade; style.css also covers the first frame
    // of a block not yet shown), and for good, so the fade-in doesn't start
    // over when it scrolls into view.
    document.addEventListener('focusin', e => {
      let block = e.target.closest && e.target.closest('.reveal');
      while (block) {
        if (!block.classList.contains('instant')) {
          block.classList.add('visible', 'instant');
          io.unobserve(block);
        }
        block = block.parentElement && block.parentElement.closest('.reveal');
      }
    });
  }
  document.documentElement.classList.add('js-ready');

  /* ============ DESCENT — mid-water blue deepens to abyss as you scroll ============
     The page lives underwater: it opens at a deep 4m blue (calm, high
     text contrast) and darkens to the 12m abyss at the bottom. */
  const ZONES = [
    // p,    bg top          bg bottom       text-strong    text-soft      caustic rgb      caustic alpha
    [0.00, [ 19, 69, 99], [ 13, 52, 79], [232,244,247], [170,206,219], [111,216,198], 0.12],
    [0.40, [ 11, 46, 71], [  8, 33, 53], [234,245,248], [162,198,213], [105,210,194], 0.11],
    [0.75, [  7, 30, 48], [  5, 20, 34], [236,246,249], [156,192,208], [ 98,198,184], 0.10],
    [1.00, [  5, 20, 34], [  4, 13, 24], [238,247,250], [152,188,205], [ 92,190,178], 0.10]
  ];
  const lerpN = (a, b, t) => a + (b - a) * t;
  const mixC = (c1, c2, t) => [
    Math.round(lerpN(c1[0], c2[0], t)),
    Math.round(lerpN(c1[1], c2[1], t)),
    Math.round(lerpN(c1[2], c2[2], t))
  ];
  const rgbStr = c => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;

  const depth = { caustic: [111, 216, 198], causticA: 0.13, causticMul: 1.05,
    fishBack: [81, 121, 143], fishBelly: [147, 176, 189], fishFin: [69, 110, 134] };

  // The browser's own bar (theme-color: Chrome on Android, installed apps)
  // follows the water too. The <head> sets the surface colour for the first
  // paint; it is rewritten only when the rounded colour changes.
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let themeColor = themeMeta ? themeMeta.content.toLowerCase() : '';
  const hexStr = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  // While a pop-up, the phone sheet or the thank-you box is open
  // (body.modal-open, watched below), the bar takes what the scrim makes of
  // the water under it (--scrim over --bg-top: 72 %, or 92 % under Reduce
  // Transparency), as the strip beside the scrollbar does (css/ui.css), and
  // the water's own colour again when it closes.
  let barWater = ZONES[0][1];
  let overlayOpen = false;
  function paintBar() {
    if (!themeMeta) return;
    let c = barWater;
    if (overlayOpen) {
      const s = (getComputedStyle(root).getPropertyValue('--scrim').match(/[\d.]+/g) || []).map(Number);
      if (s.length >= 4) c = c.map((v, i) => Math.round(s[3] * s[i] + (1 - s[3]) * v));
    }
    const bar = hexStr(c);
    if (bar !== themeColor) themeMeta.content = themeColor = bar;
  }

  function applyDepth(p) {
    p = Math.max(0, Math.min(1, p));
    let i = 0;
    while (i < ZONES.length - 1 && p > ZONES[i + 1][0]) i++;
    const a = ZONES[i], b = ZONES[Math.min(i + 1, ZONES.length - 1)];
    const span = (b[0] - a[0]) || 1;
    const t = Math.max(0, Math.min(1, (p - a[0]) / span));

    const bgTop  = mixC(a[1], b[1], t);
    const bgBot  = mixC(a[2], b[2], t);
    const strong = mixC(a[3], b[3], t);
    const soft   = mixC(a[4], b[4], t);

    const root = document.documentElement.style;
    root.setProperty('--bg-top', rgbStr(bgTop));
    root.setProperty('--bg-bottom', rgbStr(bgBot));
    root.setProperty('--text-strong', rgbStr(strong));
    root.setProperty('--text-soft', rgbStr(soft));
    // hairlines derive from the text color so borders stay visible at any depth
    root.setProperty('--line', `rgba(${strong[0]}, ${strong[1]}, ${strong[2]}, 0.17)`);
    root.setProperty('--line-strong', `rgba(${strong[0]}, ${strong[1]}, ${strong[2]}, 0.30)`);
    // tinted-glass panels that follow the water color
    root.setProperty('--panel', `rgba(${bgTop[0]}, ${bgTop[1]}, ${bgTop[2]}, 0.42)`);
    root.setProperty('--panel-2', `rgba(${bgBot[0]}, ${bgBot[1]}, ${bgBot[2]}, 0.36)`);
    // the footer stands on firmer ground: the moving ocean shows only faintly behind its text
    root.setProperty('--footer-ground', `rgba(${bgBot[0]}, ${bgBot[1]}, ${bgBot[2]}, 0.70)`);
    barWater = bgTop;
    paintBar();

    depth.caustic = mixC(a[5], b[5], t);
    depth.causticA = lerpN(a[6], b[6], t);
    // fish shading: darker back, lighter belly, both tinted by the water
    depth.fishBack = mixC(bgTop, strong, 0.30);
    depth.fishBelly = mixC(bgTop, strong, 0.62);
    depth.fishFin = mixC(bgTop, strong, 0.24);
    // refracted light is richest in mid-water, dimming toward the abyss
    depth.causticMul = 1.05 - p * 0.25;
  }

  /* How far down the page is, 0 at the top to 1 at the bottom. ocean.js
     asks for it every frame, so it must not read layout: the page's height
     is measured only when the layout may have changed (load, resize, fonts,
     the body changing size: see DEPTH GAUGE below), and each call reads
     just the scroll position. */
  let scrollRoom = 0;     // page height minus the window: how far it scrolls
  let pageScreens = 1;    // page height in windows (the gauge's scale)
  function measurePage() {
    const pageH = document.documentElement.scrollHeight, viewH = window.innerHeight;
    scrollRoom = pageH - viewH;
    pageScreens = pageH / Math.max(1, viewH);
  }
  function scrollDepth() {
    return scrollRoom > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollRoom)) : 0;
  }
  measurePage();
  applyDepth(scrollDepth());
  // The bar under an open overlay (see paintBar above)
  new MutationObserver(() => {
    const open = document.body.classList.contains('modal-open');
    if (open !== overlayOpen) { overlayOpen = open; paintBar(); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // Still water (the navbar toggle, below): html[data-still], set early by the <head> script
  const isStill = () => root.hasAttribute('data-still');

  // Shared with ocean.js, cursor.js and toast.js (inertOutside is set above).
  // reducedMotion is a getter, so whoever reads it gets the setting as it is now.
  Object.assign(window.HP, { isTouch, depth, scrollDepth, isStill });
  Object.defineProperty(window.HP, 'reducedMotion', { get: calm, enumerable: true, configurable: true });

  // iOS Safari applies :active (the press states in style.css) only when
  // the page listens for touches
  document.addEventListener('touchstart', () => {}, { passive: true });

  /* ============ SKIP LINK ============
     "Dive to content" moves focus into <main> here, rather than by its
     #main address: a #main history entry would, on the Back step that
     closes a pop-up, make the browser pull focus off the card and scroll
     away. <main> is focusable only until focus leaves it again (a lasting
     tabindex would make every click in the page focus it, and the next Tab
     start over from its top). Without scripts the plain #main link works. */
  const skipLink = document.querySelector('.skip-link');
  const mainEl = document.getElementById('main');
  if (skipLink && mainEl) {
    skipLink.addEventListener('click', e => {
      e.preventDefault();
      mainEl.setAttribute('tabindex', '-1');
      mainEl.focus();   // scrolled into view clear of the navbar (scroll-padding-top)
      mainEl.addEventListener('blur', () => mainEl.removeAttribute('tabindex'), { once: true });
    });
  }

  // (The navbar, the phone menu and Still water are wired above, before
  // DOMContentLoaded: see NAVBAR, PHONE MENU AND STILL WATER.)

  /* ============ DEPTH GAUGE ============ */
  const gauge = document.createElement('div');
  gauge.className = 'depth-gauge';
  gauge.setAttribute('aria-hidden', 'true');
  gauge.innerHTML =
    '<span>0m</span><div class="gauge-track"><div class="gauge-fill"></div></div><span class="gauge-value">0.0m</span><span class="gauge-max"></span>';
  document.body.appendChild(gauge);
  const gaugeFill = gauge.querySelector('.gauge-fill');
  const gaugeValue = gauge.querySelector('.gauge-value');
  const gaugeMax = gauge.querySelector('.gauge-max');

  // The dive is as deep as the page is long: every viewport of content
  // is ~3 m of water, so longer pages descend further. Writes only
  // (from the measurements above), and only what changed.
  let gaugeMaxText = '', gaugeValueText = '';
  function updateGauge(p) {
    const pageDepthM = Math.max(6, Math.round(pageScreens * 3));
    const maxText = '↓ ' + pageDepthM + 'm', valueText = (p * pageDepthM).toFixed(1) + 'm';
    gaugeFill.style.height = (p * 100).toFixed(1) + '%';
    if (maxText !== gaugeMaxText) gaugeMax.textContent = gaugeMaxText = maxText;
    if (valueText !== gaugeValueText) gaugeValue.textContent = gaugeValueText = valueText;
  }

  /* The water colour and the gauge follow the scroll in one animation
     frame: the scroll position is read first, then everything is written,
     so nothing reads layout after a write (that would force a layout).
     ocean.js's still frame, queued after this, finds the new depth. */
  function syncDepth() {
    const p = scrollDepth();
    applyDepth(p);
    updateGauge(p);
  }
  let depthTick = false;
  window.addEventListener('scroll', () => {
    if (depthTick) return;
    depthTick = true;
    requestAnimationFrame(() => { depthTick = false; syncDepth(); });
  }, { passive: true });
  // The page's height changes: measure it, then follow (see scrollDepth).
  // layoutGen tells the card effects (below) that their boxes may have moved.
  let layoutGen = 0;
  const remeasure = () => { measurePage(); syncDepth(); layoutGen++; };
  window.addEventListener('resize', remeasure);
  window.addEventListener('load', remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  if (window.ResizeObserver) new ResizeObserver(remeasure).observe(document.body);
  syncDepth();

  /* ============ COUNTERS ============
     The final values are written in the HTML (data-target + data-suffix,
     which tools/check.mjs keeps in step), so they read right without
     scripts, in reader modes and to summarisers. A counter drops to 0 only
     as it comes into view (before it can be seen) and counts up over 1 s
     once 40% of it shows; never under reduced motion (checked as each one
     comes into view, so a counter that hasn't counted yet counts once the
     setting is off again). Once per visit: the first count sets
     sessionStorage 'hp-counted' (as the loader's 'hp-dived' and the tip's
     'hp-toast'), and a later page load in the visit keeps the values the
     HTML gives them, as under reduced motion. The key is read once, here,
     as the page loads: on a phone the rows reach 40% at different moments,
     and the first row's count mustn't stop the others on that first view.
     With storage blocked they count every time. While it counts, screen
     readers get the final value from a hidden copy and the moving digits
     are hidden from them; afterwards it is one plain text node again.
     Reduced motion switched on mid-visit puts every counter dropped to 0
     or counting on its value at once. */
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length) {
    let countedBefore = false;
    try { countedBefore = !!sessionStorage.getItem('hp-counted'); } catch (e) { /* storage blocked: count every time */ }
    const primed = new Map();   // counter -> its parts, once dropped to 0
    // its value as plain text again, at once; no further counting
    function finish(el) {
      const c = primed.get(el);
      if (!c || c.done) return;
      c.done = true;
      el.textContent = c.finalText;
    }
    function prime(el) {
      // A suffix like ".5" is treated as part of the number (7 + ".5" -> 7.5)
      const rawSuffix = el.dataset.suffix || '';
      const numericSuffix = /^\.\d+$/.test(rawSuffix);
      const c = {
        target: parseFloat(el.dataset.target) + (numericSuffix ? parseFloat('0' + rawSuffix) : 0),
        suffix: numericSuffix ? '' : rawSuffix,
        decimals: numericSuffix ? 1 : 0,
        shown: document.createElement('span')
      };
      c.finalText = c.target.toFixed(c.decimals) + c.suffix;
      const spoken = document.createElement('span');
      spoken.className = 'visually-hidden';
      spoken.textContent = c.finalText;
      c.shown.setAttribute('aria-hidden', 'true');
      el.replaceChildren(spoken, c.shown);
      layCells(el, c);
      showValue(c, (0).toFixed(c.decimals));
      // the web font still on its way: measure again once it is in
      if (document.fonts && document.fonts.status === 'loading') {
        document.fonts.ready.then(() => { if (!c.done) { layCells(el, c); showValue(c, c.last || (0).toFixed(c.decimals)); } });
      }
      primed.set(el, c);
      return c;
    }
    /* Fraunces has no tabular figures (tabular-nums does nothing in it), so
       a counting value would change width with every digit ("171" is
       narrower than "180") and the suffix would jitter sideways. While it
       counts, each character sits centred in a cell as wide as the final
       value's character in that place (measured on the final text, kerning
       included, in em so a resize scales it): the digits stay put and the
       number only grows when it gains a digit, ending exactly where the
       plain final text then takes over. */
    function layCells(el, c) {
      c.shown.textContent = c.finalText;
      const text = c.shown.firstChild, range = document.createRange();
      const em = parseFloat(getComputedStyle(el).fontSize) || 16;
      const digits = c.finalText.length - c.suffix.length;
      let prev = 0;
      c.cells = [];
      for (let i = 1; i <= digits; i++) {
        range.setStart(text, 0);
        range.setEnd(text, i);
        const x = range.getBoundingClientRect().width;
        const cell = document.createElement('span');
        cell.className = 'stat-cell';
        cell.style.width = ((x - prev) / em).toFixed(4) + 'em';
        prev = x;
        c.cells.push(cell);
      }
      c.shown.replaceChildren(...c.cells, c.suffix);
    }
    function showValue(c, s) {
      c.cells.forEach((cell, i) => {
        const ch = s[i] || '';
        if (cell.textContent !== ch) cell.textContent = ch;
        cell.hidden = !ch;
      });
    }
    function count(el, c) {
      const dur = 1000;
      const start = performance.now();
      function tick(now) {
        if (c.done) return;   // finished early (reduced motion switched on)
        // rAF can pass a time just before start: clamp, or the first frame reads "-0+"
        const p = Math.max(0, Math.min((now - start) / dur, 1));
        const eased = 1 - Math.pow(1 - p, 4);
        c.last = (c.target * eased).toFixed(c.decimals);
        showValue(c, c.last);
        if (p < 1) requestAnimationFrame(tick);
        else finish(el);
      }
      requestAnimationFrame(tick);
    }
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        // reduced motion, or counted earlier in the visit: it keeps the
        // value the HTML gives it
        if (calm() || countedBefore) { cio.unobserve(e.target); finish(e.target); return; }
        const c = primed.get(e.target) || prime(e.target);
        if (e.intersectionRatio >= 0.4) {
          cio.unobserve(e.target);
          try { sessionStorage.setItem('hp-counted', '1'); } catch (err) { /* storage blocked: count every time */ }
          count(e.target, c);
        }
      });
    }, { threshold: [0, 0.4] });
    counters.forEach(el => cio.observe(el));
    onMotionChange(() => { if (calm()) primed.forEach((c, el) => finish(el)); });
  }

  /* ============ CARD GLOW (mouse-tracked radial) + PROJECT CARD TILT ============
     One mouse handler per card writes the glow's centre (--mx/--my) and,
     on a project card, the tilt, and reads no layout as the mouse moves.
     The card's resting box (its layout box in page coordinates, without
     the lift or tilt) is measured once as the pointer enters, before
     anything is written, and again after the layout changes (layoutGen,
     above); the pointer comes from the event's page coordinates. So no
     move reads layout after a write, and the tilt is worked out from where
     the card rests, not from the box its own last tilt rotated and lifted.
     (The magnetic buttons, below, work the same way.) */
  // An element's layout box in page coordinates, without its transforms
  const restingBox = el => {
    let x = 0, y = 0;
    for (let n = el; n; n = n.offsetParent) {
      x += n.offsetLeft + (n === el ? 0 : n.clientLeft);
      y += n.offsetTop + (n === el ? 0 : n.clientTop);
    }
    return { x, y, w: el.offsetWidth || 1, h: el.offsetHeight || 1, gen: layoutGen };
  };
  if (!isTouch) {
    const hoverLift = window.matchMedia('(hover: hover)').matches;
    // tilting cards: no tilt under reduced motion, checked on every move
    const tilting = card => card.classList.contains('project-card');
    document.querySelectorAll('.card').forEach(card => {
      const lifts = hoverLift && card.matches('[data-modal], .card-cover');
      let box = null;
      card.addEventListener('mouseenter', () => { box = null; });
      card.addEventListener('mousemove', e => {
        const tilts = tilting(card) && !calm();
        // the glow is drawn in the card as it shows: 5px up while it lifts
        // (clickable cards, style.css) or tilts
        const lift = tilts || lifts ? 5 : 0;
        if (!box || box.gen !== layoutGen) box = restingBox(card);
        const fx = (e.pageX - box.x) / box.w, fy = (e.pageY - box.y) / box.h;
        card.style.setProperty('--mx', (fx * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((e.pageY - box.y + lift) / box.h * 100).toFixed(1) + '%');
        if (tilts) {
          const rx = (fy - 0.5) * -5, ry = (fx - 0.5) * 5;
          card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-5px)';
        } else if (card.style.transform) card.style.transform = '';
      });
      if (tilting(card)) card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ============ MAGNETIC BUTTONS ============
     The pull is capped so wide buttons (like the full-width Send
     button) drift a few px instead of chasing the pointer around. None
     under reduced motion, checked on every move. Like the card tilt
     above, a move reads no layout: the pull is worked out from where the
     button rests (its resting box, measured as the pointer enters and
     again after the layout changes), not from the box its own last pull
     moved, which made it dip and fall short of its 0.18 × the offset. */
  if (!isTouch) {
    document.querySelectorAll('.btn').forEach(btn => {
      // submit buttons stay fixed — they scale up on hover via CSS instead
      if (btn.type === 'submit') return;
      let box = null;
      btn.addEventListener('mouseenter', () => { box = null; });
      btn.addEventListener('mousemove', e => {
        if (calm()) { if (btn.style.transform) btn.style.transform = ''; return; }
        if (!box || box.gen !== layoutGen) box = restingBox(btn);
        const maxX = Math.min(10, box.w * 0.08);
        const maxY = 7;
        const x = Math.max(-maxX, Math.min(maxX, (e.pageX - box.x - box.w / 2) * 0.18));
        const y = Math.max(-maxY, Math.min(maxY, (e.pageY - box.y - box.h / 2) * 0.28));
        btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }
  // Reduced motion switched on while a card is tilted or a button pulled
  // (the pointer resting on it): let go now, not at the next move
  onMotionChange(() => {
    if (!calm()) return;
    document.querySelectorAll('.project-card, .btn').forEach(el => { if (el.style.transform) el.style.transform = ''; });
  });

  // (The marquee's second copy of its items is written in index.html, so
  // its loop has no seam without scripts either: see MARQUEE in style.css.)
});
