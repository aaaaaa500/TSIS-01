// i18n.js — language switching for the whole site.
// Dictionaries live in translations/kk.js, ru.js, en.js (loaded before this file).
// Each page defines window.PAGE (e.g. "home", "education") so titles and
// meta descriptions can be picked per page.
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio.lang";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";

  function storedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null; // localStorage may be blocked (e.g. some private modes)
    }
  }

  function browserLang() {
    var candidates = [];
    if (navigator.languages) candidates = navigator.languages.slice();
    if (navigator.language) candidates.push(navigator.language);
    for (var i = 0; i < candidates.length; i++) {
      var code = String(candidates[i]).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
      // "kk-KZ" / "ru-RU" style codes: take the primary subtag
      var primary = code.split("-")[0];
      if (SUPPORTED.indexOf(primary) !== -1) return primary;
    }
    return DEFAULT_LANG;
  }

  function currentLang() {
    var stored = storedLang();
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    return browserLang();
  }

  function rememberLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* non-fatal */
    }
  }

  function text(key) {
    var dict = window.I18N && window.I18N[currentLang()];
    return (dict && dict[key]) || "";
  }

  // Escapes a string before it is inserted via innerHTML (user safety net;
  // dictionary values are trusted, but escaping keeps the pattern uniform).
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTranslations() {
    var lang = currentLang();
    var dict = window.I18N && window.I18N[lang];
    if (!dict) return;

    // Update the document language, title and meta description per page.
    document.documentElement.setAttribute("lang", lang);
    var page = window.PAGE || "home";
    var title = dict["meta.title." + page];
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && dict["meta.desc." + page]) {
      desc.setAttribute("content", dict["meta.desc." + page]);
    }

    // Elements that get their whole text from a key.
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }

    // Elements with a translated attribute (e.g. aria-label, placeholder).
    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var el = attrNodes[j];
      var spec = el.getAttribute("data-i18n-attr"); // "attr:key"
      var sep = spec.indexOf(":");
      if (sep === -1) continue;
      var attrName = spec.slice(0, sep);
      var attrKey = spec.slice(sep + 1);
      if (dict[attrKey] !== undefined) el.setAttribute(attrName, dict[attrKey]);
    }

    // Highlight the active language in the switcher.
    var buttons = document.querySelectorAll("[data-lang]");
    for (var k = 0; k < buttons.length; k++) {
      var active = buttons[k].getAttribute("data-lang") === lang;
      buttons[k].setAttribute("aria-pressed", active ? "true" : "false");
      buttons[k].classList.toggle("lang-btn--active", active);
    }

    // Re-validate the contact form (if present) so error texts follow the language.
    if (window.refreshFormErrors) window.refreshFormErrors();
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    rememberLang(lang);
    applyTranslations();
  }

  // Public hooks used by other scripts.
  window.I18N_CURRENT = currentLang;
  window.I18N_TEXT = text;
  window.I18N_ESCAPE = escapeHtml;

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang]");
    if (btn) setLang(btn.getAttribute("data-lang"));
  });

  // Run when the dictionary scripts (loaded before this one) are available.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTranslations);
  } else {
    applyTranslations();
  }
})();
