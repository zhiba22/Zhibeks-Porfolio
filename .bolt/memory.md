# Project memory

## Product intent & audience

- Personal portfolio for a university student (KBTU, year 2, ex-NIS Almaty), hosted as static files on Apache shared hosting (no server routing → HashRouter, `base: './'`).
- Audience: admissions/recruiters/peers; trilingual audience (Kazakh, Russian, English) — all UI text lives in `src/i18n/{kk,ru,en}.json` with identical key structures, no hardcoded strings.
- Content integrity is a hard rule: never fabricate facts, achievements, grades, or links; missing data stays as visible `[PLACEHOLDER]` text. No phone/address/ID data, no copyrighted images.
- Routes: Home, Education, Learning, Activities, Projects, Plans, Contact, 404. Contact uses GitHub/LinkedIn/email placeholders + privacy statement. Plans: software engineering growth, Django/backend interest.
- Stack: React + Vite + TS + Tailwind, lucide-react only for icons, LanguageContext with KZ/RU/EN switcher (persist to localStorage in try/catch, update `document.title` and `document.documentElement.lang`, default English).
- Repo docs: README.md (run/deploy instructions) and AGENTS.md (scope, structure, conventions, acceptance criteria) exist; conventions there must be respected in future edits.

## Brand personality & voice

- Professional, modest, academic; first-person student voice. Neutral, correct tone in all three languages; Kazakh written with proper special letters (ә ғ қ ң ө ұ ү һ і).

## Visual design & UX direction

- Clean, minimal academic-personal-site aesthetic; single blue accent color; Inter (cyrillic-ext subset) for Cyrillic + Kazakh glyph support.
- Shared header (desktop nav + mobile hamburger) and footer on every page; one h1 per page; semantic HTML (header, nav, main, section, footer).
- Fully responsive; card-based layouts for subjects/projects; subtle hover effects on cards.
- Language switcher visible in header on every page; switching preserves the current route.

## Decisions, constraints & rationale

- HashRouter + relative `base` chosen explicitly for Apache shared hosting compatibility — do not switch to BrowserRouter.
- No backend, database, or auth; no extra UI/icon/theme packages (only react-router, lucide-react).
- All text flows through i18n JSON files; the three language files must stay key-synced (verified 90 matching keys).
- `@/` path alias for module imports.

## Open questions & assumptions

- Placeholders awaiting user data: name, major, NIS profile, three subjects, sport, achievements, two projects, GitHub/LinkedIn/email links.
- Photo placeholder in place of a real image; real photo to be supplied later.
- Exact accent-blue value and any further visual polish are provisional until user feedback.