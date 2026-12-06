# Alua Korganbek — Personal Portfolio Website

A static, multilingual personal portfolio website for a university student.
Plain HTML, CSS and vanilla JavaScript. No frontend framework, own backend or
database. Vite is only used as the local preview server; Web3Forms delivers
contact messages without site-owned server code.

## Scope

- Six pages: Home (`index.html`), Education, Projects, About me, Plans, Contact.
- Three languages: Kazakh (kk), Russian (ru), English (en). All texts live in
  `translations/*.js`; HTML uses `data-i18n` / `data-i18n-attr` attributes only.
- The contact form validates in the browser and sends valid messages through
  the third-party Web3Forms service.
- The site itself adds no cookies or trackers and collects no other information.
  Web3Forms receives the submitted name, email and message so the owner can
  reply; see its Terms of Service: https://web3forms.com/terms.
- Web3Forms has a free plan; current limits and plan details are listed at
  https://web3forms.com/pricing.

## Folder structure

```
index.html          Home page
education.html      University, school, completed subjects
projects.html       Project cards
about.html          Interests, hobbies, achievements, extracurricular
plans.html          Future study and career plans
contact.html        Contact form, direct contacts, privacy
images/photo.jpg    Profile photo used on the home page
css/style.css       Single stylesheet, mobile-first
js/main.js          Mobile menu, fade-in, validation and Web3Forms delivery
js/i18n.js          Language switching, dictionary application
translations/kk.js  Kazakh texts
translations/ru.js  Russian texts
translations/en.js  English texts
```

## How to run

The deployed site is still plain static files and can be opened from the local
disk (`file://`); translation files are loaded with regular script tags, not
`fetch`. For the Bolt preview, the included Vite configuration serves the
existing HTML without changing the site architecture:

```shell
npm install
npm run dev
```

Vite is preview tooling only. The FTP upload remains the HTML, CSS, JavaScript,
translation and image files; no Node.js process is needed on the host.

## How to deploy by FTP

1. Upload **every** file and folder from this directory to the hosting
   `public_html` (or equivalent) folder, keeping the structure:
   all `.html` files at the root, plus `css/`, `js/` and `translations/`.
2. Make sure the upload is done in binary-safe mode with UTF-8 file names
   preserved (the content is UTF-8; Kazakh letters require it).
3. Open your domain in a browser and check the home page and language switcher.

No site-owned server-side configuration is needed; any static hosting works.
The browser sends the contact form to Web3Forms using the public
`WEB3FORMS_ACCESS_KEY` constant in `js/main.js`. This key is public by design
for this client-side service and is not a private secret.

## How to add a language

1. Create `translations/<lang>.js` following the pattern of `en.js`
   (`window.I18N.<lang> = { "key": "text", ... }`). Keep all keys identical.
2. In **every** `.html` file:
   - add `<script src="translations/<lang>.js"></script>` after the other
     translation scripts,
   - add a `<button type="button" class="lang-btn" data-lang="<lang>" aria-pressed="false">XX</button>`
     to the language switcher.
3. In `js/i18n.js`, add the language code to the `SUPPORTED` array.
4. Translate the `meta.title.*` and `meta.desc.*` keys too — they update the
   page `<title>` and meta description automatically.

## Third-party libraries and fonts

| Item    | License                          | Usage                             |
|---------|----------------------------------|-----------------------------------|
| Inter   | SIL Open Font License 1.1        | Google Fonts, primary typeface    |
| Noto Sans | SIL Open Font License 1.1      | Google Fonts, Cyrillic/Kazakh fallback |
| Web3Forms | Third-party service             | Contact message delivery               |

No JavaScript libraries, icons or own backend are used. Web3Forms is the only
third-party service used for message delivery.

## License

The project code is released under the MIT License (see `LICENSE`).
