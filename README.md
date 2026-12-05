# Personal Portfolio Website

A personal portfolio website for a university student, available in three languages: Kazakh (KZ), Russian (RU) and English (EN).

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router (HashRouter, so the site works as static files on Apache shared hosting with no server-side routing)
- lucide-react for icons
- Inter font (supports Cyrillic and Kazakh letters)

All content lives in translation files: `src/i18n/kk.json`, `src/i18n/ru.json`, `src/i18n/en.json`. There is no backend, no database and no authentication.

## Pages

- `/` Home — name, short intro, photo placeholder, quick links
- `/education` — KBTU (year 2) and previous school
- `/learning` — completed subjects as cards
- `/activities` — hobbies, extracurricular activities, achievements
- `/projects` — skill evidence cards
- `/plans` — future plans and professional interests
- `/contact` — professional links and a privacy statement
- 404 page for any unknown route

A language switcher (KZ / RU / EN) is visible in the header on every page. The chosen language is saved to the browser's local storage and defaults to English.

## How to Run

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This produces a `dist` folder with fully static files.

## Deploying

Because the site uses `HashRouter` and relative asset paths, no special server configuration is needed:

1. Run `npm run build`.
2. Upload the **contents of the `dist` folder** (including the generated `.vite`, `index.html` and asset files) to your web hosting's public directory (for example `public_html` on Apache shared hosting).
3. The site is served from `index.html`; all routing happens through the hash part of the URL (`/#/education`), which works on any static host.

## Notes

- Text marked in square brackets (for example `[MAJOR]`, `[PROJECT_1]`) is a placeholder: real information should be filled in later. No facts, achievements, grades or links are invented.
- No phone numbers, home addresses or ID numbers are used anywhere on the site.
- No copyrighted images are used.

## License & Credits

This project's code is released under the [MIT License](LICENSE).

Third-party software and assets used:

| Item | Use | License |
|---|---|---|
| [React](https://react.dev/) | UI library | MIT |
| [Vite](https://vite.dev/) | Build tool and dev server | MIT |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework | MIT |
| [lucide-react](https://lucide.dev/) | Icons | ISC |
| [Inter](https://fonts.google.com/specimen/Inter) (Google Font) | Typeface supporting Cyrillic and Kazakh glyphs | SIL Open Font License (OFL) |

All site content (text, achievements, project descriptions) is the property of the site owner and is published intentionally.
