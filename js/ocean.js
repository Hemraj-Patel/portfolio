/* ============================================================
   OCEAN (every page) — caustic light and the sea life that lives
   at each depth, drawn on #caustics-canvas behind the content.
   Reads window.HP from core.js.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const { isTouch, depth, scrollDepth } = window.HP;

  /* ============ CAUSTICS CANVAS ============
     Not drawn under reduced motion (style.css also hides the canvas then),
     and that is checked live: turned on mid-visit, the ocean stops and goes
     at once; turned off, it starts (see "Still water and pauses"). */
  const canvas = document.getElementById('caustics-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, points = [];
    let mouse = { x: -9999, y: -9999 };
    // The pointer's ripple in the light web (see easeRipple): where it is
    // centred and how strong it is, 0 (none) to 1
    const ripple = { x: 0, y: 0, s: 0 };
    const RIPPLE_R = 240;       // its reach, px
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const isStill = window.HP.isStill || (() => false);
    let running = false;        // the animation loop is going (not still, not paused)
    const SHADOW_A = 0.18;      // the most a creature shows behind text

    // Setting the canvas size clears it, so it is set only when the size
    // has changed (a resize event can come with none). The caller puts a
    // frame back (the loop's next one, or redraw(), below).
    function resize() {
      if (window.innerWidth === w && window.innerHeight === h) return;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      initPoints();
    }

    // The light web's grid. Each point's wave (phase, speed, amplitude)
    // comes from its cell, with a seed drawn once per page view, not from
    // Math.random() at every resize: the web is new on each visit but keeps
    // its pattern through a resize. On a phone the toolbar showing or
    // hiding as the page scrolls is a resize, which used to snap the whole
    // web to a new pattern (and the Still water frame with it); now only
    // rows come or go at the bottom. The spacing follows the window's
    // shorter side, but a resize keeps the spacing the grid has unless the
    // new one differs by more than a quarter, so dragging a desktop
    // window's edge only adds or removes cells too; past that (a much
    // smaller or larger window) the same pattern is laid out at the new
    // spacing.
    const SEED = (Math.random() * 4294967296) >>> 0;
    function cellRandom(x, y, k) {
      // murmur3's finaliser over the cell, the value's slot and the seed: [0, 1)
      let n = Math.imul(x + 1, 0x27d4eb2d) ^ Math.imul(y + 1, 0x165667b1) ^ Math.imul(k + 1, 0x9e3779b1) ^ SEED;
      n = Math.imul(n ^ (n >>> 15), 0x85ebca6b);
      n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    }
    function initPoints() {
      let gap = Math.max(70, Math.min(w, h) / 11);
      if (points.gap && Math.abs(gap - points.gap) < points.gap * 0.25) gap = points.gap;
      const cols = Math.ceil(w / gap) + 2;
      const rows = Math.ceil(h / gap) + 2;
      if (points.gap === gap && points.cols === cols && points.rows === rows) return;   // the same grid
      points = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          points.push({
            bx: x * gap - gap / 2,
            by: y * gap - gap / 2,
            x: 0, y: 0,
            phase: cellRandom(x, y, 0) * Math.PI * 2,
            speed: 0.25 + cellRandom(x, y, 1) * 0.35,
            amp: gap * (0.22 + cellRandom(x, y, 2) * 0.18),
            cols, gap
          });
        }
      }
      points.cols = cols;
      points.rows = rows;
      points.gap = gap;
    }

    window.addEventListener('resize', resize);
    if (!isTouch) {
      window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      // Leaving the window: window gets no mouseleave, but the document gets
      // a mouseout with nowhere to go (as in cursor.js). Forget the pointer,
      // so the light web and the creatures stop reacting to its last spot.
      document.addEventListener('mouseout', e => {
        if (!e.relatedTarget) { mouse.x = -9999; mouse.y = -9999; }
      });
    }

    /* ---- OCEAN LIFE — the species change as you descend ----
       Three depth bands, each with its own inhabitants:
         0 · Surface waters — the classic water-tinted school, joined
                              by the occasional dolphin
         1 · Open water     — sting rays, moon jellies, sea horses,
                              angelfish, and a passing whale
         2 · The deep       — glowing anglerfish and ribbon-like
                              oarfish
       Scrolling carries you down through the bands. Creatures fade
       out in place as their zone recedes, and the next zone's
       residents fade in right where they are — no swimming in from
       the wings. A click still scatters whatever is nearby. */

    const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, a).toFixed(3) + ')';

    /* --- species drawing, all facing +x at the origin, size s --- */

    // The classic portfolio fish — spine-waving, tinted by the water
    // column so the school always matches the depth (original design)
    function fishHalfWidth(u, s) {
      return s * (0.26 * Math.sin(Math.min(1, u * 1.3) * Math.PI) + 0.025);
    }
    function drawFishClassic(f, a) {
      const s = f.size;
      ctx.globalAlpha = a;

      const N = 10;
      const beat = 1 + f.burst * 1.5;
      const sx = [], sy = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        sx.push(s * (0.55 - u * 0.95));
        // the lateral wave: growing toward the tail
        sy.push(Math.sin(f.tail - u * 2.6) * s * 0.13 * beat * u * u);
      }
      const px = sx[N], py = sy[N];    // tail base
      const tipShift = Math.sin(f.tail - 3.1) * s * 0.17 * beat;

      // tail fin: a fan sweeping with the beat
      ctx.fillStyle = 'rgba(' + depth.fishFin.join(', ') + ', 0.85)';
      ctx.beginPath();
      ctx.moveTo(px + s * 0.06, py);
      ctx.quadraticCurveTo(px - s * 0.16, py + tipShift * 0.5 - s * 0.1,
                           px - s * 0.38, py + tipShift - s * 0.26);
      ctx.quadraticCurveTo(px - s * 0.18, py + tipShift,
                           px - s * 0.38, py + tipShift + s * 0.26);
      ctx.quadraticCurveTo(px - s * 0.16, py + tipShift * 0.5 + s * 0.1,
                           px + s * 0.06, py);
      ctx.closePath();
      ctx.fill();

      // pectoral fins: a pair, paddling
      const sweep = Math.sin(f.tail * 1.2 + 1) * 0.3 + f.burst * 0.25;
      for (const side of [-1, 1]) {
        const fy = side * fishHalfWidth(0.22, s) * 0.9;
        ctx.beginPath();
        ctx.moveTo(s * 0.18, fy);
        ctx.quadraticCurveTo(
          s * 0.02, fy + side * s * (0.24 + sweep * 0.1),
          s * (-0.14 - sweep * 0.08), fy + side * s * (0.17 + sweep * 0.05));
        ctx.quadraticCurveTo(s * 0.04, fy + side * s * 0.05, s * 0.18, fy);
        ctx.closePath();
        ctx.fill();
      }

      // body: smooth outline around the waving spine
      const grad = ctx.createLinearGradient(s * 0.55, 0, -s * 0.4, 0);
      grad.addColorStop(0, 'rgb(' + depth.fishBack.join(', ') + ')');
      grad.addColorStop(0.45, 'rgb(' + depth.fishBelly.join(', ') + ')');
      grad.addColorStop(1, 'rgb(' + depth.fishBack.join(', ') + ')');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx[0], sy[0]);
      for (let i = 1; i <= N; i++) ctx.lineTo(sx[i], sy[i] - fishHalfWidth(i / N, s));
      for (let i = N; i >= 0; i--) ctx.lineTo(sx[i], sy[i] + fishHalfWidth(i / N, s));
      ctx.closePath();
      ctx.fill();

      // dorsal ridge: a darker stripe following the spine
      ctx.strokeStyle = 'rgba(' + depth.fishBack.join(', ') + ', 0.75)';
      ctx.lineWidth = Math.max(1, s * 0.07);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx[1], sy[1]);
      for (let i = 2; i <= N - 1; i++) ctx.lineTo(sx[i], sy[i]);
      ctx.stroke();

      // twin eyes
      const er = Math.max(0.8, s * 0.038);
      ctx.fillStyle = 'rgba(6, 18, 28, ' + (0.9 * a) + ')';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(s * 0.4, side * s * 0.1, er, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    // Dolphin — sleek surface companion with the classic curved fin
    function drawDolphin(f, a) {
      const s = f.size;
      const swing = Math.sin(f.tail) * s * 0.07;
      // fluke
      ctx.fillStyle = rgba([88, 120, 142], 0.95 * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.78, swing * 0.4);
      ctx.quadraticCurveTo(-s * 0.90, -s * 0.10 + swing, -s * 1.02, -s * 0.15 + swing);
      ctx.quadraticCurveTo(-s * 0.88, swing * 0.4, -s * 1.02, s * 0.13 + swing);
      ctx.quadraticCurveTo(-s * 0.90, s * 0.07 + swing, -s * 0.78, swing * 0.4);
      ctx.closePath(); ctx.fill();
      // body
      const g = ctx.createLinearGradient(0, -s * 0.22, 0, s * 0.20);
      g.addColorStop(0, rgba([106, 138, 160], a));
      g.addColorStop(0.55, rgba([132, 162, 180], a));
      g.addColorStop(1, rgba([190, 210, 220], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 0.82, -s * 0.01);
      ctx.bezierCurveTo(s * 0.66, -s * 0.10, s * 0.42, -s * 0.20, s * 0.05, -s * 0.21);
      ctx.bezierCurveTo(-s * 0.35, -s * 0.20, -s * 0.65, -s * 0.10, -s * 0.80, swing * 0.3);
      ctx.bezierCurveTo(-s * 0.62, s * 0.06, -s * 0.28, s * 0.15, s * 0.12, s * 0.15);
      ctx.bezierCurveTo(s * 0.5, s * 0.14, s * 0.72, s * 0.06, s * 0.82, -s * 0.01);
      ctx.closePath(); ctx.fill();
      // smile crease along the rostrum
      ctx.strokeStyle = rgba([70, 98, 120], 0.5 * a);
      ctx.lineWidth = Math.max(0.8, s * 0.02);
      ctx.beginPath();
      ctx.moveTo(s * 0.80, s * 0.015);
      ctx.quadraticCurveTo(s * 0.62, s * 0.05, s * 0.46, s * 0.02);
      ctx.stroke();
      // dorsal fin — the classic curved hook
      ctx.fillStyle = rgba([96, 128, 150], a);
      ctx.beginPath();
      ctx.moveTo(s * 0.06, -s * 0.19);
      ctx.quadraticCurveTo(-s * 0.02, -s * 0.42, -s * 0.20, -s * 0.34);
      ctx.quadraticCurveTo(-s * 0.14, -s * 0.22, -s * 0.24, -s * 0.18);
      ctx.closePath(); ctx.fill();
      // pectoral fin
      ctx.save();
      ctx.translate(s * 0.28, s * 0.10);
      ctx.rotate(0.55 + Math.sin(f.tail * 1.1) * 0.12);
      ctx.fillStyle = rgba([88, 120, 142], 0.95 * a);
      ctx.beginPath();
      ctx.ellipse(s * 0.10, 0, s * 0.13, s * 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // eye + glint
      ctx.fillStyle = rgba([12, 20, 28], a);
      ctx.beginPath(); ctx.arc(s * 0.56, -s * 0.015, Math.max(1, s * 0.03), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgba([255, 255, 255], 0.8 * a);
      ctx.beginPath(); ctx.arc(s * 0.575, -s * 0.03, Math.max(0.4, s * 0.011), 0, Math.PI * 2); ctx.fill();
    }

    // Sting ray — a kite-shaped disc gliding on rippling wings,
    // trailing a whip tail
    function drawRay(f, a) {
      const s = f.size;
      const wv = Math.sin(f.tail);
      // whip tail — a gentle traveling wave, no seesaw
      ctx.strokeStyle = rgba([96, 128, 148], 0.85 * a);
      ctx.lineWidth = Math.max(1, s * 0.035);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-s * 0.38, 0);
      ctx.quadraticCurveTo(-s * 0.72, wv * s * 0.04, -s * 1.10, wv * s * 0.06);
      ctx.stroke();
      // disc — both wingtips breathe TOGETHER so the body stays level
      // and the ray reads as a stable glide
      const tip = s * (0.52 + wv * 0.05);
      const g = ctx.createRadialGradient(s * 0.05, 0, s * 0.06, 0, 0, s * 0.62);
      g.addColorStop(0, rgba([150, 178, 192], a));
      g.addColorStop(0.65, rgba([116, 148, 166], a));
      g.addColorStop(1, rgba([88, 118, 138], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 0.52, 0);
      ctx.quadraticCurveTo(s * 0.16, -tip * 0.38, -s * 0.06, -tip);
      ctx.quadraticCurveTo(-s * 0.26, -tip * 0.34, -s * 0.38, 0);
      ctx.quadraticCurveTo(-s * 0.26, tip * 0.34, -s * 0.06, tip);
      ctx.quadraticCurveTo(s * 0.16, tip * 0.38, s * 0.52, 0);
      ctx.closePath(); ctx.fill();
      // spine ridge
      ctx.strokeStyle = rgba([76, 104, 124], 0.55 * a);
      ctx.lineWidth = Math.max(0.8, s * 0.025);
      ctx.beginPath();
      ctx.moveTo(s * 0.44, 0);
      ctx.lineTo(-s * 0.34, 0);
      ctx.stroke();
      // twin eyes near the nose
      ctx.fillStyle = rgba([14, 22, 30], a);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(s * 0.30, side * s * 0.10, Math.max(0.9, s * 0.03), 0, Math.PI * 2);
        ctx.fill();
      }
      // pale spots on the disc
      ctx.fillStyle = rgba([196, 216, 224], 0.30 * a);
      ctx.beginPath(); ctx.arc(-s * 0.02, -s * 0.20, s * 0.035, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-s * 0.10, s * 0.16, s * 0.030, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.12, s * 0.22, s * 0.026, 0, Math.PI * 2); ctx.fill();
    }

    // Sea horse — upright, gently bobbing, dorsal fin fluttering
    function drawSeahorse(f, a) {
      const s = f.size;
      const flutter = Math.sin(f.tail * 3);
      const body = [122, 190, 184], dark = [78, 140, 138];
      ctx.lineCap = 'round';
      // curled tail
      ctx.strokeStyle = rgba(dark, 0.9 * a);
      ctx.lineWidth = Math.max(1.2, s * 0.09);
      ctx.beginPath();
      ctx.moveTo(s * 0.02, s * 0.30);
      ctx.bezierCurveTo(-s * 0.10, s * 0.48, -s * 0.12, s * 0.62, 0, s * 0.66);
      ctx.bezierCurveTo(s * 0.10, s * 0.68, s * 0.12, s * 0.56, s * 0.03, s * 0.54);
      ctx.stroke();
      // body — an S-curve stroked thick
      const g = ctx.createLinearGradient(s * 0.2, 0, -s * 0.2, 0);
      g.addColorStop(0, rgba(body, a));
      g.addColorStop(1, rgba(dark, a));
      ctx.strokeStyle = g;
      ctx.lineWidth = Math.max(2, s * 0.22);
      ctx.beginPath();
      ctx.moveTo(s * 0.06, -s * 0.42);
      ctx.bezierCurveTo(-s * 0.14, -s * 0.30, -s * 0.12, -s * 0.02, s * 0.02, s * 0.06);
      ctx.bezierCurveTo(s * 0.12, s * 0.13, s * 0.08, s * 0.24, s * 0.02, s * 0.30);
      ctx.stroke();
      // head + snout
      ctx.strokeStyle = rgba(body, a);
      ctx.lineWidth = Math.max(1.6, s * 0.15);
      ctx.beginPath();
      ctx.moveTo(s * 0.06, -s * 0.44);
      ctx.quadraticCurveTo(s * 0.14, -s * 0.50, s * 0.16, -s * 0.44);
      ctx.stroke();
      ctx.lineWidth = Math.max(1, s * 0.07);
      ctx.beginPath();
      ctx.moveTo(s * 0.14, -s * 0.46);
      ctx.lineTo(s * 0.30, -s * 0.40);
      ctx.stroke();
      // coronet
      ctx.lineWidth = Math.max(0.8, s * 0.05);
      ctx.beginPath();
      ctx.moveTo(s * 0.04, -s * 0.52);
      ctx.lineTo(s * 0.02, -s * 0.60);
      ctx.stroke();
      // dorsal fin — translucent, fluttering fast
      ctx.fillStyle = rgba([180, 232, 226], (0.40 + flutter * 0.12) * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.12, -s * 0.16);
      ctx.quadraticCurveTo(-s * (0.30 + flutter * 0.03), -s * 0.02, -s * 0.10, s * 0.06);
      ctx.quadraticCurveTo(-s * 0.16, -s * 0.05, -s * 0.12, -s * 0.16);
      ctx.closePath(); ctx.fill();
      // belly ridges
      ctx.strokeStyle = rgba([226, 246, 243], 0.25 * a);
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(s * 0.02, -s * 0.05 + i * s * 0.11, s * 0.10, -0.7, 0.7);
        ctx.stroke();
      }
      // eye
      ctx.fillStyle = rgba([12, 20, 28], a);
      ctx.beginPath(); ctx.arc(s * 0.10, -s * 0.44, Math.max(0.8, s * 0.035), 0, Math.PI * 2); ctx.fill();
    }

    // Whale — a vast, slow, blunt-browed giant with a pale belly,
    // downturned jaw, blowhole, and broad fluke
    function drawWhale(f, a) {
      const s = f.size;
      const swing = Math.sin(f.tail) * s * 0.06;
      const back = [40, 62, 86];
      // fluke — the broad two-lobed tail
      ctx.fillStyle = rgba(back, 0.95 * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.90, swing * 0.4);
      ctx.quadraticCurveTo(-s * 1.05, -s * 0.12 + swing, -s * 1.24, -s * 0.20 + swing);
      ctx.quadraticCurveTo(-s * 1.02, swing * 0.5, -s * 1.24, s * 0.17 + swing);
      ctx.quadraticCurveTo(-s * 1.05, s * 0.10 + swing, -s * 0.90, swing * 0.4);
      ctx.closePath(); ctx.fill();
      // body — high blunt brow, long back, narrow tail stock
      const g = ctx.createLinearGradient(0, -s * 0.28, 0, s * 0.24);
      g.addColorStop(0, rgba([56, 80, 106], a));
      g.addColorStop(0.6, rgba(back, a));
      g.addColorStop(1, rgba([50, 72, 96], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 0.96, s * 0.10);                                   // tip of the jaw, set low
      ctx.bezierCurveTo(s * 1.00, -s * 0.08, s * 0.82, -s * 0.235, s * 0.55, -s * 0.255); // blunt brow
      ctx.bezierCurveTo(s * 0.15, -s * 0.285, -s * 0.30, -s * 0.21, -s * 0.60, -s * 0.125);
      ctx.bezierCurveTo(-s * 0.80, -s * 0.065, -s * 0.90, -s * 0.02, -s * 0.92, swing * 0.3);
      ctx.bezierCurveTo(-s * 0.86, s * 0.055, -s * 0.55, s * 0.14, -s * 0.15, s * 0.19);
      ctx.bezierCurveTo(s * 0.35, s * 0.24, s * 0.78, s * 0.20, s * 0.96, s * 0.10);
      ctx.closePath(); ctx.fill();
      // pale belly band along the underside — the two-tone that says whale
      ctx.fillStyle = rgba([112, 138, 158], 0.45 * a);
      ctx.beginPath();
      ctx.moveTo(s * 0.94, s * 0.105);
      ctx.bezierCurveTo(s * 0.50, s * 0.215, s * 0.05, s * 0.215, -s * 0.35, s * 0.155);
      ctx.bezierCurveTo(-s * 0.05, s * 0.135, s * 0.45, s * 0.10, s * 0.94, s * 0.105);
      ctx.closePath(); ctx.fill();
      // the long, downturned jaw line
      ctx.strokeStyle = rgba([22, 36, 54], 0.75 * a);
      ctx.lineWidth = Math.max(1, s * 0.016);
      ctx.beginPath();
      ctx.moveTo(s * 0.94, s * 0.095);
      ctx.quadraticCurveTo(s * 0.45, s * 0.19, 0, s * 0.195);
      ctx.stroke();
      // throat grooves under the jaw
      ctx.strokeStyle = rgba([150, 176, 194], 0.18 * a);
      ctx.lineWidth = Math.max(1, s * 0.012);
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(s * (0.84 - i * 0.04), s * (0.10 + i * 0.028));
        ctx.quadraticCurveTo(s * 0.35, s * (0.185 + i * 0.014), s * 0.02, s * (0.19 + i * 0.008));
        ctx.stroke();
      }
      // small dorsal fin, set far back
      ctx.fillStyle = rgba([46, 68, 92], a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.44, -s * 0.155);
      ctx.quadraticCurveTo(-s * 0.52, -s * 0.30, -s * 0.62, -s * 0.235);
      ctx.quadraticCurveTo(-s * 0.56, -s * 0.14, -s * 0.44, -s * 0.155);
      ctx.closePath(); ctx.fill();
      // long pectoral flipper
      ctx.save();
      ctx.translate(s * 0.30, s * 0.15);
      ctx.rotate(0.55 + Math.sin(f.tail * 0.8) * 0.08);
      ctx.fillStyle = rgba([34, 54, 76], 0.95 * a);
      ctx.beginPath();
      ctx.ellipse(s * 0.16, 0, s * 0.20, s * 0.05, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // blowhole nick on the brow + a small eye above the jaw hinge
      ctx.strokeStyle = rgba([20, 34, 52], 0.8 * a);
      ctx.lineWidth = Math.max(1, s * 0.018);
      ctx.beginPath();
      ctx.moveTo(s * 0.50, -s * 0.265);
      ctx.lineTo(s * 0.44, -s * 0.27);
      ctx.stroke();
      ctx.fillStyle = rgba([8, 14, 22], a);
      ctx.beginPath(); ctx.arc(s * 0.64, s * 0.055, Math.max(1.2, s * 0.022), 0, Math.PI * 2); ctx.fill();
    }

    // Angelfish — a tall silver disc, dark stripes, trailing fin streamers
    function drawAngelfish(f, a) {
      const s = f.size, sw = Math.sin(f.tail);
      ctx.fillStyle = rgba([176, 208, 214], 0.55 * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.30, 0);
      ctx.quadraticCurveTo(-s * 0.52, -s * 0.16 + sw * s * 0.05, -s * 0.66, -s * 0.24 + sw * s * 0.08);
      ctx.quadraticCurveTo(-s * 0.50, sw * s * 0.05, -s * 0.66, s * 0.24 + sw * s * 0.08);
      ctx.quadraticCurveTo(-s * 0.52, s * 0.16 + sw * s * 0.05, -s * 0.30, 0);
      ctx.closePath(); ctx.fill();
      // dorsal + ventral streamers
      ctx.strokeStyle = rgba([190, 220, 226], 0.65 * a);
      ctx.lineWidth = Math.max(1, s * 0.045);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s * 0.02, -s * 0.44);
      ctx.quadraticCurveTo(-s * 0.14, -s * 0.76, -s * 0.42, -s * 0.86 + sw * s * 0.06);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.02, s * 0.44);
      ctx.quadraticCurveTo(-s * 0.18, s * 0.78, -s * 0.46, s * 0.86 + sw * s * 0.06);
      ctx.stroke();
      // tall compressed body
      const g = ctx.createLinearGradient(0, -s * 0.55, 0, s * 0.55);
      g.addColorStop(0, rgba([214, 232, 236], a));
      g.addColorStop(0.5, rgba([172, 204, 212], a));
      g.addColorStop(1, rgba([120, 158, 172], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 0.46, 0);
      ctx.bezierCurveTo(s * 0.34, -s * 0.34, s * 0.10, -s * 0.56, -s * 0.06, -s * 0.50);
      ctx.bezierCurveTo(-s * 0.26, -s * 0.40, -s * 0.32, -s * 0.14, -s * 0.32, 0);
      ctx.bezierCurveTo(-s * 0.32, s * 0.14, -s * 0.26, s * 0.40, -s * 0.06, s * 0.50);
      ctx.bezierCurveTo(s * 0.10, s * 0.56, s * 0.34, s * 0.34, s * 0.46, 0);
      ctx.closePath(); ctx.fill();
      // vertical stripes, clipped to the body
      ctx.save();
      ctx.clip();
      ctx.fillStyle = rgba([44, 66, 84], 0.55 * a);
      ctx.fillRect(s * 0.10, -s * 0.6, s * 0.09, s * 1.2);
      ctx.fillRect(-s * 0.12, -s * 0.6, s * 0.10, s * 1.2);
      ctx.restore();
      // eye + glint
      ctx.fillStyle = rgba([16, 24, 32], a);
      ctx.beginPath(); ctx.arc(s * 0.30, -s * 0.08, Math.max(1.1, s * 0.045), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgba([255, 255, 255], 0.85 * a);
      ctx.beginPath(); ctx.arc(s * 0.315, -s * 0.095, Math.max(0.5, s * 0.016), 0, Math.PI * 2); ctx.fill();
    }

    // Moon jelly — a translucent pulsing bell with trailing tentacles
    function drawJelly(f, a) {
      const s = f.size;
      const pulse = Math.sin(f.tail);
      const rx = s * (0.55 + pulse * 0.05);
      const ry = s * (0.42 - pulse * 0.045);
      const cb = depth.caustic;
      // tentacles first, so the bell overlaps them
      ctx.strokeStyle = rgba(cb, 0.30 * a);
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const tx = (i / 4 - 0.5) * rx * 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ry * 0.45);
        ctx.quadraticCurveTo(
          tx + Math.sin(f.drift + i * 1.7) * s * 0.16, ry + s * 0.45,
          tx + Math.sin(f.drift * 1.3 + i) * s * 0.24, ry + s * (0.8 + (i % 2) * 0.25));
        ctx.stroke();
      }
      // the bell
      const g = ctx.createRadialGradient(0, -ry * 0.3, s * 0.06, 0, 0, rx);
      g.addColorStop(0, rgba([225, 248, 245], 0.34 * a));
      g.addColorStop(0.7, rgba(cb, 0.13 * a));
      g.addColorStop(1, rgba(cb, 0.03 * a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, Math.PI, 0);
      ctx.quadraticCurveTo(rx * 0.55, ry * 0.55, 0, ry * 0.5);
      ctx.quadraticCurveTo(-rx * 0.55, ry * 0.55, -rx, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba([225, 248, 245], 0.40 * a);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // the four inner rings that make it a moon jelly
      ctx.fillStyle = rgba([225, 248, 245], 0.22 * a);
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.6;
        ctx.beginPath();
        ctx.ellipse(Math.cos(ang) * rx * 0.22, -ry * 0.18 + Math.sin(ang) * ry * 0.16,
          s * 0.09, s * 0.07, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Oarfish — the deep's ribbon-like "sea serpent": a long silver
    // body, a red dorsal fin running its full length, trailing crest
    // rays on the head, and the paddle-tipped pelvic "oars" it is
    // named for
    function drawOarfish(f, a) {
      const s = f.size;                 // half-length: the body spans ~2s
      const t = f.tail;
      const red = [212, 106, 98];
      // spine: a gentle ribbon undulation from nose (+s) to tail (-s)
      const N = 12;
      const xs = [], ys = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        xs.push(s * (1 - u * 2));
        ys.push(Math.sin(t - u * 4.2) * s * 0.06 * (0.3 + u * 0.7));
      }
      // dorsal fin — the full-length red ribbon, rippling as it swims
      ctx.fillStyle = rgba(red, 0.55 * a);
      ctx.beginPath();
      ctx.moveTo(xs[0], ys[0] - s * 0.05);
      for (let i = 1; i <= N; i++) {
        const u = i / N;
        const ripple = Math.sin(t * 2 - u * 9) * s * 0.02;
        ctx.lineTo(xs[i], ys[i] - s * (0.16 - u * 0.06) + ripple);
      }
      for (let i = N; i >= 0; i--) ctx.lineTo(xs[i], ys[i]);
      ctx.closePath(); ctx.fill();
      // body — a long silver ribbon tapering to the tail point
      const g = ctx.createLinearGradient(0, -s * 0.10, 0, s * 0.10);
      g.addColorStop(0, rgba([188, 208, 218], a));
      g.addColorStop(0.5, rgba([158, 182, 196], a));
      g.addColorStop(1, rgba([112, 138, 156], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(xs[0] + s * 0.10, ys[0]);
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        ctx.lineTo(xs[i], ys[i] - s * 0.10 * (1 - u * 0.8));
      }
      for (let i = N; i >= 0; i--) {
        const u = i / N;
        ctx.lineTo(xs[i], ys[i] + s * 0.10 * (1 - u * 0.75));
      }
      ctx.closePath(); ctx.fill();
      // silvery midline shimmer
      ctx.strokeStyle = rgba([232, 244, 248], 0.30 * a);
      ctx.lineWidth = Math.max(0.8, s * 0.02);
      ctx.beginPath();
      ctx.moveTo(xs[0], ys[0]);
      for (let i = 1; i <= N; i++) ctx.lineTo(xs[i], ys[i]);
      ctx.stroke();
      // dark flank markings
      ctx.strokeStyle = rgba([64, 88, 106], 0.5 * a);
      ctx.lineWidth = Math.max(0.8, s * 0.015);
      for (let i = 2; i <= N - 2; i += 2) {
        ctx.beginPath();
        ctx.moveTo(xs[i], ys[i] - s * 0.05);
        ctx.lineTo(xs[i] - s * 0.04, ys[i] + s * 0.05);
        ctx.stroke();
      }
      // head crest — long red rays sweeping back from the crown
      ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(red, 0.8 * a);
      ctx.lineWidth = Math.max(0.9, s * 0.022);
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(t * 1.4 + i) * s * 0.05;
        const tipX = s * (0.52 - i * 0.16);
        const tipY = -s * (0.34 + i * 0.13) + sway;
        ctx.beginPath();
        ctx.moveTo(s * 0.88, -s * 0.08);
        ctx.quadraticCurveTo(s * (0.72 - i * 0.10), -s * (0.30 + i * 0.10) + sway, tipX, tipY);
        ctx.stroke();
        ctx.fillStyle = rgba(red, 0.8 * a);
        ctx.beginPath();
        ctx.arc(tipX, tipY, Math.max(1, s * 0.028), 0, Math.PI * 2);
        ctx.fill();
      }
      // pelvic "oars" — two long filaments ending in little paddles
      for (const k of [0, 1]) {
        const sway = Math.sin(t * 1.1 + k * 2) * s * 0.06;
        const ox = s * (0.10 - k * 0.16), oy = s * (0.55 + k * 0.12);
        ctx.strokeStyle = rgba(red, 0.7 * a);
        ctx.lineWidth = Math.max(0.8, s * 0.018);
        ctx.beginPath();
        ctx.moveTo(s * (0.62 - k * 0.08), s * 0.08);
        ctx.quadraticCurveTo(s * (0.42 - k * 0.10), s * 0.35 + sway, ox, oy + sway);
        ctx.stroke();
        ctx.fillStyle = rgba(red, 0.75 * a);
        ctx.beginPath();
        ctx.ellipse(ox, oy + sway, Math.max(1.2, s * 0.045), Math.max(0.9, s * 0.028), 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // large pale eye on the blunt head
      ctx.fillStyle = rgba([232, 244, 248], 0.9 * a);
      ctx.beginPath(); ctx.arc(s * 0.86, ys[0], Math.max(1.6, s * 0.045), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgba([10, 16, 24], a);
      ctx.beginPath(); ctx.arc(s * 0.87, ys[0], Math.max(1, s * 0.028), 0, Math.PI * 2); ctx.fill();
    }

    // Anglerfish — rotund abyss-dweller trailing a bioluminescent lure
    function drawAngler(f, a) {
      const s = f.size, sw = Math.sin(f.tail * 0.7);
      const cb = depth.caustic;
      const flick = Math.sin(f.drift * 2.3) * 0.5 + 0.5;
      // short paddle tail
      ctx.fillStyle = rgba([26, 42, 60], 0.95 * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.36, 0);
      ctx.quadraticCurveTo(-s * 0.58, -s * 0.20 + sw * s * 0.08, -s * 0.64, sw * s * 0.10);
      ctx.quadraticCurveTo(-s * 0.58, s * 0.20 + sw * s * 0.08, -s * 0.36, 0);
      ctx.closePath(); ctx.fill();
      // dorsal spike
      ctx.fillStyle = rgba([22, 36, 54], 0.9 * a);
      ctx.beginPath();
      ctx.moveTo(-s * 0.02, -s * 0.34);
      ctx.lineTo(-s * 0.14, -s * 0.54);
      ctx.lineTo(-s * 0.24, -s * 0.30);
      ctx.closePath(); ctx.fill();
      // rotund, big-headed body
      const g = ctx.createRadialGradient(s * 0.05, -s * 0.10, s * 0.05, 0, 0, s * 0.55);
      g.addColorStop(0, rgba([46, 66, 90], a));
      g.addColorStop(1, rgba([16, 26, 40], a));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 0.48, s * 0.06);
      ctx.bezierCurveTo(s * 0.46, -s * 0.30, s * 0.16, -s * 0.44, -s * 0.10, -s * 0.36);
      ctx.bezierCurveTo(-s * 0.34, -s * 0.28, -s * 0.42, -s * 0.10, -s * 0.40, s * 0.02);
      ctx.bezierCurveTo(-s * 0.38, s * 0.22, -s * 0.10, s * 0.36, s * 0.14, s * 0.32);
      ctx.bezierCurveTo(s * 0.34, s * 0.28, s * 0.46, s * 0.20, s * 0.48, s * 0.06);
      ctx.closePath(); ctx.fill();
      // jaw + needle teeth
      ctx.strokeStyle = rgba([8, 14, 22], 0.9 * a);
      ctx.lineWidth = Math.max(1, s * 0.035);
      ctx.beginPath();
      ctx.moveTo(s * 0.46, s * 0.10);
      ctx.quadraticCurveTo(s * 0.22, s * 0.20, s * 0.02, s * 0.16);
      ctx.stroke();
      ctx.fillStyle = rgba([230, 244, 246], 0.85 * a);
      for (let i = 0; i < 4; i++) {
        const tx = s * (0.38 - i * 0.09);
        const ty = s * (0.135 + i * 0.012);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx - s * 0.022, ty + s * 0.055);
        ctx.lineTo(tx - s * 0.044, ty);
        ctx.closePath(); ctx.fill();
      }
      // small pale eye
      ctx.fillStyle = rgba([196, 224, 228], 0.9 * a);
      ctx.beginPath(); ctx.arc(s * 0.26, -s * 0.10, Math.max(1.2, s * 0.05), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgba([6, 10, 16], a);
      ctx.beginPath(); ctx.arc(s * 0.27, -s * 0.10, Math.max(0.7, s * 0.028), 0, Math.PI * 2); ctx.fill();
      // the lure — a curved illicium ending in a glowing esca
      const lx = s * 0.52, ly = -s * 0.52;
      ctx.strokeStyle = rgba([120, 160, 170], 0.7 * a);
      ctx.lineWidth = Math.max(0.8, s * 0.025);
      ctx.beginPath();
      ctx.moveTo(s * 0.16, -s * 0.34);
      ctx.quadraticCurveTo(s * 0.20, -s * 0.72, lx, ly);
      ctx.stroke();
      const glow = 0.55 + flick * 0.45;
      const lr = Math.max(1.6, s * 0.075);
      ctx.save();
      ctx.shadowColor = rgba(cb, 0.95);
      ctx.shadowBlur = 14 * glow;
      ctx.fillStyle = rgba([210, 250, 240], glow * a);
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const hg = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr * 6);
      hg.addColorStop(0, rgba(cb, 0.30 * glow * a));
      hg.addColorStop(1, rgba(cb, 0));
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(lx, ly, lr * 6, 0, Math.PI * 2); ctx.fill();
    }

    // ext: the creature's outline as [half-width, above, below] in units
    // of its size, for "swimming into shadow" behind text (see below).
    // The whale and anglerfish have none: their bodies are darker than
    // the water, so text in front of them keeps its contrast.
    const SPECIES = {
      fish:      { size: [14, 34],  speed: 0.40, tailSpeed: 0.13,  draw: drawFishClassic, ext: [0.80, 0.45, 0.45] },
      dolphin:   { size: [46, 64],  speed: 0.55, tailSpeed: 0.09,  draw: drawDolphin, calm: true, pitch: 0.09, ext: [1.02, 0.44, 0.44] },
      angelfish: { size: [22, 32],  speed: 0.30, tailSpeed: 0.085, draw: drawAngelfish, ext: [0.68, 0.88, 0.88] },
      ray:       { size: [34, 52],  speed: 0.28, tailSpeed: 0.04,  draw: drawRay, calm: true, pitch: 0, bobScale: 0, ext: [1.0, 0.58, 0.58] },
      seahorse:  { size: [24, 34],  speed: 0.05, tailSpeed: 0.30,  draw: drawSeahorse, pitch: 0, ext: [0.32, 0.62, 0.70] },
      jelly:     { size: [18, 34],  speed: 0.20, tailSpeed: 0.035, draw: drawJelly, drifts: true, ext: [0.70, 0.48, 1.45] },
      angler:    { size: [30, 46],  speed: 0.14, tailSpeed: 0.05,  draw: drawAngler, calm: true },
      oarfish:   { size: [55, 85],  speed: 0.16, tailSpeed: 0.06,  draw: drawOarfish, calm: true, pitch: 0.02, ext: [1.1, 0.76, 0.76] },
      whale:     { size: [85, 130], speed: 0.22, tailSpeed: 0.045, draw: drawWhale, calm: true, pitch: 0.03 }
    };

    // Exact zone ranges as fractions of the dive:
    //   surface 0–20% · open water 20–67.5% · the deep 67.5–100%
    const BANDS = [
      { from: 0.000, to: 0.200, pool: ['fish', 'fish', 'fish', 'fish', 'dolphin', 'fish'] },
      { from: 0.200, to: 0.675, pool: ['ray', 'jelly', 'seahorse', 'whale', 'jelly', 'angelfish', 'seahorse', 'ray'] },
      { from: 0.675, to: 1.000, pool: ['angler', 'angler', 'oarfish', 'angler', 'oarfish', 'angler'] }
    ];
    // full strength inside the band's range, fading out over a short
    // margin beyond it so neighbouring zones cross-fade at the border
    const BAND_FADE = 0.09;
    function bandWeight(i, p) {
      const b = BANDS[i];
      if (p < b.from) return Math.max(0, 1 - (b.from - p) / BAND_FADE);
      if (p > b.to)   return Math.max(0, 1 - (p - b.to) / BAND_FADE);
      return 1;
    }
    function dominantBand(p) {
      let best = 0, bw = -1;
      for (let i = 0; i < BANDS.length; i++) {
        const wgt = bandWeight(i, p);
        if (wgt > bw) { bw = wgt; best = i; }
      }
      return best;
    }

    const creatures = [];
    const fishBubbles = [];

    function makeCreature(bandIdx, species) {
      const def = SPECIES[species];
      const layer = Math.random();                    // 0 = far, 1 = near
      // bigger individuals tend to swim nearer the viewer
      const size = def.size[0] + (def.size[1] - def.size[0]) * (layer * 0.6 + Math.random() * 0.4);
      const dir = Math.random() < 0.5 ? -1 : 1;
      const f = {
        species, def, band: bandIdx, layer, size, dir,
        x: w * (0.04 + Math.random() * 0.92),
        y: h * (0.10 + Math.random() * 0.78),
        speed: def.speed * (0.65 + layer * 0.55) * (0.8 + Math.random() * 0.4),
        bob: Math.random() * Math.PI * 2,
        bobSpeed: 0.008 + Math.random() * 0.01,
        // bobScale flattens the up-down oscillation for gliders (rays)
        bobAmp: (6 + Math.random() * 10) * (def.bobScale !== undefined ? def.bobScale : 1),
        baseY: 0,
        tail: Math.random() * Math.PI * 2,
        tailSpeed: def.tailSpeed * (0.85 + Math.random() * 0.3),
        drift: Math.random() * Math.PI * 2,
        burst: 0,
        skittish: 0.6 + Math.random() * 0.8,
        fade: 0,
        shade: 0,          // 0 in open water → 1 behind text (eased)
        startle: null
      };
      f.baseY = f.y;
      return f;
    }

    function spawnFor(bandIdx) {
      const pool = BANDS[bandIdx].pool;
      return makeCreature(bandIdx, pool[Math.floor(Math.random() * pool.length)]);
    }

    function ensureCreatures(p) {
      const target = Math.max(6, Math.min(14, Math.round(w / 133)));
      while (creatures.length < target) creatures.push(spawnFor(dominantBand(p)));
      creatures.length = Math.min(creatures.length, target);
    }

    // dt: time since the last frame, in 60 fps frames (see draw)
    function updateCreatures(p, dt) {
      ensureCreatures(p);
      const dom = dominantBand(p);
      for (const f of creatures) {
        // fade toward this band's presence at the current depth; once a
        // stray has fully faded out it is reborn IN PLACE (well, at a
        // fresh spot on screen) as a local species, fading back in —
        // so the changing of the guard is always visible
        const wgt = bandWeight(f.band, p);
        f.fade += (wgt - f.fade) * (1 - Math.pow(0.95, dt));
        if (wgt <= 0.01 && f.fade < 0.03 && f.band !== dom && Math.random() < 1 - Math.pow(0.75, dt)) {
          Object.assign(f, spawnFor(dom));
          continue;
        }

        if (f.startle && (f.startle.delay -= dt) <= 0) {
          f.burst = Math.max(f.burst, f.startle.burst);
          if (f.startle.dir) f.dir = f.startle.dir;
          f.startle = null;
        }
        f.burst *= Math.pow(0.955, dt);

        // every creature shies away from the pointer as it sweeps past;
        // the big species drift aside more lazily
        const mdx = f.x - mouse.x, mdy = f.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        const mR = 110 + f.size * 1.2;
        if (md > 0.001 && md < mR) {
          const push = (1 - md / mR) * (f.def.calm ? 0.5 : 1.2) * dt;
          f.x += (mdx / md) * push;
          if (f.def.drifts) f.y -= push * 0.4;
          else f.baseY += (mdy / md) * push;
        }

        if (f.def.drifts) {
          // jellies pulse upward and sway, wrapping top to bottom;
          // a nearby click sends them shooting upward
          f.tail += f.tailSpeed * (1 + f.burst * 2) * dt;
          f.drift += 0.012 * dt;
          const pulse = (Math.sin(f.tail) + 1) * 0.5;
          f.y -= f.speed * (0.4 + pulse) * (1 + f.burst * 8) * dt;
          f.x += Math.sin(f.drift * 0.7) * 0.3 * dt;
          if (f.y < -f.size * 2.4) {
            f.y = h + f.size * 2;
            f.x = w * (0.06 + Math.random() * 0.88);
          }
        } else {
          const sp = f.speed * (1 + f.burst * 4);
          f.tail += (f.tailSpeed + sp * 0.04) * (1 + f.burst * 1.6) * dt;
          f.bob += f.bobSpeed * dt;
          f.baseY += Math.sin(f.bob * 0.43 + f.drift) * 0.12 * dt;  // slow vertical wander
          if (f.baseY < h * 0.08) f.baseY = h * 0.08;
          if (f.baseY > h * 0.90) f.baseY = h * 0.90;
          f.x += f.dir * sp * dt;
          f.y = f.baseY + Math.sin(f.bob) * f.bobAmp;
          // swim clean off one side, return on the other
          const m = f.size * 2.5 + 40;
          if (f.dir > 0 && f.x > w + m) { f.x = -m; f.baseY = h * (0.10 + Math.random() * 0.75); }
          if (f.dir < 0 && f.x < -m)   { f.x = w + m; f.baseY = h * (0.10 + Math.random() * 0.75); }
          // near fish occasionally exhale a bubble
          if (f.layer > 0.55 && f.fade > 0.5 && Math.random() < 0.003 * dt && fishBubbles.length < 20) {
            fishBubbles.push({
              x: f.x + f.dir * f.size * 0.5,
              y: f.y - f.size * 0.1,
              r: 1 + Math.random() * 1.8,
              drift: Math.random() * Math.PI * 2,
              vy: 0.3 + Math.random() * 0.35,
              life: 1
            });
          }
        }
      }
    }

    function drawCreature(f, alphaBase) {
      let a = alphaBase * f.fade;
      // behind text: no brighter than SHADOW_A
      if (f.shade > 0) a += (Math.min(a, SHADOW_A) - a) * f.shade;
      if (a <= 0.015) return;
      ctx.save();
      ctx.translate(f.x, f.y);
      if (!f.def.drifts) {
        ctx.scale(f.dir, 1);
        // gentle pitch with the bob; upright species (sea horse) skip it
        const pitch = (f.def.pitch !== undefined) ? f.def.pitch : 0.05;
        if (pitch) ctx.rotate(Math.sin(f.bob) * pitch);
      }
      f.def.draw(f, a);
      ctx.restore();
    }

    // Click (or tap) near the locals and the small ones scatter — the
    // closest bolt first, rim fish react a beat later; jellies shoot
    // upward. The big species (whale, dolphin, ray, anglerfish,
    // oarfish) are unbothered and glide on.
    window.addEventListener('pointerdown', e => {
      if (!running) return;   // a still or paused ocean doesn't react
      const cx = e.clientX, cy = e.clientY, R = 180;
      for (const f of creatures) {
        if (f.def.calm) continue;
        const d = Math.hypot(f.x - cx, f.y - cy);
        if (d < R) {
          const closeness = 1 - d / R;
          f.startle = {
            delay: Math.round((1 - closeness) * 12 + Math.random() * 8),
            dir: f.def.drifts ? 0 : (f.x >= cx ? 1 : -1),
            burst: Math.min(1, closeness * (0.5 + Math.random() * 0.6) * f.skittish)
          };
        }
      }
    }, { passive: true });

    function drawFishBubbles(dt) {
      const cb = depth.caustic;
      for (let i = fishBubbles.length - 1; i >= 0; i--) {
        const bu = fishBubbles[i];
        bu.y -= bu.vy * dt;
        bu.drift += 0.05 * dt;
        bu.x += Math.sin(bu.drift) * 0.25 * dt;
        bu.r += 0.006 * dt;
        bu.life -= 0.007 * dt;
        if (bu.life <= 0 || bu.y < -10) { fishBubbles.splice(i, 1); continue; }
        ctx.strokeStyle = 'rgba(' + cb[0] + ', ' + cb[1] + ', ' + cb[2] + ', ' + (0.4 * bu.life).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bu.x, bu.y, bu.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(240, 250, 252, ' + (0.35 * bu.life).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(bu.x - bu.r * 0.35, bu.y - bu.r * 0.35, bu.r * 0.22, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* ---- Swimming into shadow ----
       A creature whose outline overlaps a block of text eases down to
       SHADOW_A (0.18) and back up when it swims clear, so the words in
       front keep their contrast while open water stays vivid. Text blocks
       are measured only when the layout may have moved (load, resize,
       fonts, the page changing height, an entrance animation ending), as
       page coordinates; each frame just subtracts the scroll position, so
       drawing never reads layout.
       The navbar is the exception: it is fixed, so its logo and links are
       kept in viewport coordinates (navRects) and count only while the
       bar is still clear over the water (core.js adds .scrolled past 30px,
       and then the bar has its own background). They are measured only
       while it is clear, because its contents glide up as it turns solid.
       The depth gauge (core.js, fixed at the right edge wider than 1100px) is
       always over the water, so its readouts count at every scroll
       position, also in viewport coordinates (gaugeRects). */
    const TEXT_SEL = '.hero-label, .hero-title .line > span, .hero-subtitle, .hero-meta > span, ' +
      '.scroll-hint, .section-header > *, .split-content > :not(.btn), .skill-group-title, .cert-pending, .trunk-index a, .hero-aside-label, .hero-aside-role > *';
    const BOX_SEL = '.btn, .card, .timeline-item, .blog-card, .stat-item, .split-visual, .athletics-visual, ' +
      '.skill-list, .marquee, .footer-content > *, .footer-bottom';
    const navbar = document.querySelector('.navbar');
    // at phone width the links live in the closed full-screen menu (which
    // has its own background when open): only the logo is over the water
    const phoneNav = window.matchMedia('(max-width: 56.25em)');
    const navClear = () => !!navbar && !navbar.classList.contains('scrolled');
    const textRange = document.createRange();
    let textRects = [];
    let navRects = [];
    let gaugeRects = [];
    function measureText() {
      const sy = window.scrollY, out = [];
      const add = r => {
        if (r.width > 0 && r.height > 0) out.push({ l: r.left - 4, r: r.right + 4, t: r.top + sy - 4, b: r.bottom + sy + 4 });
      };
      // headings and paragraphs: the extent of their text, not the full-width block
      document.querySelectorAll(TEXT_SEL).forEach(el => {
        textRange.selectNodeContents(el);
        add(textRange.getBoundingClientRect());
      });
      // panels and buttons: their whole box
      document.querySelectorAll(BOX_SEL).forEach(el => add(el.getBoundingClientRect()));
      textRects = out;
      measureNav();
      measureGauge();
    }
    // Each readout ("0m", the depth, "↓ 24m") as wide as the whole gauge,
    // so a reading that grows a digit while scrolling still counts. Hidden
    // (1100px wide and narrower), the gauge measures to nothing.
    const gauge = document.querySelector('.depth-gauge');
    function measureGauge() {
      const out = [];
      const g = gauge && gauge.getBoundingClientRect();
      if (g && g.width > 0 && g.height > 0) {
        gauge.querySelectorAll(':scope > span').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.height > 0) out.push({ l: g.left - 4, r: g.right + 4, t: r.top - 4, b: r.bottom + 4 });
        });
      }
      gaugeRects = out;
    }
    function measureNav() {
      if (!navClear()) return;   // keep the last clear-bar rects
      const out = [];
      const els = [navbar.querySelector('.nav-logo')];
      if (!phoneNav.matches) els.push(...navbar.querySelectorAll('.nav-links a'));
      for (const el of els) {
        const r = el && el.getBoundingClientRect();
        if (r && r.width > 0 && r.height > 0) out.push({ l: r.left - 4, r: r.right + 4, t: r.top - 4, b: r.bottom + 4 });
      }
      navRects = out;
    }
    // Back at the top the bar turns clear again and its contents glide
    // back down over 0.4 s (--dur-shift, style.css): measure them once
    // they have settled, in case the layout changed meanwhile
    let navWasClear = navClear(), navTimer;
    function watchNav() {
      const clear = navClear();
      if (clear && !navWasClear) {
        window.clearTimeout(navTimer);
        navTimer = window.setTimeout(measureNav, 450);
      }
      navWasClear = clear;
      return clear;
    }
    // A burst of triggers (a row of cards fading in) makes one measurement
    let measureTimer;
    function queueMeasure() {
      window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(() => {
        measureText();
        if (!running) stillFrame();
      }, 150);
    }
    function behindText(f, sy, nav) {
      const e = f.def.ext;
      if (!e) return false;
      const s = f.size;
      const l = f.x - e[0] * s, r = f.x + e[0] * s;
      const top = f.y - e[1] * s, bot = f.y + e[2] * s;
      // the clear navbar and the depth gauge: viewport coordinates, no scroll offset
      if (nav) {
        for (const q of navRects) {
          if (r > q.l && l < q.r && bot > q.t && top < q.b) return true;
        }
      }
      for (const q of gaugeRects) {
        if (r > q.l && l < q.r && bot > q.t && top < q.b) return true;
      }
      const pt = top + sy, pb = bot + sy;
      for (const q of textRects) {
        if (r > q.l && l < q.r && pb > q.t && pt < q.b) return true;
      }
      return false;
    }

    // Motion follows elapsed time, not frame count: dt is the time since
    // the last frame in 60 fps frames (1 at 60 Hz, ~0.34 at 179 Hz), so the
    // ocean keeps the same pace on any monitor. Capped so a long pause
    // (a background tab) doesn't fling creatures across the screen.
    // render(0) redraws without moving anything: a still frame.
    let t = 0;
    let lastFrame = performance.now();
    /* The ripple never switches on or off, or jumps, from one frame to the
       next. Its strength eases toward 1 while the pointer is in the window
       and back to 0 once it has left (15% of the way each 60 fps frame, as
       a creature eases into shadow), and its centre follows the pointer
       with a light ease (half the way each frame). A pointer that turns up
       far from the ripple (back in the window at another edge, or where it
       moved to while a pop-up held the ocean) lets that ripple fade out
       where it is, then the new one fades in at the pointer. A still frame
       has none (stillFrame), so turning Still water off eases it back in. */
    function easeRipple(dt) {
      const here = mouse.x > -9000;
      if (here && ripple.s < 0.01) { ripple.x = mouse.x; ripple.y = mouse.y; }
      const near = here && Math.hypot(mouse.x - ripple.x, mouse.y - ripple.y) < RIPPLE_R * 0.66;
      ripple.s += ((near ? 1 : 0) - ripple.s) * (1 - Math.pow(0.85, dt));
      if (near) {
        const k = 1 - Math.pow(0.5, dt);
        ripple.x += (mouse.x - ripple.x) * k;
        ripple.y += (mouse.y - ripple.y) * k;
      }
    }
    function render(dt) {
      t += 0.008 * dt;
      if (dt > 0) easeRipple(dt);
      ctx.clearRect(0, 0, w, h);

      // Depth-aware light color
      const cr = depth.caustic;
      const strokeA = depth.causticA * (depth.causticMul || 1);
      const nodeA = strokeA * 0.75;

      // ---- Ocean life: update, then draw the FAR layer (behind the
      // light web). Which species appear depends on the scroll depth.
      const depthP = scrollDepth();
      updateCreatures(depthP, dt);
      // into shadow behind text, and out again (at once on a still frame)
      const sy = window.scrollY;
      const nav = watchNav();
      const ease = dt > 0 ? 1 - Math.pow(0.85, dt) : 1;
      for (const f of creatures) f.shade += ((behindText(f, sy, nav) ? 1 : 0) - f.shade) * ease;
      drawFishBubbles(dt);
      for (const f of creatures) {
        if (f.layer <= 0.55) drawCreature(f, 0.45 + f.layer * 0.30);
      }

      // Drift each grid point on layered sine waves (water surface)
      for (const p of points) {
        if (typeof p.bx !== 'number') continue;
        let ox = Math.sin(t * p.speed + p.phase + p.by * 0.012) * p.amp;
        let oy = Math.cos(t * p.speed * 0.85 + p.phase + p.bx * 0.010) * p.amp;

        // Ripple away from the pointer, at its eased strength (none on a
        // still frame; a paused frame drawn again keeps the one it had)
        if (ripple.s > 0.002) {
          const dx = p.bx - ripple.x, dy = p.by - ripple.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RIPPLE_R) {
            const force = (1 - dist / RIPPLE_R) * 26 * ripple.s;
            ox += (dx / (dist || 1)) * force;
            oy += (dy / (dist || 1)) * force;
          }
        }
        p.x = p.bx + ox;
        p.y = p.by + oy;
      }

      // Connect neighbours — the refracted light web on the pool floor
      const cols = points.cols;
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const right = points[i + 1];
        const down = points[i + cols];
        const col = i % cols;

        if (right && col < cols - 1) strokeSeg(p, right);
        if (down) strokeSeg(p, down);
      }

      function strokeSeg(a, b) {
        const midY = (a.y + b.y) / 2;
        const fade = Math.max(0, 1 - midY / (h * 1.15));
        if (fade <= 0.02) return;
        ctx.strokeStyle = 'rgba(' + cr[0] + ', ' + cr[1] + ', ' + cr[2] + ', ' + (strokeA * fade).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const cx = (a.x + b.x) / 2 + Math.sin(t + a.phase) * 6;
        const cy = (a.y + b.y) / 2 + Math.cos(t + b.phase) * 6;
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.stroke();
      }

      // Soft light nodes
      for (const p of points) {
        if (typeof p.x !== 'number') continue;
        const fade = Math.max(0, 1 - p.y / (h * 1.15));
        if (fade <= 0.02) continue;
        ctx.fillStyle = 'rgba(' + cr[0] + ', ' + cr[1] + ', ' + cr[2] + ', ' + (nodeA * fade).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- Ocean life: NEAR layer, sharp and vivid, in front of the web
      for (const f of creatures) {
        if (f.layer > 0.55) drawCreature(f, 0.92);
      }
    }

    /* ---- Still water and pauses ----
       The loop stops while a pop-up or the thank-you box is open
       (body.modal-open), keeping its last frame on screen, and with
       Increase Contrast, Reduce Transparency or reduced motion, where
       style.css hides the canvas (hidden()). When the visitor turns on Still
       water it stops and puts a still frame (stillFrame(), below) in its
       place at once. It restarts with a fresh clock, so nothing jumps. */
    const contrastMore = window.matchMedia('(prefers-contrast: more), (prefers-reduced-transparency: reduce)');
    // Reduced motion is kept in calmOn, which only its change event updates:
    // reading .matches every frame (as held() is) can use up the change
    // before it is announced (Chrome then fires no event), and the event
    // is what stops the loop and clears the canvas at once
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let calmOn = calm.matches;
    const hidden = () => contrastMore.matches || calmOn;
    const held = () => document.body.classList.contains('modal-open') || hidden();
    let frameId = 0;
    function loop(now) {
      frameId = 0;
      if (isStill() || held()) { running = false; return; }
      const dt = Math.min(3, Math.max(0, (now - lastFrame) / (1000 / 60)));
      lastFrame = now;
      render(dt);
      frameId = requestAnimationFrame(loop);
    }
    function wake() {
      if (running || held()) return;
      if (isStill()) { stillFrame(); return; }
      running = true;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(loop);
    }
    // Still water turned on: stop at once and draw the still frame now, so
    // whatever it changes (the pointer's ripple in the light web let go,
    // part-way fades settled) changes with the click, and the first scroll
    // after it only recolours the frame. Turned off: start again.
    function onStill() {
      if (running && isStill()) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        running = false;
      }
      wake();
    }
    // A still frame that matches the depth: each creature shows its zone's
    // presence right away, and one whose zone has passed is replaced by a
    // local (no fading in or out while the water is still)
    function settle(p) {
      ensureCreatures(p);
      const dom = dominantBand(p);
      for (const f of creatures) {
        let wgt = bandWeight(f.band, p);
        if (wgt <= 0.01 && f.band !== dom) {
          Object.assign(f, spawnFor(dom));
          wgt = bandWeight(dom, p);
        }
        f.fade = wgt;
      }
    }
    function stillFrame() {
      if (running || held() || !isStill()) return;
      settle(scrollDepth());
      ripple.s = 0;   // let go of the pointer's ripple with the click (see easeRipple)
      render(0);
    }

    window.addEventListener('hp:still', onStill);
    contrastMore.addEventListener('change', wake);
    // Reduce Motion switched on mid-visit: stop now and clear the canvas,
    // as it is when a page loads with it (style.css hides the canvas too);
    // switched off: start, or draw the still frame
    calm.addEventListener('change', e => {
      calmOn = e.matches;
      if (!calmOn) { wake(); return; }
      cancelAnimationFrame(frameId);
      frameId = 0;
      running = false;
      ripple.s = 0;
      ctx.clearRect(0, 0, w, h);
    });
    // pop-ups: resume when body.modal-open goes (the loop stops by itself when it comes)
    let modalOpen = false;
    new MutationObserver(() => {
      const open = document.body.classList.contains('modal-open');
      if (open !== modalOpen) { modalOpen = open; if (!open) wake(); }
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    // Still: the frame recolours with the depth as the page scrolls. This
    // listener comes after core.js's, so the new depth is already applied.
    let stillQueued = false;
    window.addEventListener('scroll', () => {
      if (running || stillQueued || !isStill()) return;
      stillQueued = true;
      requestAnimationFrame(() => { stillQueued = false; stillFrame(); });
    }, { passive: true });

    // resize() clears the canvas when the size changed. Running, the next
    // frame fills it. Still: the still frame goes straight back. Paused
    // behind a pop-up: the paused frame is drawn again as it was (render(0)
    // moves nothing), so the water behind the scrim never goes blank.
    function redraw() {
      if (running || hidden()) return;
      if (isStill()) { settle(scrollDepth()); ripple.s = 0; }
      render(0);
    }
    window.addEventListener('resize', redraw);
    // Text positions: measured now and whenever the layout may have moved
    window.addEventListener('resize', queueMeasure);
    window.addEventListener('load', queueMeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
    if (window.ResizeObserver) new ResizeObserver(queueMeasure).observe(document.body);
    document.addEventListener('animationend', queueMeasure, true);

    resize();
    measureText();
    if (calmOn) { /* not drawn until reduced motion is turned off */ }
    else if (isStill()) stillFrame();
    else { render(0); wake(); }
  }
});
