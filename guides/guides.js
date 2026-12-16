(function () {
  "use strict";

  var html = document.documentElement;
  var currentLang = (html.getAttribute("lang") || "en").toLowerCase().startsWith("es") ? "es" : "en";
  var altEn = html.dataset.altEn || "";
  var altEs = html.dataset.altEs || "";

  // If a visitor clicks "Guides / Guías" from the main site while browsing in Spanish,
  // land them smoothly on the Spanish guides index without interfering with direct URLs or crawlers.
  if (html.dataset.guidesIndex === "en" && altEs) {
    try {
      var saved = localStorage.getItem("du-lang");
      var ref = document.referrer || "";
      var fromMainSite =
        ref &&
        ref.indexOf(window.location.origin) === 0 &&
        ref.indexOf("/guides/") === -1;
      if (saved === "es" && fromMainSite) {
        window.location.replace(altEs);
        return;
      }
    } catch (e) {}
  }

  // Persist current language when user interacts with switcher or navigates back to main pages
  function setSavedLang(lang) {
    try {
      localStorage.setItem("du-lang", lang);
    } catch (e) {}
  }

  var langButtons = document.querySelectorAll(".lang button[data-lang]");
  langButtons.forEach(function (btn) {
    var target = btn.dataset.lang;
    var isCurrent = target === currentLang;
    btn.classList.toggle("is-on", isCurrent);
    btn.setAttribute("aria-pressed", String(isCurrent));

    btn.addEventListener("click", function () {
      setSavedLang(target);
      if (target === currentLang) return;
      var dest = target === "es" ? altEs : altEn;
      if (dest) {
        window.location.href = dest;
      }
    });
  });

  // Ensure clicking links back to main site (index.html, process.html, story.html) keeps current guide language
  document.querySelectorAll("a[data-sync-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      setSavedLang(currentLang);
    });
  });

  // Mobile navigation toggle (mirrors ../js/main.js behavior without modifying it)
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }
})();
