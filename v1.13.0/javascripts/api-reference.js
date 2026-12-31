/*
  THE STANDARD API REFERENCE SCRIPT. THE SAME FILE IN EVERY MIRANTIS DOCS REPO
  THAT HAS A SCALAR API PAGE (k0rdent AI, staging, MKE). Master copy:
  docs-fleet/theme/javascripts/api-reference.js. Do not edit a repo's copy;
  per-site choices are settings in mkdocs.yml (extra.api_reference), passed in
  through the mount element in custom_theme/api-reference.html.

  Renders the API reference, and lives in extra_javascript rather than in the
  page's own template.

  WHY IT IS HERE AND NOT IN docs/custom_theme/api-reference.html.

  It was in that template's {% block scripts %} until 2026-12-05, and the
  reference appeared on a direct load or a refresh and never when a reader
  arrived by a link from another page. Measured in a browser that day, on the
  page reached by following the link from the API keys page:

      mount div present           true
      scalar <script src> in DOM  false
      window.Scalar loaded        false

  navigation.instant swaps the content region and does NOT bring across the
  page's scripts block, so neither the renderer nor the code calling it existed
  on the page at all. Two earlier attempts to fix this from inside that block
  (waiting for the bundle, then adding a second trigger) could not have worked:
  the block is never on the page to run.

  Files in extra_javascript are loaded once, by the base template, and survive
  every later instant navigation. document$ then fires on each page.

  THE 3.7 MB BUNDLE STILL LOADS ON THIS PAGE ALONE. It is injected on demand,
  only when the mount element is found, and only once per session. That was the
  original reason for putting any of this in a per-page template, and it is
  preserved here without depending on per-page scripts running.
*/
(function () {
  "use strict";

  var bundlePromise = null;

  function loadBundle(src) {
    if (window.Scalar && window.Scalar.createApiReference) {
      return Promise.resolve();
    }
    if (bundlePromise) return bundlePromise;

    bundlePromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        bundlePromise = null;            // let a later visit try again
        reject(new Error("could not load " + src));
      };
      document.head.appendChild(s);
    });
    return bundlePromise;
  }

  function draw(mount) {
    window.Scalar.createApiReference(mount, {
      url: mount.dataset.spec,

      // Dark only, to match the site. forceDarkModeState pins it so the
      // renderer does not offer its own light/dark control, which would
      // disagree with a site that has no such control.
      darkMode: true,
      forceDarkModeState: "dark",
      hideDarkModeToggle: true,

      // The site sets its own typefaces. withDefaultFonts would pull Scalar's
      // instead and the reference would not match the prose.
      withDefaultFonts: false,

      // The specification's Download button. Per site, from mkdocs.yml
      // extra.api_reference.download (via the mount element; see
      // api-reference.html): "none" (the default) hides it; "yaml" or "json"
      // offers the file. MKE keeps it ("yaml"): its readers had one under Redoc.
      documentDownloadType: mount.dataset.download || "none",

      layout: "modern",
      showSidebar: true,

      // Whether operations flagged x-internal in the specification are shown.
      // Per site, from mkdocs.yml extra.api_reference.show_internal (default
      // false, Scalar's own default). k0rdent AI sets it true; the reason is
      // written beside that setting in its mkdocs.yml, because it is about
      // that API, not about this file.
      showInternal: mount.dataset.showInternal === "true",

      // Scalar's "try it" feature defaults to routing requests through a proxy
      // at api.scalar.com. Empty means the browser calls the API directly,
      // which for a private API means it simply fails rather than sending the
      // request and any credentials to a third party.
      proxyUrl: "",

      // Without this the page carries a button that opens OUR specification in
      // Scalar's hosted client at client.scalar.com, passing the
      // specification's own URL as a query parameter.
      hideClientButton: true,

      // Scalar's own hosted services stay off this page. "Ask AI" / "Ask AI
      // Agent" sends the reader's question, with our specification, to
      // Scalar's agent; "Generate MCP" / "Connect MCP" (and its VS Code and
      // Cursor shortcuts) sends readers to Scalar to build an MCP server from
      // it. The site's CSP blocks api.scalar.com, so the agent could not work
      // here anyway. Developer Tools (Configure / Share / Deploy) is Scalar's
      // own toolbar for its hosted product; it appears on localhost by default.
      agent: { disabled: true },
      mcp: { disabled: true },
      showDeveloperTools: "never",

      // "Test Request" sends the request from the reader's browser straight to
      // the API (or their own cluster). This page's CSP (connect-src, in
      // main.html) allows only this site and its analytics and error hosts, so
      // the browser blocks every such request: the button could never work.
      hideTestRequestButton: true,

      // Scalar in the site's own colours and fonts, so the reference reads as part of the
      // page: Material's slate page and code colours, the product accent (extra.accent, set
      // by main.html as --mdt-accent) and the site's link colour. All taken from the page's
      // own CSS variables, so this file is the same on every site with an API page.
      customCss: [
        ":root, .scalar-app {",
        "  --scalar-font: 'Overpass', system-ui, sans-serif;",
        "  --scalar-font-code: 'Roboto Mono', ui-monospace, monospace;",
        "}",
        ".dark-mode {",
        "  --scalar-background-1: var(--md-default-bg-color);",
        "  --scalar-background-2: var(--md-code-bg-color);",
        "  --scalar-background-3: hsl(225 15% 22%);",
        "  --scalar-color-accent: var(--mdt-accent);",
        "  --scalar-link-color: var(--md-typeset-a-color);",
        "}",
      ].join("\n"),
    });

    removeAgentButton(mount);
  }

  function boot() {
    var mount = document.getElementById("k0-api-reference");
    if (!mount) return;                   // every other page on the site
    if (mount.dataset.rendered) return;   // already drawn, do not stack a copy
    mount.dataset.rendered = "1";

    loadBundle(mount.dataset.bundle)
      .then(function () { draw(mount); })
      .catch(function (err) {
        delete mount.dataset.rendered;
        console.error("API reference: " + err.message);
      });
  }

  /*
    Scalar 1.63.0 renders an "Ask AI" button in its sidebar and offers no
    option to hide it. Clicking it issues requests to api.scalar.com, which is
    a third party. The button carries
    no stable identifier, only a Vue scope attribute and utility classes, so a
    CSS selector would break silently on the next upgrade of the vendored
    bundle. It is matched on its text instead, and an observer re-applies the
    removal because Scalar renders its sidebar asynchronously.

    If a later version of Scalar grows a real option for this, use the option
    and delete all of it.
  */
  function removeAgentButton(root) {
    var strip = function () {
      root.querySelectorAll("button").forEach(function (b) {
        if (/ask ai/i.test(b.textContent || "")) b.remove();
      });
    };
    strip();
    new MutationObserver(strip).observe(root, { childList: true, subtree: true });
  }

  // document$ on every navigation, instant or not. The direct call covers a
  // load where this file finishes after document$ has already fired.
  if (typeof document$ !== "undefined") {
    document$.subscribe(boot);
  } else {
    document.addEventListener("DOMContentLoaded", boot);
  }
  boot();
})();
