# AGENTS.md

Guidance for working on this repository.

## Scope

A static, three-language (Kazakh, Russian, English) personal portfolio website for a university student. React + Vite + TypeScript + Tailwind CSS, HashRouter for static hosting. No backend, no database, no authentication, no analytics.

## Folder Structure

```
index.html                  HTML shell (Google Font link, meta description)
src/
  main.tsx                  Entry point
  App.tsx                   Router setup, layout, per-page document title/description
  index.css                 Tailwind entry
  i18n/
    kk.json                 Kazakh translations
    ru.json                 Russian translations
    en.json                 English translations
    LanguageContext.tsx     Language context, persistence, document lang/title
  components/
    Header.tsx              Shared header: desktop nav, mobile hamburger, language switcher
    Footer.tsx              Shared footer
    Page.tsx                Page shell (h1 + intro), SectionHeading, Card
    LanguageSwitcher.tsx    KZ / RU / EN toggle
  pages/
    HomePage.tsx
    EducationPage.tsx
    LearningPage.tsx
    ActivitiesPage.tsx
    ProjectsPage.tsx
    PlansPage.tsx
    ContactPage.tsx
    NotFoundPage.tsx
```

## Commands

- `npm install` — install dependencies
- `npm run dev` — dev server
- `npm run build` — production build into `dist/`
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint

## Conventions

- **All text via i18n files.** Every visible string (nav labels, buttons, page titles, meta descriptions, alt text, messages) must come from `src/i18n/kk.json`, `ru.json`, `en.json`. No hardcoded UI text in components. The three files must have an identical key structure and stay in sync — when adding a key, add it to all three.
- **No fabricated content.** Never invent facts, achievements, grades, or links. Missing information stays as a `[PLACEHOLDER]` in the translation files.
- **No sensitive data.** No phone numbers, home addresses, or ID numbers anywhere.
- **No copyrighted images.** Photo placeholders are rendered with CSS; replace with the owner's own photo.
- **Kazakh correctness.** Kazakh text must use proper letters (ә ғ қ ң ө ұ ү һ і) and be natural.
- **Routing.** HashRouter only; `vite.config.ts` keeps `base: './'` so the build works from any static directory.
- **Language behavior.** Switching language keeps the current route, updates `document.documentElement.lang`, updates `document.title`, and saves the choice to localStorage (wrapped in try/catch). Default is English.

## Acceptance Criteria

1. All 7 pages + 404 render with the shared header and footer.
2. Language switcher (KZ / RU / EN) is visible in the header on every page and switches all text without changing the route.
3. `document.documentElement.lang` and `document.title` update on language change; choice persists in localStorage; default is English.
4. `src/i18n/kk.json`, `ru.json`, `en.json` have identical key structures.
5. No hardcoded UI strings in components.
6. Navigation works on desktop (horizontal bar) and mobile (hamburger menu).
7. `npm run build` succeeds and the `dist` folder works when opened from any static host (relative paths, hash routing).
8. No invented facts, achievements, grades or links; placeholders kept where info is missing.
9. No phone number, home address, or ID numbers anywhere.
