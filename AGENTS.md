# AGENTS.md — conventions for working on this project

## Scope

Static multilingual portfolio website (6 HTML pages, 3 languages: kk/ru/en).
Plain HTML + CSS + vanilla JS. No frontend framework, own backend or database.
Vite is preview tooling only. The contact form validates in the browser and
sends valid messages to the third-party Web3Forms service.

## Commands

There are no build or install commands. To review changes, open `index.html`
in a browser or serve the folder with any static file server.

## Conventions

- All visible text comes from `translations/{kk,ru,en}.js` via `data-i18n`
  (textContent) and `data-i18n-attr="attr:key"` (attributes). Never hardcode
  user-facing text in HTML or JS.
- Every page sets `window.PAGE` (home | education | projects | about |
  plans | contact) and shares the same header, language switcher and footer.
- `js/i18n.js` owns language logic: localStorage key `portfolio.lang`,
  browser-language detection, fallback English, `<html lang>` and `<title>`
  updates. Do not duplicate this elsewhere.
- CSS: one file (`css/style.css`), design tokens in `:root`, mobile-first,
  breakpoints at 768px and 1280px, 8px-based spacing, accent teal
  (`--c-accent`), respect `prefers-reduced-motion`.
- JS: plain vanilla JS, no globals except the documented `window.I18N*` hooks,
  `window.PAGE` and the Web3Forms access-key constant; use `textContent` (never
  `innerHTML`) for dynamic strings; no `eval`.
- Web3Forms delivery uses the single `WEB3FORMS_ACCESS_KEY` constant in
  `js/main.js`. The key is public by design for this client-side integration,
  not a private secret. Do not add a site-owned backend.
- Web3Forms is a third-party service on its free plan. Its Terms of Service are
  at https://web3forms.com/terms; do not collect more form data than name,
  email and message.
- Fact content rule: only the owner information provided in the task brief.
  Nothing invented; missing information is marked `[TODO]`, never fabricated.
- Accessibility: one `h1` per page, semantic landmarks, skip link, visible
  focus, `aria-current="page"` on the active nav link, labeled form fields
  with `aria-invalid` / `aria-describedby` for errors, AA contrast.

## Acceptance criteria

1. All pages open correctly via `file://` (no server) and after FTP upload.
2. Language switcher on every page switches all texts in place, keeps the
   user on the same page, persists in localStorage, defaults to browser
   language, falls back to English; `<html lang>` and `<title>` update.
3. Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly (UTF-8,
   Inter/Noto Sans).
4. Every `data-i18n` / `data-i18n-attr` key exists in all three dictionaries.
5. Hamburger menu works below 768px; layout holds at 360px, 768px, 1280px.
6. Contact form shows no errors on first load, reveals translated errors only
   after blur or failed submit, clears valid-field errors immediately, and
   sends valid messages through Web3Forms with a honeypot field.
7. Sending disables the button; success clears the form; network/API failure
   gives a translated fallback-to-email message.
8. No site-owned backend, cookies or trackers; Web3Forms disclosure and terms
   link remain accurate in all three languages.
9. No private secrets or hardcoded user-facing strings.
