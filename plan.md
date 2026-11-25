# Plan — Architecture, Design System & Delivery

Requirements: see `requirements.md`. Tasks: `tasks.md`. Progress: `STATUS.md`.

## 1. Approach: spec-driven phases

Each phase = spec → implement → review → sign-off. Do not start phase N+1 until phase N is approved.

| Phase | Name                  | Output                                                                      |
| ----- | --------------------- | --------------------------------------------------------------------------- |
| 0     | Foundation            | Repo, tooling, structure, conventions                                       |
| 1     | Design system         | Tokens, fonts, primitives, `/design` preview page — **approval gate**       |
| 2     | Core portfolio        | Layout, nav, hero, about, skills                                            |
| 3     | Projects & experience | Project data/model, featured + list, detail pages, experience, certificates |
| 4     | Contact               | Form, validation, email, spam protection                                    |
| 5     | SEO & optimization    | Metadata, OG, a11y, perf, responsive QA                                     |
| 6     | Deployment            | Production build, env, domain, smoke tests                                  |

## 2. Architecture

- **Next.js App Router**, TypeScript strict, mostly **Server Components**; Client Components only for: mobile menu, contact form, certificate lightbox.
- **Static generation** for all pages (`generateStaticParams` for projects). Only the contact endpoint is dynamic.
- **Content as data:** `src/data/*.ts` (typed). Project long-form content may be MDX (`content/projects/*.mdx`) — decide in Phase 3 (ADR-003).
- **Contact flow:** Client form → Server Action (or `POST /api/contact`) → Zod validate → honeypot + rate limit → send email (Resend) → optional DB insert → typed result `{ok, fieldErrors?, message}`.

### Folder structure

```
building-portfolio/
├── requirements.md  plan.md  tasks.md  STATUS.md
├── docs/adr/                 # short architecture decision records
├── public/
│   ├── resume.pdf
│   ├── certificates/
│   └── projects/<slug>/      # screenshots
├── src/
│   ├── app/
│   │   ├── layout.tsx        # fonts, metadata, header/footer
│   │   ├── page.tsx          # home sections
│   │   ├── projects/[slug]/page.tsx
│   │   ├── design/page.tsx   # dev-only design system preview
│   │   ├── sitemap.ts  robots.ts  opengraph-image.tsx
│   │   └── globals.css       # tokens + Tailwind
│   ├── components/
│   │   ├── ui/               # Button, Tag, Container, Section, Heading, Link
│   │   ├── layout/           # Header, MobileMenu, Footer
│   │   └── sections/         # Hero, About, Skills, Projects, Experience, Certificates, Contact
│   ├── data/                 # site.ts, skills.ts, projects.ts, experience.ts, certificates.ts
│   ├── lib/                  # validation.ts, email.ts, rate-limit.ts, seo.ts
│   └── types/
├── .env.example
└── (config: eslint, prettier, tsconfig, next.config)
```

### Key decisions (record as ADRs)

- ADR-001 Next.js only, no separate backend.
- ADR-002 Resend for email; DB persistence optional (default: none in v1).
- ADR-003 Project content format (TS data vs MDX).
- ADR-004 No animation libraries; CSS transitions only.
- ADR-005 Tailwind v4 `@theme` tokens backed by CSS variables.

## 3. Evaluation of the original CSS/design notes

| Original note                              | Assessment                                                        | Resolution                                                                                                                           |
| ------------------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| "Distinctive, not generic AI template"     | Right goal, not actionable                                        | Specific palette, serif display font, asymmetric editorial layout, mono metadata (below)                                             |
| "Use Tailwind + global CSS variables"      | Good                                                              | Tokens in `:root`, mapped via Tailwind `@theme` so utilities use them                                                                |
| "Avoid arbitrary values"                   | Good                                                              | Enforce in review checklist; lint with `eslint-plugin-tailwindcss` (optional)                                                        |
| "Avoid repetitive cards"                   | Good, but the brief still lists cards for projects & certificates | Featured project = large split layout; other projects = ruled list rows; certificates = compact grid; skills = definition-list table |
| "Distinctive display font"                 | Needs picks                                                       | See typography                                                                                                                       |
| "One distinctive accent"                   | Needs value + contrast check                                      | See colors (checked for AA)                                                                                                          |
| "No animation libraries"                   | Good                                                              | CSS only, `prefers-reduced-motion` honored                                                                                           |
| Brief mentions "subtle micro-interactions" | Compatible                                                        | Hover underline, color transitions 150 ms                                                                                            |

## 4. Design System (proposed — approve in Phase 1)

### Colors (light theme; dark theme optional later via same variables)

| Token                    | Value                 | Use                                        |
| ------------------------ | --------------------- | ------------------------------------------ |
| `--bg`                   | `#F7F5F0`             | page (warm paper)                          |
| `--surface`              | `#FFFFFF`             | raised areas, inputs                       |
| `--ink`                  | `#14130F`             | primary text (≈17:1 on bg)                 |
| `--ink-muted`            | `#5B574E`             | secondary text (≥ 6:1)                     |
| `--line`                 | `#DDD8CC`             | borders, rules                             |
| `--accent`               | `#B83A0B`             | links, CTAs, highlights (≈5.2:1 on bg, AA) |
| `--accent-hover`         | `#932E08`             | hover                                      |
| `--accent-ink`           | `#FFFFFF`             | text on accent                             |
| `--success` / `--danger` | `#1F7A3D` / `#B42318` | form feedback only                         |

**Contrast results (T1.3, WCAG relative luminance):** ink/bg 17.06 · ink-muted/bg 6.60 (7.20 on surface) · accent/bg 5.28 (5.76 on surface) · accent-hover/bg 7.31 · accent-ink on accent 5.76 · success/bg 4.93 · danger/bg 6.03 · line/bg 1.31 (decorative only). Added `--line-strong` `#7F7A6D` (3.93 on bg, 3:1 needed) for input borders.

Accent alternatives if burnt-orange isn't liked: deep teal `#0F6B6B`, ink-blue `#2740B8`. Choose **one**; verify contrast ≥ 4.5:1 for text.

### Typography (`next/font/google`)

- Display: **Fraunces** (or Instrument Serif) — headings, hero.
- Body: **Inter** — paragraphs, UI.
- Mono: **JetBrains Mono** — tags, dates, labels, code.
- Scale (rem): 0.75 / 0.875 / 1 / 1.125 / 1.25 / 1.5 / 2 / 3 / 4.5 (hero, `clamp`). Body 16–18 px, line-height 1.6; headings 1.1–1.25.

### Spacing, layout, shape

- 4 px base scale (Tailwind default); section vertical rhythm `py-24` desktop / `py-16` mobile.
- Container: `max-w-5xl` (64 rem) with `px-5 sm:px-8`; prose width `max-w-prose`.
- Radius: `--radius-sm: 4px`, `--radius-md: 6px`; no larger. Pills only for tags (`999px` allowed there).
- Borders: 1 px `--line`; shadows: none by default, one `--shadow-sm` for popovers/modals.
- Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).
- Motion: 150 ms ease-out color/underline transitions; no scroll-jacking.
- Focus: 2 px `--accent` outline, 2 px offset, always visible.

### Primitive components (Phase 1)

`Container`, `Section` (with numbered eyebrow label e.g. "02 — Skills"), `Heading`, `Text`, `Button` (primary/secondary/ghost), `LinkArrow`, `Tag`, `Rule`, `Input/Textarea/Label/FieldError`, `Card` (used sparingly).
All verified on the `/design` page: states, mobile + desktop.

### Section composition (avoids template look)

- **Hero:** large serif headline left-aligned, mono eyebrow, small meta column (location, availability, links).
- **About:** two-column — heading left, prose right.
- **Skills:** category label / items rows separated by rules (no icons, no bars).
- **Projects:** featured project as a full-width split (image + text); rest as numbered rows (title, tags, year, arrow).
- **Experience:** timeline-free simple entries with date column.
- **Certificates:** compact 2–3 col grid with thumbnails.
- **Contact:** big prompt + email link, form beside socials.

### Tailwind conventions (from `tailwind-css-patterns` skill, adapted)

- Tailwind v4 CSS-first: `@import "tailwindcss";` then `@theme { ... }` in `globals.css`; no `tailwind.config.js`.
- Tokens are **replaced, not extended**, for color: define `--color-bg`, `--color-ink`, `--color-accent`, etc. so utilities read `bg-bg text-ink border-line`; do not use Tailwind default palette (`gray-600`, `indigo-600`) anywhere.
  ```css
  @theme {
    --color-bg: #f7f5f0;
    --color-surface: #ffffff;
    --color-ink: #14130f;
    --color-ink-muted: #5b574e;
    --color-line: #ddd8cc;
    --color-accent: #b83a0b;
    --font-display: var(--font-fraunces);
    --font-sans: var(--font-inter);
    --font-mono: var(--font-jetbrains);
    --radius-sm: 4px;
    --radius-md: 6px;
  }
  ```
- Mobile-first: base styles for 360 px, add `sm: md: lg:` upward.
- Prefer utility composition in components over `@apply`; repeated patterns become React components (`Button`, `Tag`), not CSS classes.
- Arbitrary values (`w-[13px]`) are a review failure unless justified.
- Interaction states required on all interactive elements: `hover:`, `focus-visible:`, `disabled:`; use `motion-safe:` / `motion-reduce:` for transitions.
- Use `cn()` helper (`clsx` + `tailwind-merge`) for conditional classes; keep long class strings inside components.
- v4 auto-detects sources; if classes are missing in production, check for dynamically built class names (never `bg-${x}`).

## 5. Contact feature design

- Schema (Zod): `name 2–80`, `email` valid, `subject 3–120`, `message 10–2000`, `website` (honeypot, must be empty).
- Rate limit: per-IP (e.g., 5 / 10 min). In-memory is unreliable on serverless → use Upstash Redis (free tier) **or** Vercel KV; document tradeoff.
- Email via Resend: `from` = verified domain/sandbox, `reply-to` = visitor email, plain-text body; escape/sanitize; strip header-injection newlines in subject.
- Errors never leak internals; log server-side.
- Env: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, optional `UPSTASH_*`, `TURNSTILE_*`, `DATABASE_URL`.

## 6. Quality gates (every phase)

- `npm run lint`, `npm run typecheck`, `npm run build` pass.
- Visual check at 360 / 768 / 1280 px.
- Keyboard-only pass; no new contrast failures.
- Lighthouse run from Phase 2 onward, regressions fixed immediately.
- Spec review by owner before sign-off.

## 7. Risks

| Risk                                     | Mitigation                                                   |
| ---------------------------------------- | ------------------------------------------------------------ |
| Owner is not a CSS expert; design drifts | Design system gate + `/design` page + review checklist       |
| Thin/placeholder content                 | Content-first: collect real data (Open Questions) in Phase 0 |
| Contact spam / serverless rate limit     | Honeypot + Upstash limiter + Turnstile fallback              |
| Overclaiming skills                      | Skills verified by owner (requirements FR-4 note)            |
| Over-scoping                             | v1 scope strictly per requirements §6                        |
