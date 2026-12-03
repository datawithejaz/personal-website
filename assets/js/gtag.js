/**
 * gtag.js: cookie consent and the GA4 loader (external file, CSP has no inline scripts).
 *
 * How it works:
 * 1. Nothing from Google loads until the visitor presses Accept on the banner.
 * 2. The choice is saved in localStorage under "dwe-consent" ("granted" or "denied").
 * 3. The "Cookie settings" button in every footer reopens the banner.
 * 4. Analytics only records on the live domain, so local previews and test
 *    runs never send page views to the real property.
 * 5. site.js sends click events through window.dweTrack(), which does nothing
 *    unless consent was given.
 */
(function () {
  'use strict';

  var GA_ID = 'G-WT18W4WQLE';
  var KEY = 'dwe-consent';
  var LIVE = location.hostname === 'datawithejaz.com' || location.hostname === 'www.datawithejaz.com';

  var gaLoaded = false;   // true once the Google script tag has been added
  var banner = null;      // the banner element while it is on screen
  var opener = null;      // the button that reopened the banner, to hand focus back

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // ---------- Saved choice ----------
  // localStorage can throw in private mode, so every call is wrapped.
  function readChoice() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) { /* choice lasts for this page only */ }
  }

  var choice = readChoice();   // "granted", "denied" or null (not asked yet)

  // ---------- GA4 ----------
  function loadGA() {
    window['ga-disable-' + GA_ID] = !LIVE;   // never record off the live domain
    if (gaLoaded) return;
    gaLoaded = true;
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Stops GA for the rest of this page and removes its cookies.
  function stopGA() {
    window['ga-disable-' + GA_ID] = true;
    var domains = ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  // Used by site.js. Sends a GA4 event only when the visitor accepted cookies.
  window.dweTrack = function (name, params) {
    if (choice !== 'granted') return;
    gtag('event', name, params || {});
  };

  // ---------- Banner ----------
  function makeButton(label, value) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cc-btn';
    b.textContent = label;
    b.addEventListener('click', function () { decide(value); });
    return b;
  }

  function showBanner() {
    if (banner) { banner.focus(); return; }

    banner = document.createElement('section');
    banner.className = 'cc';
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.tabIndex = -1;

    var text = document.createElement('p');
    text.className = 'cc-text';
    text.textContent = 'I use Google Analytics cookies to see which pages and links get used. They are only set if you accept.';

    var row = document.createElement('div');
    row.className = 'cc-row';
    // Same style for both buttons, so neither choice is pushed
    row.appendChild(makeButton('Decline', 'denied'));
    row.appendChild(makeButton('Accept', 'granted'));

    banner.appendChild(text);
    banner.appendChild(row);
    // First in the page, so keyboard users reach it before the navigation
    document.body.insertBefore(banner, document.body.firstChild);
  }

  function hideBanner() {
    if (!banner) return;
    banner.parentNode.removeChild(banner);
    banner = null;
    if (opener) { opener.focus(); opener = null; }
  }

  function decide(value) {
    choice = value;
    saveChoice(value);
    if (value === 'granted') loadGA(); else stopGA();
    hideBanner();
  }

  // ---------- Start ----------
  if (choice === 'granted') loadGA();

  function ready() {
    if (choice !== 'granted' && choice !== 'denied') showBanner();

    // Footer "Cookie settings" buttons reopen the banner
    document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
      btn.hidden = false;
      btn.addEventListener('click', function () {
        opener = btn;
        showBanner();
        banner.focus();
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
