/* The standard Mirantis docs header: behaviour (the same file on every Mirantis docs site).
 * Markup: custom_theme/partials/header.html. Styles: stylesheets/header.css.
 *
 * Everything runs on Material's document$ observable, which fires on the first load and again
 * after every navigation.instant page swap, so nothing is lost when only the page body changes.
 * Each step is safe to run twice.
 */
(function () {
  if (window.__mdtLoaded) return;
  window.__mdtLoaded = true;

  /* 1. Version selector.
   * Material builds .md-version after fetching versions.json and puts it inside the first title
   * topic, which fades out when the page title takes over on scroll. Move it to its own place in
   * the header row, before search. Then copy its links into the drawer for phones and tablets. */
  function placeVersion() {
    var inner = document.querySelector(".mdt-header .md-header__inner");
    if (!inner) return false;
    var version = inner.querySelector(".md-version");
    if (!version) return false;
    if (version.parentElement !== inner) {
      var search = inner.querySelector('.md-header__button[for="__search"]');
      inner.insertBefore(version, search || null);
      version.classList.add("mdt-version");
      fitName();
    }
    drawerVersion(version);
    return true;
  }

  function drawerVersion(version) {
    var title = document.querySelector(".md-nav--primary > .md-nav__title");
    if (!title || title.parentElement.querySelector(".mdt-drawer-version")) return;
    var current = version.querySelector(".md-version__current");
    var links = version.querySelectorAll(".md-version__list a");
    if (!current || !links.length) return;

    var box = document.createElement("details");
    box.className = "mdt-drawer-version";
    var summary = document.createElement("summary");
    summary.textContent = "Version: " + current.textContent.trim();
    box.appendChild(summary);
    var list = document.createElement("ul");
    var here = current.textContent.trim();
    links.forEach(function (a) {
      var li = document.createElement("li");
      var copy = document.createElement("a");
      copy.href = a.href;
      copy.textContent = a.textContent.trim();
      if (copy.textContent === here) copy.setAttribute("aria-current", "true");
      li.appendChild(copy);
      list.appendChild(li);
    });
    box.appendChild(list);
    title.insertAdjacentElement("afterend", box);
  }

  /* 2. Search pill: Material's trigger is an icon only, so add the label and the shortcut hint. */
  function searchPill() {
    var button = document.querySelector('.mdt-header .md-header__button[for="__search"]');
    if (!button || button.querySelector(".md-search__label")) return;
    var label = document.createElement("span");
    label.className = "md-search__label";
    label.textContent = "Search";
    button.appendChild(label);
    var mac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
    var key = document.createElement("kbd");
    key.className = "md-search__shortcut";
    key.textContent = mac ? "⌘K" : "Ctrl+K";
    button.appendChild(key);
  }

  /* 3. Shrink to fit. The name keeps its specified size unless it would be cut off, for example
   * a long product name on a narrow phone. Then its capital height shrinks just enough. */
  function fitName() {
    var name = document.querySelector(".mdt-header .mdt-name");
    if (!name) return;
    name.style.removeProperty("--mdt-cap");
    var header = name.closest(".mdt-header");
    var spec = parseFloat(getComputedStyle(header).getPropertyValue("--mdt-cap")) || 16;
    var room = name.clientWidth;
    var need = name.scrollWidth;
    if (room > 0 && need > room + 1) {
      name.style.setProperty("--mdt-cap", Math.max(10, spec * room / need - 0.1).toFixed(2) + "px");
    }
  }

  document.addEventListener("keydown", function (event) {
    if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
    /* A page that embeds an API reference with its own Ctrl/Cmd+K search keeps the shortcut. */
    if (document.querySelector("[data-mdt-own-ctrl-k], #k0-api-reference")) return;
    var toggle = document.getElementById("__search");
    if (!toggle) return;
    event.preventDefault();
    toggle.checked = true;
    toggle.dispatchEvent(new Event("change", { bubbles: true }));
    var input = document.querySelector('[data-md-component="search-query"]');
    if (input) input.focus();
  });

  function onPage() {
    searchPill();
    fitName();
    if (!placeVersion()) {
      var inner = document.querySelector(".mdt-header .md-header__inner");
      if (!inner) return;
      var observer = new MutationObserver(function () {
        if (placeVersion()) observer.disconnect();
      });
      observer.observe(inner, { childList: true, subtree: true });
      setTimeout(function () { observer.disconnect(); }, 10000);
    }
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitName, 100);
  });
  /* Measure again once Overpass has actually arrived: until then a wider fallback font is showing,
   * and a name measured in it looks too long. */
  if (document.fonts && document.fonts.load) {
    document.fonts.load("500 16px Overpass").then(fitName, function () {});
    document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", fitName);
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(onPage);
  } else {
    document.addEventListener("DOMContentLoaded", onPage);
  }
})();
