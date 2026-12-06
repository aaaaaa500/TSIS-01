# Project memory

## Product intent & audience

- Personal portfolio site for Alua Korganbek, 3rd-year Information Systems student at KBTU (Almaty), targeting recruiters/mentors/peers; bilingual-trilingual audience (Kazakh, Russian, English).
- Static website: plain HTML/CSS/vanilla JS only, no build step for the site itself; must open directly via `file://` and deploy by FTP to free shared hosting. CDN links allowed; dictionaries load via `<script>` tags (not fetch) so file:// works.
- Six pages: index (intro + language selector), education, projects, about (interests/hobbies/achievements/extracurricular), plans, contact. Shared header/footer; header has KK | RU | EN switcher on every page with current language highlighted.
- Contact form is client-side validation only (translated errors), plus mailto button, GitHub link (github.com/aaaaaa500), and a privacy statement. No phone/address/grades/GPA/documents shown anywhere; honors/red certificate mentioned as fact only.

## Brand personality & voice

- Restrained, factual, professional student tone; natural Kazakh and Russian (not machine-translated); proper names (KBTU, Novoishim Kazakh Secondary School) kept correct in all languages.
- No fabricated claims or lorem ipsum; missing info marked with clear `[TODO]`.

## Visual design & UX direction

- Clean, modern, readable; teal accent color established in the built stylesheet.
- Inter/Noto Sans font for full Cyrillic + Kazakh letter support (ә, ғ, қ, ң, ө, ұ, ү, һ, і); UTF-8; `<html lang>` and `document.title` update on switch.
- Mobile-first, fully responsive (tested at 360/768/1280px); hamburger menu below 768px.
- Subtle animations: fade-in on scroll, hover effects; respects `prefers-reduced-motion`.
- Accessibility (WCAG 2.1 AA): skip-to-content link, visible focus, keyboard navigation, aria-labels, alt texts, good contrast.
- Semantic HTML: header/nav/main/section/footer, one h1 per page, per-page title + meta description per language.

## Decisions, constraints & rationale

- All texts live in `translations/kk.js|ru.js|en.js` dictionaries; HTML uses `data-i18n` keys — nothing hardcoded; switching stays on same page, persists via localStorage, defaults to browser language, falls back to English.
- File layout: `css/style.css`, `js/main.js` (menu, scroll animations, form validation), `js/i18n.js` (switching logic), `translations/` folder; code commented for maintainability.
- Security posture: no secrets/API keys, escaped user input, no eval; form is demo-only (nothing sent — stated in UI), email/GitHub are the real contact routes.
- Supporting docs delivered: README.md (scope, structure, run, FTP deploy, add-a-language), AGENTS.md (conventions, commands, acceptance criteria), MIT LICENSE + third-party licenses list.
- Verified dictionary parity across kk/ru/en (all `data-i18n` and aria-label keys present in all three).
- Bolt preview fix: added a minimal `package.json` with Vite used purely as a local dev server, because Bolt's preview launches whatever `package.json` defines and an empty preview meant nothing was served. No site code changed; scripts intentionally stay classic (no `type="module"`) to preserve file:// and FTP compatibility — Vite's build warnings about this are expected and safe to ignore.
- Vite config includes a copy step so builds include `js/` and `translations/` folders (Vite otherwise drops them), keeping published builds complete. Vite is dev-tooling only; deployment path remains plain files via FTP.
- After changing the serving setup, the preview pane may need a manual reload to pick it up.

## Open questions & assumptions

- Teal accent and Inter/Noto Sans were implementation choices; owner hasn't confirmed visual preferences.
- "Link only if safe" for projects interpreted as GitHub profile link only; individual project repos not yet confirmed.
- Whether future hosting needs a custom domain or 404 handling for multi-page nav on shared hosting is unresolved.
- Owner hasn't yet confirmed the preview now renders index.html correctly after the Vite dev-server fix.