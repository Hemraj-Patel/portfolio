/* ============================================================
   TRUNK: the timeline's living line (home and /experience).

   The cards, their dots, the index and all of the layout are in the
   page and in style.css (TIMELINE). This file draws what joins them,
   on a canvas in the strip to the left of the cards:

   - a rope of three strands of light. Its centre line is a string
     under tension: the current sways it, scrolling sends a wave along
     it, and the pointer plucks it. The strands twist round that line,
     much slower than it swings: a quick twist hid the swing.
   - at each card the strands meet in a knot that rides the rope, and a
     thinner braid of the same three strands leaves the knot the way
     the rope is heading and lands on the centre of the card's dot.
     Each strand passes exactly through the knot and exactly into the
     dot at every moment, so the joins hold however the rope moves.
   - packets of light ride the strands, the whole way down: at each knot
     a few turn off along the braid into that card, and a denser stream
     feeds the card being read, so most of them end there.

   It also marks the role being read: the last card whose top has come
   within 40px of the reading line (42% of the window) gets .is-active,
   and its index entry aria-current. An index entry brings its card's
   top 24px above that line and hands the card keyboard focus.

   Decoration only (the canvas is aria-hidden). Under reduced motion
   and Still water the rope hangs straight and nothing moves: it is
   drawn once per scroll or resize. Nothing runs while the timeline is
   off screen, or a pop-up or the phone menu is open over it. Drawing
   is held to 60 to 100 frames a second whatever the screen's rate
   (every frame up to a 100 Hz screen, every second one from 120 Hz);
   the rope's own motion is timed in seconds, so it looks the same on
   every screen.
   ============================================================ */
(function () {
  if (!window.HP) return;
  const root = document.documentElement, TAU = Math.PI * 2, OFF = 100;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const near = (y, c, w) => Math.exp(-((y - c) * (y - c)) / (2 * w * w));
  const col = (c, a) => 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + clamp(a).toFixed(3) + ')';

  document.querySelectorAll('.trunk').forEach(wrap => {
    const tl = wrap.querySelector('.timeline');
    const items = tl ? [...tl.querySelectorAll('.timeline-item')] : [];
    const N = items.length;
    if (!N) return;
    const index = wrap.querySelector('.trunk-index');
    const links = index ? [...index.querySelectorAll('a')] : [];
    const cv = document.createElement('canvas');
    const g = cv.getContext && cv.getContext('2d');
    if (!g) return;
    cv.className = 'trunk-canvas';
    cv.setAttribute('aria-hidden', 'true');
    wrap.prepend(cv);

    /* ---- geometry, measured from the page (section coordinates: the wrapper's top left) ---- */
    let H = 0, VH = 0, dpr = 1, topDoc = 0, cvLeft = 0, cvW = 0, tx = 0, px = 0, big = false, slim = false, drop = 30, amp = 4.5, bamp = 1.2;
    let cards = [], rgb = [], foam = '232,244,247', wl = 0, wt = 0;
    // the rope: nodes 6px apart, from just above the first knot to the foot of the last card
    let n = 0, Y0 = 0, u = new Float32Array(2), v = new Float32Array(2), F = new Float32Array(2), Hd = new Float32Array(2);
    let E = new Float32Array(64), C = new Float32Array(64);
    const knots = () => [Y0, ...cards.map(c => c.py - drop)];
    function measure() {
      const was = knots();
      const wr = wrap.getBoundingClientRect();
      const beside = index && getComputedStyle(index).display !== 'none';
      const g0 = beside ? index.offsetLeft + index.offsetWidth : 0, cardsLeft = tl.offsetLeft, gut = cardsLeft - g0;
      H = wrap.offsetHeight; topDoc = wr.top + scrollY;
      big = gut > 60; slim = gut < 26; drop = big ? 50 : 30; amp = big ? 8.5 : 4.5; bamp = big ? 3.1 : 1.2;
      tx = g0 + gut * (big ? 0.35 : 0.38);
      // each card's top (whole pixels drift down a list: the heights are summed as they are) and its dot's centre
      const gap = parseFloat(getComputedStyle(tl).rowGap) || 0;
      let y = tl.offsetTop;
      cards = items.map(el => {
        const h = el.getBoundingClientRect().height, dot = getComputedStyle(el, '::before');
        const c = { y, h, py: y + el.clientTop + (parseFloat(dot.top) || 0) + (parseFloat(dot.height) || 0) / 2 };
        px = cardsLeft + el.clientLeft + (parseFloat(dot.left) || 0) + (parseFloat(dot.width) || 0) / 2;
        y += h + gap;
        return c;
      });
      // each role's colour, as the browser resolves --h
      const first = getComputedStyle(root).getPropertyValue('--role-1').trim() || '#6fd8c6';
      rgb = items.map(el => { g.fillStyle = first; g.fillStyle = getComputedStyle(el).getPropertyValue('--h').trim() || first; const s = g.fillStyle; return [1, 3, 5].map(k => parseInt(s.slice(k, k + 2), 16) || 0); });
      tone();
      const last = cards[N - 1], nodes = Math.max(4, Math.ceil((last.y + last.h - (cards[0].py - drop - 20)) / 6) + 2);
      Y0 = cards[0].py - drop - 20;
      // the packets keep their place between the same two knots
      const now = knots();
      if (was.length === now.length && was.some((y, k) => Math.abs(y - now[k]) > 0.5)) {
        const to = y => { let k = 0; while (k < N - 1 && y >= was[k + 1]) k++; return now[k] + (y - was[k]) * (now[k + 1] - now[k]) / ((was[k + 1] - was[k]) || 1); };
        for (const p of pk) { p.y = to(p.y); p.from = to(p.from); }
      }
      if (nodes !== n) { n = nodes; u = new Float32Array(n); v = new Float32Array(n); F = new Float32Array(n); Hd = new Float32Array(n); }
      // the canvas covers the strip only, and a window's height of it; assigning a size clears it, so only when it changes
      const left = g0 - 14, w = Math.ceil(gut + 30), d = Math.min(2, devicePixelRatio || 1), vh = Math.min(innerHeight + 160, H + OFF + 80);
      if (left !== cvLeft || w !== cvW || d !== dpr || vh !== VH) {
        cvLeft = left; cvW = w; dpr = d; VH = vh;
        cv.width = Math.round(w * d); cv.height = Math.round(vh * d);
        cv.style.left = left + 'px'; cv.style.width = w + 'px'; cv.style.height = vh + 'px';
        return true;   // cleared: the caller draws again at once
      }
      return false;
    }
    // the packets' heads are foam, as the page's text is at this depth (read here and as each role takes over, not every frame)
    function tone() { const m = getComputedStyle(root).getPropertyValue('--foam').match(/[\d.]+/g); if (m && m.length >= 3) foam = m.slice(0, 3).map(x => Math.round(+x)).join(','); }
    const uAt = y => { const f = (y - Y0) / 6, j = clamp(Math.floor(f), 0, n - 2); return u[j] + (u[j + 1] - u[j]) * clamp(f - j); };

    /* ---- state ---- */
    let active = -1, hot = -1, read = 0, vel = 0, lastS = scrollY, T = 0, rot = 0, lastDraw = 0, raf = 0;
    let seen = false, ready = false;
    // covered: a pop-up or the phone's full-screen menu is open over the page
    const menu = document.querySelector('.nav-links');
    const covered = () => document.body.classList.contains('modal-open') || !!(menu && menu.classList.contains('open'));
    let modal = covered();
    let act = items.map(() => 0), hotv = items.map(() => 0), shown = items.map(() => 0);
    // the packets, each { s: its strand, y: its place on the rope, from: where it started, v: px/s,
    // to: the card it is meant for (-1: none), i: the card whose braid it has turned into (-1: none), q: px along that braid }
    const TAIL = 75;
    let pk = [], strand = 0, dueAll = 0, dueRead = 0, filled = false;
    // core.js shares the reduced-motion setting once the page has loaded; until then the query itself is read
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = () => (typeof window.HP.reducedMotion === 'boolean' ? window.HP.reducedMotion : mq.matches);
    const calm = () => reduced() || root.hasAttribute('data-still');
    const aimNow = () => scrollY + innerHeight * 0.42 - topDoc;
    function setActive(i, quiet) {
      active = i;
      items.forEach((el, k) => el.classList.toggle('is-active', k === i));
      links.forEach((a, k) => { if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      tone();
      // the dot answers once as its role takes over (not on every packet: that throbbed), in the site's own time and curve for a change of state
      if (!quiet && !calm() && items[i].animate) {
        const cs = getComputedStyle(root);
        try { items[i].animate([{ scale: '1' }, { scale: '1.35' }, { scale: '1' }], { duration: parseFloat(cs.getPropertyValue('--dur-shift')) * 1000 || 400, easing: cs.getPropertyValue('--ease-out').trim() || 'ease-out', pseudoElement: '::before' }); } catch (e) { /* no pseudo-element animations: the dot just fills */ }
      }
    }
    function track(quiet) { const aim = aimNow(); let on = 0; cards.forEach((c, i) => { if (aim >= c.y - 40) on = i; }); if (on !== active) setActive(on, quiet); }

    /* ---- one frame ---- */
    function draw(dt, still) {
      if (Math.min(2, devicePixelRatio || 1) !== dpr) measure();   // the screen's pixel ratio changed with no resize (another monitor)
      const wr = wrap.getBoundingClientRect(); wl = wr.left; wt = wr.top;
      const a = clamp(-wr.top - 80, -OFF, Math.max(-OFF, H - VH + 80)), z = a + VH;
      const J = cards.map(c => c.py - drop), y0 = Y0, y1 = J[N - 1], cx = tx + (px - tx) * 0.42;
      if (still) { u.fill(0); v.fill(0); }
      else {
        T += dt; rot += dt * 0.1 + vel * dt * 0.001;   // the twist: one turn in 63s at rest
        // the rope: tension, a little drag, soft holds at the knots, the current, and the push of the scroll;
        // it stiffens as it stretches, so it never reaches a hard stop
        const lim = big ? 15 : slim ? 5 : 8, sc = big ? 1 : 0.28, cur = big ? 1.6 : slim ? 0.84 : 1.5, rj = (read - y0) / 6, push = clamp(vel, -1800, 1800) * 1.3 * sc;
        Hd.fill(0);
        for (const k of J) { const c = (k - y0) / 6; for (let q = Math.max(1, Math.floor(c) - 3); q <= Math.min(n - 2, Math.ceil(c) + 3); q++) Hd[q] += Math.max(0, 1 - Math.abs(q - c) * 0.3); }
        for (let j = 1; j < n - 1; j++) F[j] = (Math.sin(j * 0.115 + T * 0.9) * 150 + Math.sin(j * 0.062 - T * 0.55) * 95) * cur + (push ? push * near(j, rj, 13) * Math.sin(j * 0.17) : 0);
        const steps = Math.max(1, Math.ceil(dt / 0.0045)), h = dt / steps, c2 = 430 * 430 / 36;
        for (let st = 0; st < steps; st++) {
          for (let j = 1; j < n - 1; j++) v[j] += ((u[j - 1] + u[j + 1] - 2 * u[j]) * c2 - 2.1 * v[j] - 4 * u[j] - Hd[j] * 70 * u[j] - 1700 * (u[j] / lim) ** 3 + F[j]) * h;
          for (let j = 1; j < n - 1; j++) { u[j] += v[j] * h; if (u[j] > lim || u[j] < -lim) { u[j] = clamp(u[j], -lim, lim); v[j] = 0; } }
        }
      }
      const env = y => { let m = 1; for (const k of J) m = Math.min(m, 1 - near(y, k, 19)); return amp * m; };   // the twist's width: 0 at every knot
      const hue = y => { let i = 0; while (i < N - 2 && y >= J[i + 1]) i++; const k = Math.min(N - 1, i + 1), t = ease(clamp((y - (J[k] - 80)) / 80)); return [0, 1, 2].map(q => mix(rgb[i][q], rgb[k][q], t)); };
      const th = (y, sn) => y * 0.02 + rot + sn * TAU / 3;
      const at = (y, sn) => { const t = th(y, sn); return [tx + uAt(y) + Math.sin(t) * env(y), y, Math.cos(t)]; };
      // each knot: where the rope is at that height, and which way it is heading there
      const KX = J.map(k => tx + uAt(k)), KS = J.map(k => clamp((uAt(k + 6) - uAt(k - 6)) / 12, -0.6, 0.6));
      const rip = still ? 0 : (big ? 1.5 : 0.5) + Math.min(3, Math.abs(vel) / 500) * (big ? 1 : 0.35);
      // the braid into card i: it leaves the knot heading the way the rope is heading, and lands level on the dot
      const cen = (i, t) => { const y3 = cards[i].py, m = 1 - t, x1 = KX[i] + KS[i] * (drop - 5), b0 = m * m * m, b1 = 3 * m * m * t, b2 = 3 * m * t * t, b3 = t * t * t;
        return [b0 * KX[i] + b1 * x1 + b2 * cx + b3 * px, b0 * J[i] + b1 * (y3 - 5) + b2 * y3 + b3 * y3, 3 * m * m * (x1 - KX[i]) + 6 * m * t * (cx - x1) + 3 * t * t * (px - cx), 3 * m * m * (y3 - 5 - J[i]) + 30 * m * t]; };
      const br = (i, t, sn) => { const c = cen(i, t), L = Math.hypot(c[2], c[3]) || 1, ph = th(J[i], sn) + t * 2.6, bell = Math.sin(Math.PI * t), o = Math.sin(ph) * bamp * bell + rip * bell * Math.sin(T * 1.25 - t * 4.2 + i * 1.7); return [c[0] + c[3] / L * o, c[1] - c[2] / L * o, Math.cos(ph)]; };
      const lit = y => active >= 0 && y <= J[active] ? act[active] * clamp(1 - (J[active] - y) / 190) : 0;   // the rope brightens on its way into the card being read

      cv.style.transform = 'translateY(' + a + 'px)';
      g.setTransform(dpr, 0, 0, dpr, -cvLeft * dpr, -a * dpr);
      g.clearRect(cvLeft, a, cvW, VH);

      // the strands: the rope's line and the twist's width are sampled once every 3px for all three, and drawn in 15px pieces
      const ya = y0 + 15 * Math.floor((Math.max(a - 8, y0) - y0) / 15), yb = Math.min(y1, z), ns = yb > ya ? Math.ceil((yb - ya) / 3) + 1 : 0;
      if (E.length < ns) { E = new Float32Array(ns + 64); C = new Float32Array(ns + 64); }
      const yk = k => Math.min(yb, ya + 3 * k);
      for (let k = 0; k < ns; k++) { const y = yk(k); E[k] = env(y); C[k] = tx + uAt(y); }
      const strands = back => {
        g.lineCap = 'butt'; g.lineJoin = 'round';
        for (let k = 0; k < ns - 1; k += 5) {
          const ke = Math.min(ns - 1, k + 5), ym = (yk(k) + yk(ke)) / 2, c = hue(ym), b = lit(ym), kk = (0.5 + 0.5 * near(ym, read, 240)) * clamp((ym - y0) / 20 + 0.1);
          for (let sn = 0; sn < 3; sn++) {
            const dm = Math.cos(th(ym, sn)); if ((dm < 0) !== back) continue;
            const e = (dm + 1) / 2;
            g.strokeStyle = col(c, Math.min(1, (0.26 + 0.62 * e) * kk * (1 + 0.9 * b))); g.lineWidth = 0.9 + e * 1.3 + 0.4 * b;
            g.beginPath();
            for (let q = k; q <= ke; q++) { const y = yk(q), x = C[q] + Math.sin(th(y, sn)) * E[q]; if (q === k) g.moveTo(x, y); else g.lineTo(x, y); }
            g.stroke();
          }
        }
      };
      const braid = back => cards.forEach((c, i) => {
        if (c.py < a - 20 || J[i] > z || shown[i] < 0.01) return;
        const k = Math.max(act[i], hotv[i]), sh = shown[i];
        g.lineJoin = 'round';
        if (back && k > 0.02) { g.beginPath(); for (let t = 0; t <= 1.001; t += 0.05) { const p = cen(i, t); if (t) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = col(rgb[i], 0.12 * k * sh); g.stroke(); }
        g.lineCap = 'butt';
        for (let sn = 0; sn < 3; sn++) for (let m = 0; m < 12; m++) {
          const t0 = m / 12, t1 = (m + 1) / 12, h = br(i, (t0 + t1) / 2, sn); if ((h[2] < 0) !== back) continue;
          const e = (h[2] + 1) / 2, p = br(i, t0, sn), q = br(i, t1, sn);
          g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(h[0], h[1]); g.lineTo(q[0], q[1]);
          g.lineWidth = (0.9 + e * 1.1) * mix(0.85, 1.25, k); g.strokeStyle = col(rgb[i], Math.min(1, (0.3 + 0.6 * e) * mix(0.62, 1.25, k)) * sh); g.stroke();
        }
      });
      strands(true); braid(true); braid(false); strands(false);
      cards.forEach((c, i) => { if (J[i] < a - 10 || J[i] > z + 10) return; const k = Math.max(act[i], hotv[i]); g.beginPath(); g.arc(KX[i], J[i], 2 + 0.9 * k, 0, TAU); g.fillStyle = col(rgb[i], mix(0.75, 1, k)); g.fill(); });   // the knots

      // packets of light. One stream runs the whole rope, and at each knot a share of it turns off into that card
      // (the last card takes what is left); a denser one starts a little above the card being read and all of it ends there
      if (!still && active >= 0) {
        const BL = [], blen = i => { if (!BL[i]) { let l = 0, lp = cen(i, 0); for (let t = 0.1; t <= 1.001; t += 0.1) { const p = cen(i, t); l += Math.hypot(p[0] - lp[0], p[1] - lp[1]); lp = p; } BL[i] = l; } return BL[i]; };
        const add = (y, to) => pk.push({ s: strand++ % 3, y, from: y, v: 165 + 40 * Math.random(), to, i: -1, q: 0 });
        const flow = dt => {
          const run = Math.min(400, J[active] - y0);
          dueAll -= dt; while (dueAll <= 0) { add(y0, -1); dueAll += (0.6 + 0.8 * Math.random()) / 2.6; }
          // faster where the rope above it is short (the first card), so that about three are on their way there too
          dueRead -= dt; while (dueRead <= 0) { add(J[active] - run + Math.random() * 0.35 * run, active); dueRead += (0.6 + 0.8 * Math.random()) / Math.max(3.6, 555 / (run + blen(active))); }
          pk = pk.filter(p => {
            const d = p.v * dt;
            if (p.i >= 0) return (p.q += d) < blen(p.i) + TAIL;   // the tail follows its head into the dot
            const y = p.y + d;
            for (let k = 0; k < N; k++) if (p.y < J[k] && y >= J[k] && (k === N - 1 || k === p.to || (p.to < 0 && shown[k] > 0.5 && Math.random() < (k === active ? 0.35 : 0.16)))) { p.i = k; p.q = y - J[k]; break; }
            p.y = y;
            return p.i >= 0 || y < y1;
          });
        };
        if (!filled) { filled = true; for (let s = (y1 - y0) / 165; s > 0; s -= 0.1) flow(0.1); }   // the rope is already full of light when it first shows
        flow(dt);
        for (const p of pk) {
          const i = p.i, top = i < 0 ? p.y : J[i], end = i < 0 ? 0 : blen(i), sh = i < 0 ? 1 : shown[i];
          if (top < a - 10 || top - TAIL > z) continue;
          // a comet: four unbroken pieces that thin and fade behind a round head; the ones for the card being read are the brightest.
          // At a card that hasn't faded in yet there is no braid: the comet runs into the knot and ends there
          const P = []; for (let j = 0; j <= 22; j++) { const d = (i < 0 ? 0 : p.q) - j * 3.4, y = top + d; if (i >= 0 && d >= 0) P.push(br(i, sh < 0.01 ? 0 : Math.min(1, d / end), p.s)); else if (y >= p.from) P.push(at(y, p.s)); else break; }
          if (P.length < 2) continue;
          const k = i >= 0 ? act[i] * (p.to === i ? 1 : clamp(p.q / 30)) : p.to >= 0 ? act[p.to] : 0, c = i >= 0 ? rgb[i] : hue(p.y), size = mix(0.85, 1, k);
          const dim = mix(0.8, 1, k) * mix(0.55, 1, (P[0][2] + 1) / 2) * clamp((i < 0 ? p.y - p.from : J[i] - p.from + p.q) / 30), head = b => 'rgba(' + foam + ',' + (0.92 * dim * b).toFixed(3) + ')';
          g.lineCap = 'butt'; g.lineJoin = 'round';
          for (const [j0, j1] of [[14, 22], [8, 14], [4, 8], [0, 4]]) {
            if (P.length <= j0) continue;
            const je = Math.min(j1, P.length - 1), f = 1 - (j0 + j1) / 2 / 23, b = p.q > (j0 + j1) * 1.7 ? sh : 1;   // b: this piece is on the braid, which may still be fading in
            g.beginPath(); g.moveTo(P[je][0], P[je][1]); for (let j = je - 1; j >= j0; j--) g.lineTo(P[j][0], P[j][1]);
            g.lineWidth = (1.2 + 2.4 * f) * size; g.strokeStyle = j0 ? col(c, f * f * dim * 0.9 * b) : head(b); g.stroke();
          }
          if (i < 0 || p.q <= end) { g.beginPath(); g.arc(P[0][0], P[0][1], 1.7 * size, 0, TAU); g.fillStyle = head(i < 0 ? 1 : sh); g.fill(); }
        }
      }
      // for tests, worked out only when asked for: where each join is in this frame
      geo = () => cards.map((c, i) => ({ knot: [KX[i], J[i]], strandsAtKnot: [0, 1, 2].map(sn => at(J[i], sn)[0]), braidStart: [0, 1, 2].map(sn => br(i, 0, sn).slice(0, 2)), braidEnd: [0, 1, 2].map(sn => br(i, 1, sn).slice(0, 2)), dot: [px, c.py] }));
    }
    let geo = null;

    /* ---- the loop: 60 to 100 drawings a second, only while there is something to see ---- */
    function settle() { lastS = scrollY; vel = 0; read = aimNow(); }
    function once() {   // a still picture, exactly in place (calm, or the first one)
      if (!ready) return;
      track(true); read = aimNow();
      act = act.map((_, i) => +(i === active)); hotv = hotv.map((_, i) => (i === hot ? 0.75 : 0));
      // a braid waits for its card here too: Still water leaves the cards' fade-in on (reduced motion shows them at once)
      const top = -wrap.getBoundingClientRect().top, bottom = top + innerHeight;
      shown = shown.map((_, i) => { const el = items[i], c = cards[i]; return +(reduced() || c.y + c.h < top || c.y > bottom || el.classList.contains('visible') || !el.classList.contains('reveal')); });
      draw(0, true);
    }
    function frame(now) {
      raf = 0;
      if (!seen || modal || calm()) return;
      raf = requestAnimationFrame(frame);
      if (now - lastDraw < 9) return;   // every frame up to a 100 Hz screen, every second one from 120 Hz, every third at 240 Hz
      const dt = clamp((now - lastDraw) / 1000, 0, 0.05); lastDraw = now;
      const s = scrollY; vel += ((s - lastS) / (dt || 0.016) - vel) * (1 - Math.exp(-dt / 0.09)); lastS = s;
      const aim = aimNow(); read += (aim - read) * (1 - Math.exp(-dt / 0.1));
      track(false);
      const f = 1 - Math.exp(-dt / 0.17), wr = wrap.getBoundingClientRect(), top = -wr.top, bottom = top + innerHeight;
      act = act.map((x, i) => x + ((i === active ? 1 : 0) - x) * f);
      hotv = hotv.map((x, i) => x + ((i === hot ? 0.75 : 0) - x) * f);
      // a card's braid arrives with the card (it fades in on scroll); a card off screen counts as shown
      shown = shown.map((x, i) => { const el = items[i], c = cards[i], off = c.y + c.h < top || c.y > bottom; return clamp(x + (off || el.classList.contains('visible') || !el.classList.contains('reveal') ? dt / 0.45 : -dt / 0.2)); });
      draw(dt, false);
    }
    function wake() {
      if (!ready || !seen || modal) return;
      if (calm()) { if (raf) { cancelAnimationFrame(raf); raf = 0; } once(); return; }
      if (!raf) { settle(); lastDraw = performance.now() - 16; raf = requestAnimationFrame(frame); }
    }
    // After a resize. A cleared canvas is drawn again at once (a zero time
    // step moves nothing), so no frame shows it blank on a fast screen, where
    // the next drawing could be two frames away. Under reduced motion the
    // page's own layout lands a frame late (every transition there lasts
    // 0.01 ms, not 0), so the still picture is measured and drawn once more
    // two frames on.
    let again = 0;
    function remeasure() {
      const cleared = measure();
      if (calm() || !raf) once(); else if (cleared && seen && !modal) draw(0, false);
      wake();
      if (calm()) { cancelAnimationFrame(again); again = requestAnimationFrame(() => { again = requestAnimationFrame(() => { again = 0; measure(); once(); }); }); }
    }

    measure(); ready = true; track(true); wrap.classList.add('trunk-live');
    if (window.ResizeObserver) { const ro = new ResizeObserver(remeasure); ro.observe(wrap); items.forEach(el => ro.observe(el)); }
    window.addEventListener('resize', remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; wake(); }, { rootMargin: '200px 0px' }).observe(wrap);
    // calm: a card that has just faded in gets its braid
    const shownNow = new MutationObserver(() => { if (ready && seen && !modal && calm()) once(); });
    items.forEach(el => shownNow.observe(el, { attributes: true, attributeFilter: ['class'] }));
    const cover = new MutationObserver(() => { const open = covered(); if (open !== modal) { modal = open; wake(); } });
    cover.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (menu) cover.observe(menu, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('hp:still', wake);
    if (mq.addEventListener) mq.addEventListener('change', () => setTimeout(wake));   // after core.js has taken the new setting
    // calm: no loop, so the picture and the role being read follow the scroll here
    let tick = false;
    window.addEventListener('scroll', () => { if (tick || !seen || modal || !calm()) return; tick = true; requestAnimationFrame(() => { tick = false; once(); }); }, { passive: true });

    /* ---- the index: an entry brings its card to the reading line ---- */
    if (index) index.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a'), i = links.indexOf(a);
      if (i < 0 || i >= N || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault(); measure();
      window.scrollTo(0, Math.max(0, topDoc + cards[i].y + 24 - innerHeight * 0.42));
      // as a plain #link would: the keyboard carries on from the card, not from the index
      const to = items[i].querySelector('.card-link');
      if (to) to.focus({ preventScroll: true });
    });
    /* ---- hover and focus brighten a role's braid; the pointer plucks the rope as it crosses it ---- */
    const warm = i => { hot = i; if (calm()) once(); };
    items.forEach((el, i) => { el.addEventListener('pointerenter', () => warm(i)); el.addEventListener('pointerleave', () => { if (hot === i) warm(-1); }); el.addEventListener('focusin', () => warm(i)); el.addEventListener('focusout', () => { if (hot === i) warm(-1); }); });
    links.forEach((a, i) => { a.addEventListener('pointerenter', () => warm(i)); a.addEventListener('pointerleave', () => { if (hot === i) warm(-1); }); a.addEventListener('focus', () => warm(i)); a.addEventListener('blur', () => { if (hot === i) warm(-1); }); });
    let pmx = null;
    window.addEventListener('pointermove', e => {
      if (!raf || e.pointerType === 'touch') { pmx = null; return; }
      const x = e.clientX - wl, y = e.clientY - wt, rx = tx + uAt(y);   // the wrapper's place as the last frame read it: no layout read here
      if (pmx !== null && x !== pmx && (pmx - rx) * (x - rx) <= 0 && Math.abs(x - rx) < 70 && y > Y0 && y < cards[N - 1].py) {
        const c = (y - Y0) / 6, kick = clamp(x - pmx, -14, 14) * 12 * (big ? 1 : 0.28);
        for (let j = Math.max(1, Math.floor(c) - 14); j < Math.min(n - 1, c + 14); j++) v[j] += kick * near(j, c, 4.5);
      }
      pmx = x;
    }, { passive: true });

    // for tests: the joins, the rope and the packets as last drawn (section coordinates)
    wrap.trunkGeo = () => ({ joins: geo && geo(), rope: Array.from(u), top: topDoc, active, packets: pk.map(p => ({ ...p })) });
  });
}());
