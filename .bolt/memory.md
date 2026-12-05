# Project memory

## Product intent & audience

- Personal portfolio of **Zhibek Serikzhan** — KBTU student (year 2, ex-NIS), hosted as static files on Apache shared hosting (no server routing → HashRouter, `base: './'`).
- Audience: admissions/recruiters/peers; trilingual (Kazakh, Russian, English) — all UI text lives in `src/i18n/{kk,ru,en}.json`, key-synced, no hardcoded strings.
- **CONTENT.md in project root is now the source of truth for all site text**; real confirmed content has replaced all former placeholders (name, education timeline, subjects, projects, contacts).
- Routes: Home (tagline + intro + two CTA buttons), Education (3-step timeline: NIS 2018–2024 → KBTU 2024–2028 → backend internship goal), Learning (5 subject cards), Activities (basketball, volunteering, Achievements block, My shelf), Projects (2 real projects incl. EduFinder with GitHub link), Plans (4 step chips: Backend → Internship → Frontend → Full-stack), Contact (GitHub + email only — no LinkedIn in CONTENT.md), 404.
- Content integrity is a hard rule: never fabricate facts, achievements, grades, or links; anything unconfirmed stays as visible `[PLACEHOLDER]`. No phone/address/ID data, no copyrighted images.
- Stack: React + Vite + TS + Tailwind, lucide-react only, LanguageContext with KZ/RU/EN switcher (persisted to localStorage in try/catch, default English).
- Repo docs: README.md and AGENTS.md exist; conventions must be respected.

## Brand personality & voice

- Professional, modest, academic; first-person student voice. Neutral, correct tone in all three languages; Kazakh uses proper special letters (ә ғ қ ң ө ұ ү һ і).

## Visual design & UX direction

- Clean, minimal academic-personal-site aesthetic; single blue accent; Inter (cyrillic-ext subset) for Cyrillic + Kazakh glyph support.
- Shared header (desktop nav + mobile hamburger) and footer on every page; one h1 per page; semantic HTML; fully responsive; card-based layouts; subtle hover effects.
- Language switcher in header preserves current route; active language shown via filled background + check mark; keyboard accessible with visible focus ring and per-button translated `aria-label`s (`switchTo*`).
- Shelf and achievements are text cards only — no cover images/emojis; basketball emoji from CONTENT.md intentionally omitted for design consistency.
- Favicon: simple blue mark (`public/favicon.svg`).

## Decisions, constraints & rationale

- HashRouter + relative `base` for Apache shared hosting — do not switch to BrowserRouter.
- No backend, database, or auth; no extra UI/icon/theme packages (only react-router, lucide-react).
- i18n JSON files must stay key-synced; enforced by `scripts/check-i18n.ts` (`npm run check:i18n`) — fails on missing/empty keys (currently **106 keys** in kk/ru/en). All keys must be non-empty; missing data (e.g. a project link, undated step) is filled with meaningful non-empty text like "link TBD" rather than empty strings.
- `@/` path alias for module imports.
- Per-page `document.title` ("Page — Name", language-reactive) and translated meta description via shared `src/hooks/useDocumentMeta.ts`; LanguageContext only updates `document.documentElement.lang`.
- Multilingual data (e.g. shelf titles) lives in `src/data/shelf.ts`, not in i18n files; one-liner descriptions live in i18n.
- Deployment: `public/.htaccess` added — forces HTTPS, sets UTF-8 default charset, serves index.html for unknown paths; ships with build.
- Licensing: MIT LICENSE added; README has "License & Credits" section listing React, Vite, Tailwind CSS (MIT), lucide-react (ISC), Inter font (OFL).
- Repo has typecheck + build verification alongside check:i18n before finishing changes.

## Open questions & assumptions

- No LinkedIn profile exists in CONTENT.md — contact shows GitHub + email only; ask user if one should be added.
- Real photo may still need to be supplied later; photo placeholder handling should be verified against current pages.
- Exact accent-blue value and further visual polish remain provisional until user feedback.
- Whether CONTENT.md should remain the canonical source (vs i18n files) for future text edits is unconfirmed — currently treated as authoritative.