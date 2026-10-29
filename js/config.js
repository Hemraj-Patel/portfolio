/* ============================================================
   SITE SETTINGS — values that may change, kept in one place.
   Loaded first on every page; the other scripts read window.SITE.
   (The same email also appears in partials/footer.html and
   contact.html, which are plain HTML.)
   ============================================================ */

window.SITE = {
  // Shown as the fallback when the contact form cannot send
  email: 'Hemraj@osiris.cyber.nyu.edu',

  // Google Apps Script web-app URL (ends in /exec). Each message
  // appends a row to a private Google Sheet and emails an alert.
  // Leave it empty and the form opens a mailto: draft instead.
  contactEndpoint: 'https://script.google.com/macros/s/AKfycbxHk5grd4mDCi_9Q0HKVoQFFxxVBX0AjBbPUyFJjGPNaoIXavZRu0-itytPPKfpofyX/exec'
};
