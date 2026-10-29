/* ============================================================
   CURSOR (every page, mouse only) — the air-bubble halo around
   the pointer and its sinking droplet trail. Reads window.HP
   from core.js.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const { depth } = window.HP;

  /* ============ BUBBLE CURSOR — a halo around the real pointer + droplet trail ============
     The system pointer always stays (visitors who enlarged or recoloured it
     keep theirs); the bubble is a ring centred on it, moved with transform
     on every mousemove, so it never lags. Off with a touch screen, reduced
     motion, forced colours (High Contrast) and Increase Contrast, also when
     the last three are switched on mid-visit (ui.css hides it at once; here
     body.custom-cursor-on goes, so no droplets start), and on again when
     they are switched off. */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer) return;
  const plainPointer = window.matchMedia('(forced-colors: active), (prefers-contrast: more), (prefers-reduced-motion: reduce)');
  const body = document.body;
  const syncOn = () => body.classList.toggle('custom-cursor-on', !plainPointer.matches);
  syncOn();
  plainPointer.addEventListener('change', syncOn);

  // The bubble: a translucent ring with a light-refraction highlight (ui.css)
  const bubble = document.createElement('div');
  bubble.className = 'cursor-bubble';
  bubble.setAttribute('aria-hidden', 'true');   // pure decoration
  body.appendChild(bubble);

  // The trail: droplets that fade, shrink and sink like water, drawn on a
  // canvas made on the first mouse move (none until the mouse is used).
  // Like the ocean's, it is drawn at the screen's pixel density (up to 2×),
  // so on a high-density screen the droplets are as sharp as the bubble
  // and the water: the canvas holds tw × DPR pixels shown over tw CSS px,
  // and the transform lets the drawing below stay in CSS px. Setting its
  // size clears the canvas and its transform, so both are set together;
  // the density is read again on each resize (zooming the page changes it).
  let trailCanvas = null, tctx = null, tw = 0, th = 0;
  function resizeTrail() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    tw = window.innerWidth;
    th = window.innerHeight;
    trailCanvas.width = Math.round(tw * dpr);
    trailCanvas.height = Math.round(th * dpr);
    trailCanvas.style.width = tw + 'px';
    trailCanvas.style.height = th + 'px';
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function makeTrail() {
    trailCanvas = document.createElement('canvas');
    trailCanvas.id = 'cursor-trail-canvas';
    trailCanvas.setAttribute('aria-hidden', 'true');
    body.appendChild(trailCanvas);
    tctx = trailCanvas.getContext('2d');
    resizeTrail();
    window.addEventListener('resize', resizeTrail);
  }

  let px = -100, py = -100;   // where the last droplet was left
  const drops = [];
  let visible = false;
  let looping = false;
  let lastFrame = 0;

  document.addEventListener('mousemove', e => {
    if (!body.classList.contains('custom-cursor-on')) return;
    const mx = e.clientX, my = e.clientY;
    bubble.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    if (!visible) { visible = true; bubble.style.opacity = '1'; px = mx; py = my; }
    if (!trailCanvas) makeTrail();
    // Spawn droplets along the path, spaced by travel distance
    if (Math.hypot(mx - px, my - py) > 14) {
      const jitter = 5;
      drops.push({
        x: mx + (Math.random() - 0.5) * jitter,
        y: my + (Math.random() - 0.5) * jitter,
        r: 1.6 + Math.random() * 2.2,
        life: 1,
        vy: 0.15 + Math.random() * 0.3   // droplets sink, like water
      });
      px = mx; py = my;
      if (drops.length > 60) drops.splice(0, drops.length - 60);
      if (!looping) { looping = true; lastFrame = performance.now(); requestAnimationFrame(trailLoop); }
    }
  }, { passive: true });

  document.addEventListener('mousedown', () => body.classList.add('cursor-down'));
  document.addEventListener('mouseup', () => body.classList.remove('cursor-down'));

  // Leaving the window (mouseout with nowhere to go): hide until it comes back
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget) return;
    visible = false;
    bubble.style.opacity = '0';
  });

  // The halo swells over what can be clicked (links, buttons, cards that
  // open a pop-up), nothing else; it steps aside over text fields
  const hoverSel = 'a, button, [data-modal]';
  const typeSel = 'input, textarea, select';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(typeSel)) body.classList.add('cursor-typing');
    else if (e.target.closest(hoverSel)) body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    const related = e.relatedTarget;
    if (e.target.closest(typeSel) && !(related && related.closest && related.closest(typeSel))) {
      body.classList.remove('cursor-typing');
    }
    if (e.target.closest(hoverSel) && !(related && related.closest && related.closest(hoverSel))) {
      body.classList.remove('cursor-hover');
    }
  });

  // The droplets carry the depth's caustic light, so they dim with the
  // water. The loop runs only while there are droplets to draw.
  function trailLoop(now) {
    const dt = Math.min(3, Math.max(0, (now - lastFrame) / (1000 / 60)));
    lastFrame = now;
    tctx.clearRect(0, 0, tw, th);
    const cr = depth.caustic;
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.life -= 0.028 * dt;
      d.y += d.vy * dt;
      if (d.life <= 0) { drops.splice(i, 1); continue; }
      tctx.fillStyle = 'rgba(' + cr[0] + ', ' + cr[1] + ', ' + cr[2] + ', ' + (0.45 * d.life).toFixed(3) + ')';
      tctx.beginPath();
      tctx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);
      tctx.fill();
    }
    if (drops.length) requestAnimationFrame(trailLoop);
    else looping = false;
  }
});
