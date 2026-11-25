# 00 — Project Foundation

- **Status:** Draft
- **Phase:** 0 — Foundation
- **Requirements:** NFR-5, NFR-6, NFR-7, FR-8.8 (env handling), FR-5.5 (content-as-data structure)
- **Tasks:** T0.1–T0.7
- **Depends on:** none
- **Date:** 2026-11-25

## 1. Goal

After this ships, the owner has a clean, committed Next.js repository with strict TypeScript, Tailwind v4, lint/format/typecheck scripts, the agreed folder structure, an `.env.example`, and recorded architecture decisions, so every later spec can be implemented without revisiting tooling. It prevents rework and drift before the design-system gate (spec 01).

## 2. Scope

**In scope:**

- Next.js App Router project in `src/` with TypeScript strict and Tailwind v4 (CSS-first).
- ESLint + Prettier; scripts `lint`, `typecheck`, `format`, `format:check`.
- Folder skeleton from `plan.md §2` with placeholder files only.
- `.gitignore`, `.env.example`, git init, first commit, GitHub repo.
- ADR-001, 002, 004, 005 in `docs/adr/`.
- Content-collection checklist (T0.1) tracked, not completed here.

**Out of scope:**

- Design tokens, fonts, primitives (spec 01).
- Any section, layout, header/footer, or page content.
- Contact logic, email, rate limiting, database.
- CI pipeline, Husky/lint-staged, Storybook, test frameworks (tempting extras; revisit later).
- ADR-003 (decided in Phase 3).

## 3. User Stories

- As the owner, I want a one-command setup so that I can run the site locally in minutes.
- As the owner, I want lint, typecheck, and format commands so that quality gates from `plan.md §6` are runnable.
- As an implementing agent, I want a fixed folder structure and conventions so that I place files correctly without asking.
- As a reviewer, I want ADRs for key decisions so that I can see why choices were made.

## 4. Functional Specification

1. The project MUST use Next.js (App Router) with the `src/` directory; no `pages/` router.
2. `tsconfig.json` MUST have `"strict": true` and the `@/*` → `src/*` path alias.
3. Tailwind MUST be v4 using `@import "tailwindcss";` in `src/app/globals.css`; there MUST NOT be a `tailwind.config.js`.
4. `package.json` MUST define scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `format` (`prettier --write .`), `format:check` (`prettier --check .`).
5. ESLint MUST use the Next.js recommended config and MUST run clean on the scaffold.
6. Prettier MUST include `prettier-plugin-tailwindcss` only if it is confirmed Tailwind v4 compatible; otherwise omit it and note in Open Questions.
7. The folder structure MUST match `plan.md §2`. Empty directories MUST be kept via a `.gitkeep` file; no placeholder code beyond the default scaffold page.
8. `.env.example` MUST list, with empty values and a one-line comment each: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `DATABASE_URL` (optional ones marked "optional").
9. `.gitignore` MUST exclude `node_modules`, `.next`, `.env*` (except `.env.example`), `*.tsbuildinfo`, OS files.
10. No secret MUST ever be committed; no `NEXT_PUBLIC_` prefix on secret variables.
11. `docs/adr/` MUST contain ADR-001 (Next.js only, no separate backend), ADR-002 (Resend; DB optional, default none), ADR-004 (no animation libraries; CSS transitions only), ADR-005 (Tailwind v4 `@theme` tokens backed by CSS variables). Each ADR MUST have: Title, Status, Context, Decision, Consequences (≤ 25 lines).
12. A `README.md` MUST document: prerequisites (Node LTS), install, run, scripts, folder map, and the spec-driven workflow.
13. Dependencies beyond the scaffold MUST be limited to: `prettier`, `clsx`, `tailwind-merge` (the latter two are consumed in spec 01 and MAY be deferred to it).
14. The initial git history MUST have a first commit on `main` and the GitHub remote set; the repo visibility is decided by the owner.

## 5. UI / Design Specification

No visual UI ships in this spec. The default scaffold home page MUST be reduced to a minimal placeholder (single `<main>` with an `<h1>` of the site title) so no create-next-app branding remains. Layout, tokens, and typography are defined in spec 01.

- Accessibility: placeholder page MUST have `lang="en"` on `<html>`, one `<h1>`, and a `<main>` landmark.
- Anti-patterns: no default Tailwind palette use, no demo CSS, no unused boilerplate images.

## 6. Data Model / Content

Placeholder files only (empty typed exports), created so imports resolve in later specs:

```ts
// src/data/site.ts
export const site = {
  name: "TBD (owner input)",
  role: "Python Developer & AI Engineer",
  email: "TBD (owner input)",
  links: { github: "TBD (owner input)", linkedin: "TBD (owner input)" },
} as const;
```

Other data files (`skills.ts`, `projects.ts`, `experience.ts`, `certificates.ts`) are created in their own specs; this spec only creates the `src/data/` directory and `site.ts`.

T0.1 content checklist (owner supplies; tracked in `STATUS.md` Blockers): real name, tagline, photo, location, email, GitHub/LinkedIn URLs, resume PDF, internship details, certificate list, project screenshots/repo links, skill confirmation.

## 7. Components & Files

| File path                                                                     | Component/function | Server/Client | Responsibility                                           |
| ----------------------------------------------------------------------------- | ------------------ | ------------- | -------------------------------------------------------- |
| `src/app/layout.tsx`                                                          | `RootLayout`       | Server        | `<html lang="en">`, `<body>`, imports `globals.css` only |
| `src/app/page.tsx`                                                            | `Home`             | Server        | Minimal placeholder                                      |
| `src/app/globals.css`                                                         | —                  | —             | `@import "tailwindcss";` only                            |
| `src/data/site.ts`                                                            | `site`             | —             | Placeholder site data                                    |
| `src/components/{ui,layout,sections}/.gitkeep`                                | —                  | —             | Reserve structure                                        |
| `src/lib/.gitkeep`, `src/types/.gitkeep`                                      | —                  | —             | Reserve structure                                        |
| `public/{certificates,projects}/.gitkeep`                                     | —                  | —             | Asset dirs                                               |
| `docs/adr/001…005`                                                            | —                  | —             | Decision records                                         |
| `.env.example`, `.gitignore`, `.prettierrc`, `eslint.config.mjs`, `README.md` | —                  | —             | Tooling and docs                                         |

No new UI primitives. No new dependencies beyond item 13 of §4.

## 8. Technical Constraints

- Node LTS (version recorded in `README.md` and `package.json` `engines`).
- Package manager: `npm` (matches `plan.md §6` commands); lockfile committed.
- Next.js config: default; security headers deferred to T5.8.
- Fonts via `next/font` are deferred to spec 01; the scaffold's default font imports MUST be removed.
- Build output MUST be static for the placeholder page.
- Performance budget: scaffold first-load JS ≤ the Next.js default for an empty page (no added client JS).

## 9. Acceptance Criteria

- [ ] Given a fresh clone, when `npm install && npm run dev` runs, then the placeholder page loads at `localhost:3000` with no console errors.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run format:check` all exit 0.
- [ ] `tsconfig.json` has `strict: true` and the `@/*` alias; an import using `@/data/site` resolves.
- [ ] No `tailwind.config.js` exists; `globals.css` uses `@import "tailwindcss";`.
- [ ] Folder structure matches `plan.md §2` (verified by directory listing).
- [ ] `.env.example` contains all variables in §4.8; `.env*` is git-ignored.
- [ ] ADR-001, 002, 004, 005 exist, each with all five headings.
- [ ] `README.md` documents install, run, scripts, and workflow.
- [ ] Git: first commit exists on `main`; GitHub remote configured; `git status` is clean.
- [ ] Placeholder page contains no create-next-app branding and has one `<h1>` inside `<main>`.

## 10. Test Plan

Manual: run the commands in §9 on a clean clone; inspect the repo tree against `plan.md §2`; confirm `git ls-files` contains no `.env` file or secrets. Automated: none (no test framework in v1 foundation).

## 11. Risks & Edge Cases

- `prettier-plugin-tailwindcss` may lag Tailwind v4 → omit if incompatible.
- create-next-app flags/defaults change between versions → pin the resulting versions in `package.json` and record them in the README.
- Windows/WSL line endings → add `.gitattributes` with `* text=auto`; Prettier `endOfLine: "lf"`.
- Accidental secret commit → `.gitignore` is written before the first commit.
- Content (T0.1) not ready → does not block T0.2–T0.7; placeholders are used.

## 12. Open Questions

| Question                                                              | Impact                 | Default if unanswered                                |
| --------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------- |
| GitHub repo name and public/private?                                  | T0.3 remote setup      | `building-portfolio`, private until content is ready |
| Preferred Node version / package manager (npm vs pnpm)?               | Scripts, README        | Node LTS + npm                                       |
| Does `prettier-plugin-tailwindcss` support the installed Tailwind v4? | Format config          | Omit plugin if unverified                            |
| Real name, links, email, photo, resume (T0.1)?                        | `site.ts`, later specs | `TBD (owner input)` placeholders                     |
| Owner wants Husky/pre-commit hooks now?                               | Extra dependency       | No (out of scope for v1)                             |

## 13. Review Checklist (owner)

- [ ] Matches requirements and plan §2 structure
- [ ] No scope creep (no tokens, fonts, or sections)
- [ ] Open questions answered
