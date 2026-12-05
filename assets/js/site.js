// datawithejaz.com site script (v9 build, December 2026).
// 1. Scroll reveal  2. Status strip auto-hide  3. Invite form  4. Copy buttons
// 5. Click tracking (GA4 events, only after cookie consent)  6. Builds filter tabs
(function () {
  'use strict';

  // Sends one GA4 event, "key_link_click". window.dweTrack lives in gtag.js
  // and does nothing unless the visitor accepted cookies.
  function track(name, position, url) {
    if (typeof window.dweTrack !== 'function') return;
    window.dweTrack('key_link_click', {
      link_name: name,
      link_position: position || '',
      link_url: (url || '').replace(/[?&]utm_.*$/, '')   // UTM tags dropped: GA4 cuts values at 100 characters
    });
  }

  // ---------- 1. Scroll reveal ----------
  // Adds .in to .reveal elements as they scroll into view.
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el, i) {
      // Small stagger for siblings inside the same grid
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
      setTimeout(function () { el.style.transitionDelay = ''; }, 1600);
    });
  }

  // ---------- 2. Status strip auto-hide ----------
  // <div class="status" data-until="2026-12-11"> stays visible through that
  // date (UK time is close enough) and hides from the next day, so the page
  // never shows a stale "Next" event.
  document.querySelectorAll('[data-until]').forEach(function (el) {
    var until = el.getAttribute('data-until');           // "YYYY-MM-DD"
    var now = new Date();
    var today = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');
    if (today > until) el.hidden = true;                  // string compare works for ISO dates
  });

  // ---------- 3. Invite form (Web3Forms) ----------
  var form = document.getElementById('invite-form');
  var done = document.getElementById('invite-done');
  var error = document.getElementById('invite-error');

  function showDone() {
    if (!form || !done) return;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  }

  // Without JS the form posts normally and Web3Forms redirects back to
  // /speaking/?sent=1#invite. Show the thanks message in that case too.
  if (/[?&]sent=1\b/.test(window.location.search)) showDone();

  if (form && window.fetch && window.FormData) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var button = form.querySelector('button[type="submit"]');
      error.hidden = true;
      button.disabled = true;

      // Send as JSON so the page does not reload
      var data = Object.fromEntries(new FormData(form));
      delete data.redirect;  // the redirect is only for the no-JS path

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json().then(function (json) { return { ok: res.ok, json: json }; }); })
        .then(function (r) {
          if (r.ok && r.json && r.json.success) {
            form.reset();
            showDone();
            track('invite_form_sent', 'speaking_invite_form', window.location.pathname);
          }
          else { throw new Error('not sent'); }
        })
        .catch(function () {
          error.hidden = false;
          button.disabled = false;
        });
    });
  }

  // ---------- 4. Copy buttons (speaker kit) ----------
  // <button class="copy-btn" data-copy="id-of-block">Copy</button>
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-copy'));
      if (!target || !navigator.clipboard) return;
      var text = target.innerText.trim();
      navigator.clipboard.writeText(text).then(function () {
        var label = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = label; btn.classList.remove('done'); }, 1800);
      });
    });
  });

  // ---------- 5. Click tracking ----------
  // Any element with data-track="name" (and data-track-pos="where on the page")
  // sends a key_link_click event. One listener covers every page.
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-track]') : null;
    if (!el) return;
    track(
      el.getAttribute('data-track'),
      el.getAttribute('data-track-pos'),
      el.getAttribute('href') || window.location.pathname
    );
  });

  // ---------- 6. Builds filter tabs ----------
  // <div data-filter hidden> holds buttons with data-filter-btn="all|projects|...".
  // Cards carry data-cat. The tabs start hidden, so without JavaScript every
  // card shows; here we reveal the tabs and hide cards outside the chosen type.
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    var buttons = filter.querySelectorAll('[data-filter-btn]');
    var cards = document.querySelectorAll('.build-list [data-cat]');
    var status = document.querySelector('[data-filter-status]');
    filter.hidden = false;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter-btn');
        var shown = 0;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        cards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.hidden = !match;
          if (match) { shown++; card.classList.add('in'); }   // skip the fade so cards don't flash in
        });
        // Read out the result for screen reader users
        if (status) status.textContent = 'Showing ' + shown + ' of ' + cards.length + ' builds' + (cat === 'all' ? '' : ': ' + btn.textContent.trim());
      });
    });
  }
})();
