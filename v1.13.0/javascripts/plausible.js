// docs/javascripts/plausible.js -- Plausible analytics for docs.k0rdent.io
// Canonical copy: /home/john/code/docs-fleet/plausible/. Same behavior as the
// official snippet (official-docs.k0rdent.io.html), rewritten to load from mkdocs
// extra_javascript.
(function () {
  // Load once, even if mkdocs navigation.instant re-runs scripts.
  if (window.__plausibleLoaded) return;
  window.__plausibleLoaded = true;

  // Queue stub, defined BEFORE the script loads (as in the official snippet),
  // so plausible('Event', ...) calls from other scripts are queued, not lost.
  window.plausible = window.plausible || function () {
    (plausible.q = plausible.q || []).push(arguments);
  };
  plausible.init = plausible.init || function (opts) {
    plausible.o = opts || {};
  };
  plausible.init(); // server-side config is baked into the pa-... script

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://plausible.io/js/pa-Xi7nR1a8jzyurDX76fr59.js';
  document.head.appendChild(s);
})();
