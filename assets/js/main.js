/* Popcorn Tycoon – Privacy Policy
   Language switcher + table-of-contents highlighting.
   No cookies, no analytics, no network requests.
   Without JavaScript both languages remain visible, one after the other. */
(function () {
  "use strict";

  var SUPPORTED = ["tr", "en"];
  var STORAGE_KEY = "pt-privacy-lang";
  var root = document.documentElement;
  var policies = document.querySelectorAll(".policy[data-lang]");
  var buttons = document.querySelectorAll("[data-set-lang]");

  if (!policies.length) return;
  root.classList.add("js");

  function readStored() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function store(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable: ignore */ }
  }
  function fromQuery() {
    try {
      var value = new URLSearchParams(window.location.search).get("lang");
      return value ? value.toLowerCase() : null;
    } catch (e) { return null; }
  }
  function fromBrowser() {
    var list = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return null;
  }
  function pick() {
    var candidates = [fromQuery(), readStored(), fromBrowser(), "en"];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] && SUPPORTED.indexOf(candidates[i]) !== -1) return candidates[i];
    }
    return "en";
  }

  function apply(lang, opts) {
    opts = opts || {};
    policies.forEach(function (el) { el.hidden = el.getAttribute("data-lang") !== lang; });
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === lang));
    });
    root.setAttribute("lang", lang);

    var active = document.querySelector('.policy[data-lang="' + lang + '"]');
    if (active && active.getAttribute("data-title")) document.title = active.getAttribute("data-title");

    var skip = document.querySelector(".skip-link");
    if (skip && active) {
      skip.setAttribute("href", "#" + lang + "-content");
      skip.textContent = skip.getAttribute("data-label-" + lang) || skip.textContent;
    }

    if (opts.updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        url.hash = "";
        window.history.replaceState(null, "", url.toString());
      } catch (e) { /* ignore */ }
    }
    observe(active);
  }

  /* Highlight the section currently in view in the table of contents. */
  var observer = null;
  function observe(container) {
    if (observer) observer.disconnect();
    if (!container || !("IntersectionObserver" in window)) return;
    var links = container.querySelectorAll(".toc a[href^='#']");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = map[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });
    container.querySelectorAll(".section[id]").forEach(function (s) { observer.observe(s); });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-set-lang");
      store(lang);
      apply(lang, { updateUrl: true });
      window.scrollTo(0, 0);
    });
  });

  /* If the page is opened with a section anchor (e.g. #en-consent), show that language. */
  var hashLang = (window.location.hash.match(/^#(tr|en)-/) || [])[1];
  apply(hashLang || pick());
  if (hashLang) {
    var target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* Developer aid: warn in the console if publication placeholders are still present. */
  if (document.body.innerHTML.indexOf("[[") !== -1) {
    if (window.console && console.warn) {
      console.warn("Popcorn Tycoon privacy page: unresolved [[PLACEHOLDER]] values found. See CHECKLIST.md before publishing.");
    }
  }
})();
