/* ============================================================
   CONTACT FORM (contact page only) — sends each message to a
   private Google Sheet through the Apps Script in js/config.js,
   and falls back to a mailto: draft when no endpoint is set.
   Every outcome is written into the form's live region
   (<p class="form-note" role="status">), so screen readers hear
   it. A failed send keeps the typed text and offers an email link.
   While a message is on its way the Send button fills with water from
   the left, and reads "Message Sent" once it has gone.
   The form shows only once this script has wired it up (html.form-ready);
   until then contact.html shows an email line in its place.
   It also adds the Email card's Copy button, which works without the form.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const { contactEndpoint: CONTACT_ENDPOINT, email: EMAIL } = window.SITE;
  const TIMEOUT_MS = 25000;   // stop waiting for the Apps Script after this

  // Copy, on the Email card: one click puts the address on the clipboard.
  // A drag that starts on the mailto link starts a link drag and selects
  // nothing, and the link opens a mail app many webmail users haven't set
  // up. A real <button>, beside the card's heading rather than inside it
  // (both in .card-title-row), so heading navigation still hears "Email".
  // Only scripts add it; the mailto link stays as it is. Both labels are in
  // the button all along, one shown at a time (css/style.css), so it is as
  // wide as "Copied" from the start and nothing moves when it changes.
  // "Copied" shows for 1.8 s (as the pop-ups' "Link copied"), and a visually
  // hidden live region says "Email address copied": emptied, then filled a
  // beat later, so a second copy is announced again, and emptied once
  // "Copied" goes, so no stale message is left for a screen reader to find.
  // Without the clipboard (refused, or a page that isn't https) a prompt
  // shows the address. Independent of the form, so it runs before the
  // form's check below.
  const mailLink = document.querySelector('.contact-links .card a[href^="mailto:"]');
  const mailCard = mailLink && mailLink.closest('.card');
  const mailTitle = mailCard && mailCard.querySelector('.card-title');
  if (mailTitle) {
    const row = document.createElement('div');
    row.className = 'card-title-row';
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-email';
    copyBtn.setAttribute('aria-label', 'Copy email address');
    copyBtn.innerHTML = '<span class="copy-email-label">Copy</span><span class="copy-email-done" aria-hidden="true">Copied</span>';
    const copyStatus = document.createElement('span');
    copyStatus.className = 'visually-hidden';
    copyStatus.setAttribute('role', 'status');
    copyStatus.setAttribute('aria-live', 'polite');
    mailTitle.before(row);
    row.append(mailTitle, copyBtn);
    mailCard.append(copyStatus);
    // The labels sit at the button's end, flush with the card's right edge.
    // Where the row can't hold both (a large text size on a narrow phone)
    // the button wraps under the heading: .is-wrapped then puts them at its
    // start, in line with "Email" and the address. Checked whenever the
    // row's size changes (width, text size, the web fonts arriving).
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        const wrapped = copyBtn.getBoundingClientRect().top >= mailTitle.getBoundingClientRect().bottom - 1;
        row.classList.toggle('is-wrapped', wrapped);
      }).observe(row);
    }
    let copiedTimer, copyStatusTimer;
    copyBtn.addEventListener('click', () => {
      const copied = navigator.clipboard ? navigator.clipboard.writeText(EMAIL) : Promise.reject();
      copied.then(() => {
        copyBtn.classList.add('is-copied');
        window.clearTimeout(copyStatusTimer);
        copyStatus.textContent = '';
        copyStatusTimer = window.setTimeout(() => { copyStatus.textContent = 'Email address copied'; }, 100);
        window.clearTimeout(copiedTimer);
        copiedTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyStatus.textContent = '';
        }, 1800);
      }, () => window.prompt('Copy this email address:', EMAIL));
    });
  }

  const form = document.getElementById('contact-form');
  if (!form) return;
  const sendBtn = form.querySelector('button[type="submit"]');

  // Pasted addresses come in wrappers: "Jane Smith <jane@co.com>",
  // mailto:jane@co.com?subject=…, quotes or brackets, a full stop or comma
  // from a sentence, no-break or zero-width spaces (from a PDF or a web
  // page). Keep the address; the browser's own email check still runs on
  // what is left, so nothing it rejects gets through. Tidied when the field
  // changes and on Send's click, which comes before that check (Enter in a
  // field clicks Send too); the field then shows the address that is sent.
  // Only a value that check rejects is touched, so an address it accepts is
  // sent as typed, even one starting with a quote ('jane@co.com is valid).
  const emailEl = form.elements.email;
  function tidyEmail() {
    if (!emailEl.validity.typeMismatch) return;
    const v = emailEl.value;
    let s = v.replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/[\u00a0\u2000-\u200a\u202f]/g, ' ').trim();
    const inAngles = s.match(/<\s*([^<>\s]+@[^<>\s]+?)\s*>/);
    if (inAngles) s = inAngles[1];
    if (/^mailto:/i.test(s)) s = s.slice(7).split('?')[0];
    s = s.replace(/^["'(\[<]+|["')\]>.,;:]+$/g, '');
    if (s !== v) emailEl.value = s;
  }
  emailEl.addEventListener('change', tidyEmail);
  sendBtn.addEventListener('click', tidyEmail);

  // The live region ships in the HTML (one added later may never be
  // announced); this only rebuilds it if the markup ever loses it.
  let note = form.querySelector('.form-note');
  if (!note) {
    note = document.createElement('p');
    note.className = 'form-note';
    note.setAttribute('role', 'status');
    note.setAttribute('aria-live', 'polite');
    form.appendChild(note);
  }

  // Writes into the live region. kind: 'error', 'success', 'sending' or ''
  // (plain); parts: strings and DOM nodes. It is emptied first and filled a
  // moment later, so the same message twice in a row is announced again.
  // The note sits under the full-width Send button, so on a phone it can
  // land below the fold: once filled, all of it is scrolled into view
  // (focus stays where it is, on Send). 'sending' holds only a visually
  // hidden line, so it is not scrolled to.
  let noteTimer;
  function setNote(kind, ...parts) {
    window.clearTimeout(noteTimer);
    note.textContent = '';
    note.className = 'form-note' + (kind ? ' ' + kind : '');
    if (parts.length) noteTimer = window.setTimeout(() => {
      note.append(...parts);
      if (kind === 'sending') return;
      const reduce = window.HP && window.HP.reducedMotion;
      note.scrollIntoView({ block: 'nearest', behavior: reduce ? 'instant' : 'smooth' });
    }, 100);
  }
  // While a send is under way, sighted visitors see Send fill with water
  // and read "Sending…".
  // A screen reader may not say that (VoiceOver doesn't announce a focused
  // button's new name, and after Enter in a field focus isn't on the
  // button at all), so the live region says it too, in a visually hidden
  // line (.form-note.sending keeps the note's empty spacing): nothing on
  // screen changes, and the result replaces it.
  function sendingNote() {
    const line = document.createElement('span');
    line.className = 'visually-hidden';
    line.textContent = 'Sending your message…';
    setNote('sending', line);
  }

  // "<what happened> Your text is still in the form — <retry>, or email me
  // at <link>." The link is a real node, never HTML pasted into a string.
  function sendFailed(what, retry) {
    const mail = document.createElement('a');
    mail.href = 'mailto:' + EMAIL;
    mail.textContent = EMAIL;
    setNote('error', what + ' Your text is still in the form\u00a0— ' + retry + ', or email me at ', mail, '.');
  }
  const offline = () => sendFailed('You’re offline, so your message wasn’t sent.',
    'reconnect and press Send message again');

  // The thank-you box — reuses the site's modal styling. While it is
  // open the page behind is inert; closing it returns focus to Send.
  // Back closes it, as it closes a pop-up (Android's Back button, a swipe
  // back), rather than leaving the page: it opens with a history entry at
  // the same address ({ thanks: 1 }); closed with ✕, Escape or the
  // backdrop, it steps off that entry itself. Forward opens it again.
  let thanksBox = null;
  let thanksAt = -Infinity;   // when the box last opened
  let releasePage = null;
  const inertOutside = (window.HP && window.HP.inertOutside) || (() => () => {});
  const onThanksEntry = () => !!(history.state && history.state.thanks);
  const thanksOpen = () => !!thanksBox && thanksBox.classList.contains('open');
  // A page loaded afresh onto that entry (reloaded with the box open) has
  // no box open: drop the mark, so nothing steps back across pages later
  if (onThanksEntry()) { try { history.replaceState(null, ''); } catch (e) { /* history blocked */ } }
  window.addEventListener('popstate', () => {
    const want = onThanksEntry();
    if (want === thanksOpen()) return;
    if (want) showThanks();
    else closeThanks(true);
  });
  // fromHistory: Back did it, so the entry is already gone
  function closeThanks(fromHistory) {
    if (!thanksOpen()) return;
    thanksBox.classList.remove('open');
    document.body.classList.remove('modal-open');
    // Lift inert first: an inert element can't take focus
    if (releasePage) { releasePage(); releasePage = null; }
    if (sendBtn) sendBtn.focus();
    // ...and leave a trace on the page that the message went (Send reads
    // "Send message" again: the note says it from here on)
    water.reset();
    setNote('success', 'Message Sent\u00a0— Thank You.');
    if (!fromHistory && onThanksEntry()) history.back();
  }
  function showThanks() {
    if (!thanksBox) {
      thanksBox = document.createElement('div');
      // is-compact: a small centred box, also on phones (not a bottom sheet)
      thanksBox.className = 'modal-backdrop is-compact';
      // colours come from css/ui.css (.thanks-icon: an aqua ring and check)
      thanksBox.innerHTML =
        '<div class="modal-panel is-compact" role="dialog" aria-modal="true" aria-label="Message sent" tabindex="-1">' +
        // the close mark as an icon, as in the pop-ups (js/modals.js)
        '<button class="modal-close" type="button" aria-label="Close">' +
        '<svg class="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="thanks-icon" aria-hidden="true" focusable="false">' +
        '<circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="2.5" fill="currentColor" fill-opacity="0.08"/>' +
        '<path class="thanks-check" d="M20 33 L28.5 41.5 L44 25" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<h2 class="modal-title">Message sent</h2>' +
        '<p class="thanks-text">Your message is on its way&nbsp;&mdash; I&rsquo;ll read it and get back to you soon.</p>' +
        '</div>';
      document.body.appendChild(thanksBox);
      // Let the browser style it closed first: a box opened in the same
      // moment it is added has no "before" state, so it would appear at
      // once instead of rising in like the other pop-ups
      void thanksBox.offsetWidth;
      thanksBox.querySelector('.modal-close').addEventListener('click', () => closeThanks());
      // A double-click on Send whose answer comes back fast: its second
      // click lands on the scrim of the box it opened. As for the pop-ups
      // (js/modals.js), the second click of a double-click, or any click in
      // the first 0.4 s, doesn't close it (nor its mousedown take focus).
      const echo = e => e.detail > 1 || performance.now() - thanksAt < 400;
      thanksBox.addEventListener('mousedown', e => { if (e.target === thanksBox && echo(e)) e.preventDefault(); });
      thanksBox.addEventListener('click', e => { if (e.target === thanksBox && !echo(e)) closeThanks(); });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && thanksOpen()) closeThanks();
      });
    }
    if (!onThanksEntry()) {
      try { history.pushState({ thanks: 1 }, ''); } catch (e) { /* history blocked: Back leaves the page, as before */ }
    }
    thanksAt = performance.now();
    thanksBox.classList.add('open');   // visible at once (ui.css), so focus can land
    document.body.classList.add('modal-open');
    if (!releasePage) releasePage = inertOutside(thanksBox);
    thanksBox.querySelector('.modal-panel').focus();
  }

  // `required` accepts a field of only spaces, which would send an empty
  // name or message. Such a field gets the browser's own message for an
  // empty field and focus, like an empty one; typing in it clears the
  // message again. The message is read from a blank required field of the
  // same kind, so it is worded and translated as the browser words it for
  // the other fields ("Please fill out this field." in Chrome and Edge).
  const mustHaveText = ['name', 'message'].map(n => form.elements[n]).filter(Boolean);
  mustHaveText.forEach(el => el.addEventListener('input', () => el.setCustomValidity('')));
  const emptyMessage = el => {
    const probe = document.createElement(el.tagName === 'TEXTAREA' ? 'textarea' : 'input');
    probe.required = true;
    return probe.validationMessage || 'Please fill out this field.';
  };
  function blankField() {
    const el = mustHaveText.find(f => f.value.trim() === '');
    if (!el) return false;
    el.setCustomValidity(emptyMessage(el));
    el.focus();
    el.reportValidity();   // the browser's bubble, as for an empty field
    return true;
  }

  // Send as a gauge. While a message is on its way water runs into the
  // button from the left (css/style.css, .is-sending): --p creeps towards
  // the end for as long as the wait lasts (92% of the way after a long
  // wait, never there) and runs to the end when the reply arrives, so the
  // bar is full at the moment the message has gone, however long that took.
  // A reply that comes back at once still gets 0.7 s of filling, so the
  // bar is seen. Then the button reads "Message sent"; a failed send drains
  // it. Both labels are in the button (foam on the empty pill, dark on the
  // water); the second is hidden from screen readers, which get the first.
  const water = (() => {
    const idle = sendBtn.textContent;
    const base = document.createElement('span'), fill = document.createElement('span'), over = document.createElement('span'), wave = document.createElement('span');
    base.className = 'send-label'; fill.className = 'send-fill'; over.className = 'send-fill-label'; wave.className = 'send-wave';
    fill.setAttribute('aria-hidden', 'true'); wave.setAttribute('aria-hidden', 'true'); fill.append(over);
    let p = 0, raf = 0, t0 = 0, back = 0;
    const set = x => { p = x; sendBtn.style.setProperty('--p', x.toFixed(4)); };
    const say = t => { base.textContent = t; over.textContent = t; };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    // from where it is to `to` in `ms`, easing out; resolves when there
    const run = (to, ms) => new Promise(done => {
      stop();
      const from = p, s0 = performance.now();
      (function step(now) { const k = Math.min(1, (now - s0) / ms); set(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; done(); } })(s0);
    });
    function reset() { stop(); window.clearTimeout(back); sendBtn.classList.remove('is-sending', 'is-sent'); sendBtn.style.removeProperty('--p'); sendBtn.textContent = idle; }
    return {
      start() {
        reset(); sendBtn.textContent = ''; sendBtn.append(base, fill, wave); say('Sending\u2026');
        sendBtn.classList.add('is-sending'); set(0); t0 = performance.now();
        (function creep(now) { set(0.92 * (1 - Math.exp(-(now - t0) / 1800))); raf = requestAnimationFrame(creep); })(t0);
      },
      // the reply is in: fill to the end (after at least 0.7 s of filling in all)
      finish() { stop(); return new Promise(done => window.setTimeout(done, Math.max(0, 700 - (performance.now() - t0)))).then(() => run(1, 350)); },
      sent() { say('Message Sent\u00a0\u2014 Thank You'); sendBtn.classList.remove('is-sending'); sendBtn.classList.add('is-sent'); back = window.setTimeout(reset, 6000); },
      fail() { return run(0, 300).then(reset); },
      reset
    };
  })();
  form.addEventListener('input', () => { if (sendBtn.classList.contains('is-sent')) water.reset(); });

  let sending = false;
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Send stays focusable while sending (aria-disabled, not disabled, so
    // focus doesn't fall to the page); this stops a second press sending twice
    if (sending) return;
    if (blankField()) return;
    const fields = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim(),
      // the spam trap, under the key the Apps Script checks
      company: form.elements.hp_note_7 ? form.elements.hp_note_7.value : ''
    };

    // No endpoint configured yet — fall back to a plain email draft
    if (!CONTACT_ENDPOINT) {
      const body = encodeURIComponent(fields.message) + '%0D%0A%0D%0A— ' +
        encodeURIComponent(fields.name) + ' (' + encodeURIComponent(fields.email) + ')';
      window.location.href = 'mailto:' + EMAIL + '?subject=' +
        encodeURIComponent(fields.subject || 'Hello from your portfolio') + '&body=' + body;
      setNote('success', 'Opening your email client…');
      return;
    }

    if (!navigator.onLine) { offline(); return; }

    sending = true;
    sendBtn.setAttribute('aria-disabled', 'true');
    water.start();
    sendingNote();

    let sent = false;
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), TIMEOUT_MS);
    fetch(CONTACT_ENDPOINT, { method: 'POST', body: JSON.stringify(fields), signal: abort.signal })
      .then(r => r.json())
      .then(res => {
        if (!res || res.result !== 'success') throw new Error((res && res.message) || 'send failed');
        sent = true;
        // the bar runs to its end, the button says so, and then the dialog
        // rises (closing it leaves the success note under the button)
        return water.finish().then(() => {
          form.reset();
          setNote('');
          water.sent();
          return new Promise(done => window.setTimeout(done, 900));
        }).then(showThanks);
      })
      .catch(err => {
        if (sent) { console.error(err); return; }   // it went; only the thank-you box failed
        water.fail();
        if (err && err.name === 'AbortError') {
          sendFailed('No reply from the server after ' + TIMEOUT_MS / 1000 +
            ' seconds, so your message may not have been sent.', 'press Send message to try again');
        } else if (!navigator.onLine) {
          offline();
        } else {
          sendFailed('Your message wasn’t sent.', 'press Send message to try again');
        }
      })
      .finally(() => {
        window.clearTimeout(timer);
        sending = false;
        sendBtn.removeAttribute('aria-disabled');
      });
  });

  // Wired up: swap the email line for the form (css/style.css). Until
  // then, or if this script or config.js never runs, the form stays
  // hidden, so it can't fall back to a native post that goes nowhere.
  document.documentElement.classList.add('form-ready');
});
