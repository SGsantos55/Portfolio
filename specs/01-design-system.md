# 01 — Design System

- **Status:** Implemented
- **Phase:** 1 — Design system (approval gate)
- **Requirements:** Requirements §5 (Design System), NFR-2, NFR-3, NFR-5, NFR-7, FR-8.2 (form primitives only)
- **Tasks:** T1.1–T1.9 (incl. T1.1b)
- **Depends on:** 00-project-foundation
- **Date:** 2026-11-25

## 1. Goal

After this ships, the owner can open `/design` and approve (or revise) the colors, fonts, spacing, and every reusable primitive, with all interactive states visible. Every later section spec builds only from these tokens and primitives, so approving here prevents visual drift and rework.

## 2. Scope

**In scope:**

- Tokens in `src/app/globals.css` (`:root` variables mapped through Tailwind v4 `@theme`).
- Fonts via `next/font/google`: Fraunces, Inter, JetBrains Mono.
- `cn()` helper (`clsx` + `tailwind-merge`).
- Primitives: `Container`, `Section`, `Heading`, `Text`, `Rule`, `Button`, `LinkArrow`, `Tag`, `Input`, `Textarea`, `Label`, `FieldError`, `Card`.
- Global `focus-visible` and `prefers-reduced-motion` styles.
- `/design` preview page (not linked from site navigation, excluded from production).
- Contrast verification table recorded in `plan.md §4` (T1.3).

**Out of scope:**

- Header, footer, mobile menu, hero, or any section (specs 02+).
- Dark theme (tokens MUST allow it later; no dark values now).
- Form submission, validation, Zod (spec 09).
- Icon library, animation library, Storybook, component tests.

## 3. User Stories

- As the owner, I want one preview page of all components and states so that I can approve the look in one sitting.
- As the owner, I want to change the accent color in one place so that the whole site updates.
- As an implementing agent, I want named tokens and primitives so that I never write raw colors or arbitrary values.
- As a recruiter, I want readable, high-contrast text so that I can scan the site quickly.

## 4. Functional Specification

**Tokens**

1. `globals.css` MUST begin with `@import "tailwindcss";` followed by `:root` variables and an `@theme` block; there MUST NOT be a `tailwind.config.js` (ADR-005).
2. Colors MUST be defined as `--color-bg`, `--color-surface`, `--color-ink`, `--color-ink-muted`, `--color-line`, `--color-line-strong`, `--color-accent`, `--color-accent-hover`, `--color-accent-ink`, `--color-success`, `--color-danger`, with values per §5. The default Tailwind palette MUST be disabled via `--color-*: initial;` at the start of `@theme`.
3. Radius tokens MUST be `--radius-sm: 4px`, `--radius-md: 6px`; pill radius is allowed only for `Tag`.
4. One shadow token `--shadow-sm` MUST exist, used only by popovers/modals (none ship in this spec).
5. Font tokens `--font-display`, `--font-sans`, `--font-mono` MUST resolve to the `next/font` CSS variables.
6. A type scale MUST be defined as `--text-*` tokens: xs 0.75rem, sm 0.875rem, base 1rem, lg 1.125rem, xl 1.25rem, 2xl 1.5rem, 3xl 2rem, 4xl 3rem, hero `clamp(2.5rem, 8vw, 4.5rem)`.

**Fonts** 7. Fonts MUST load through `next/font/google` with `display: "swap"` and a `latin` subset, applied as CSS variables on `<html>`; no `<link>` tags to Google. 8. Exactly three families MUST be loaded; unused weights MUST NOT be requested (Fraunces variable, Inter variable, JetBrains Mono 400/500).

**Global styles** 9. Body MUST use `bg-bg text-ink font-sans`, line-height 1.6, base size 1rem. 10. `:focus-visible` MUST show a 2px `--color-accent` outline with 2px offset on all interactive elements; the outline MUST NOT be removed anywhere. 11. Under `@media (prefers-reduced-motion: reduce)`, transitions and animations MUST be effectively disabled (duration ≈ 0). Components MUST use `motion-safe:` for transitions of 150 ms ease-out.

**Primitives** (all MUST be token-only, mobile-first, accept `className` merged via `cn()`, and forward standard HTML props) 12. `Container`: centers content at `max-w-5xl` with `px-5 sm:px-8`. 13. `Section`: renders `<section>` with vertical rhythm `py-16 md:py-24`, an optional mono eyebrow label (e.g. "02 — Skills"), and `aria-labelledby` pointing to its heading `id` when a heading is provided. 14. `Heading`: `level` prop 1–4 sets the element; `size` prop controls visual size independently so semantic order is never sacrificed for looks. Display font for levels 1–2, sans for 3–4. 15. `Text`: variants `body`, `muted`, `mono-meta` (mono, xs/sm, muted). 16. `Rule`: 1px `--color-line` horizontal divider (`<hr>`, decorative). 17. `Button`: variants `primary`, `secondary`, `ghost`; renders `<button>` or, when `href` is given, a Next `<Link>`. States MUST include default, hover, focus-visible, active, disabled (`disabled` or `aria-disabled`), and loading (`loading` prop sets `aria-busy`, disables clicks, keeps width stable). Minimum hit area 44×44 px. 18. `LinkArrow`: text link with a trailing arrow glyph (`→`, `aria-hidden`); external links (`external` prop) MUST add `target="_blank"` and `rel="noopener noreferrer"` and an accessible "(opens in new tab)" label. 19. `Tag`: mono, xs, 1px `--color-line` border, pill radius, non-interactive (`<span>`). 20. `Label`, `Input`, `Textarea`: `Label` MUST associate with its control via `htmlFor`; controls use `--color-surface` background and `--color-line-strong` border; states: default, hover, focus-visible, disabled, invalid (`aria-invalid="true"`, `--color-danger` border). 21. `FieldError`: renders `<p>` with `--color-danger` text and an `id` that the control references through `aria-describedby`; renders nothing when no message. 22. `Card`: bordered (`--color-line`), `--radius-md`, `--color-surface` background, no shadow; MUST be documented as "use sparingly" and MUST NOT be used for skills or the project list.

**`/design` page** 23. `/design` MUST show: color swatches with token name and contrast ratio, type scale samples in all three fonts, spacing/radius samples, and every primitive in every state (hover/focus/active cannot be shown statically — list them with a "try it" instruction; disabled, loading, invalid are rendered statically). 24. In production, `/design` MUST return 404 (`notFound()` when `process.env.NODE_ENV === "production"`), and MUST have `robots: noindex`.

## 5. UI / Design Specification

**Token values** (proposed; contrast measured against `--color-bg` unless noted)

| Token                  | Value     | Use                          | Contrast                             |
| ---------------------- | --------- | ---------------------------- | ------------------------------------ |
| `--color-bg`           | `#F7F5F0` | page                         | —                                    |
| `--color-surface`      | `#FFFFFF` | inputs, cards                | —                                    |
| `--color-ink`          | `#14130F` | primary text                 | 17.06:1                              |
| `--color-ink-muted`    | `#5B574E` | secondary text               | 6.60:1 (7.20 on surface)             |
| `--color-line`         | `#DDD8CC` | decorative rules/borders     | 1.31:1 (decorative only)             |
| `--color-line-strong`  | `#7F7A6D` | input borders (NEW, see §12) | 3.93:1 (≥ 3:1 required, WCAG 1.4.11) |
| `--color-accent`       | `#B83A0B` | links, CTA                   | 5.28:1 (5.76 on surface)             |
| `--color-accent-hover` | `#932E08` | hover                        | 7.31:1                               |
| `--color-accent-ink`   | `#FFFFFF` | text on accent               | 5.76:1 on accent                     |
| `--color-success`      | `#1F7A3D` | form feedback only           | 4.93:1                               |
| `--color-danger`       | `#B42318` | form feedback only           | 6.03:1                               |

Ratios were computed with the WCAG relative-luminance formula; T1.3 records them in `plan.md §4`.

**Typography roles**

- Display (Fraunces): `Heading` levels 1–2, hero.
- Sans (Inter): paragraphs, buttons, form text, level 3–4 headings.
- Mono (JetBrains Mono): `Tag`, eyebrow labels, dates, metadata.
- Body 1rem (≥ 16 px), line-height 1.6; headings line-height 1.1–1.25.

**Layout per breakpoint** (`/design` page)

- Mobile (360): single column, swatches in 2 columns, primitives stacked, no horizontal scroll.
- Tablet (768): swatches 3 columns; component demos in two-column rows (label left, demo right).
- Desktop (1280): content at `max-w-5xl` centered; swatches 4 columns; two-column rows retained.

**Accessibility**

- `/design` has one `<h1>`, a `<main>` landmark, and `Section` headings in order.
- All text/background pairs listed above meet WCAG 2.2 AA (≥ 4.5:1 text, ≥ 3:1 UI borders).
- Focus order follows DOM order; focus ring always visible.
- Reduced motion respected (FR 11).

**What NOT to do**
Gradients, glassmorphism, glows, floating decor, shadows beyond `--shadow-sm`, radii above `--radius-md` (except `Tag` pills), arbitrary Tailwind values, default palette classes (`gray-600`, `indigo-600`), `@apply` for repeated patterns, repeated card grids.

## 6. Data Model / Content

No content data file. Component prop contracts:

```ts
type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  href?: string; // renders <Link> when set
} & React.ComponentPropsWithoutRef<"button">;

type HeadingProps = {
  level: 1 | 2 | 3 | 4;
  size?: "hero" | "4xl" | "3xl" | "2xl" | "xl" | "lg";
} & React.ComponentPropsWithoutRef<"h1">;

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
};
```

## 7. Components & Files

| File                               | Component/function                         | Server/Client | Responsibility                                             |
| ---------------------------------- | ------------------------------------------ | ------------- | ---------------------------------------------------------- |
| `src/app/globals.css`              | tokens, global styles                      | —             | `@theme`, focus, reduced motion                            |
| `src/app/layout.tsx`               | `RootLayout`                               | Server        | Load three fonts, apply variables                          |
| `src/lib/cn.ts`                    | `cn()`                                     | —             | `clsx` + `tailwind-merge`                                  |
| `src/components/ui/container.tsx`  | `Container`                                | Server        | Width + padding                                            |
| `src/components/ui/section.tsx`    | `Section`                                  | Server        | Rhythm, eyebrow, heading link                              |
| `src/components/ui/heading.tsx`    | `Heading`                                  | Server        | Semantic level + visual size                               |
| `src/components/ui/text.tsx`       | `Text`                                     | Server        | Body/muted/mono-meta                                       |
| `src/components/ui/rule.tsx`       | `Rule`                                     | Server        | Divider                                                    |
| `src/components/ui/button.tsx`     | `Button`                                   | Server        | Variants and states (no client state; `loading` is a prop) |
| `src/components/ui/link-arrow.tsx` | `LinkArrow`                                | Server        | Arrow link, external handling                              |
| `src/components/ui/tag.tsx`        | `Tag`                                      | Server        | Mono pill                                                  |
| `src/components/ui/form.tsx`       | `Label`, `Input`, `Textarea`, `FieldError` | Server        | Form primitives                                            |
| `src/components/ui/card.tsx`       | `Card`                                     | Server        | Sparing bordered surface                                   |
| `src/app/design/page.tsx`          | `DesignPage`                               | Server        | Preview, 404 in production                                 |

No `"use client"` is required in this spec. New primitive justified: none beyond the plan's list; `--color-line-strong` is a new token (§12).

## 8. Technical Constraints

- New dependencies: `clsx`, `tailwind-merge` only (both required by T1.1b).
- Fonts: self-hosted by `next/font`; zero layout shift from font swap (use `adjustFontFallback` default).
- Performance: no client JS added by this spec; `/design` excluded from production so it cannot affect Lighthouse.
- Tailwind class names MUST be static strings (no `bg-${x}`).
- `/design` MUST NOT appear in sitemap or navigation.

## 9. Acceptance Criteria

- [ ] Given `npm run dev`, when opening `/design`, then all tokens, fonts, and primitives render with no console errors.
- [ ] Given a production build, when requesting `/design`, then the response is 404.
- [ ] Every primitive in §7 exists and exposes the states listed in §4 (default, hover, focus-visible, active, disabled, loading/invalid where applicable).
- [ ] Searching `src/` finds no default-palette classes (e.g. `gray-`, `slate-`, `indigo-`) and no arbitrary values (`-\[`).
- [ ] `grep -r "#" src/components` finds no raw hex colors; hex appears only in `globals.css`.
- [ ] Changing `--color-accent` in `globals.css` visibly updates all accent uses on `/design`.
- [ ] Contrast table (§5) is recorded in `plan.md §4`; all text pairs ≥ 4.5:1 and input border ≥ 3:1.
- [ ] Keyboard-only walkthrough: every interactive element reachable, focus ring visible.
- [ ] With OS "reduce motion" enabled, no transitions play.
- [ ] Verified at 360 / 768 / 1280 px, no horizontal scroll.
- [ ] Lighthouse (mobile) A11y ≥ 95 on `/design` (dev build served via `npm run build && npm start` with the production guard temporarily bypassed, or measured on `npm run dev`).
- [ ] `lint`, `typecheck`, `build`, `format:check` pass.
- [ ] Owner approval recorded in `STATUS.md` (T1.9).

## 10. Test Plan

Manual: open `/design` at three widths; tab through everything; hover/press each control; toggle OS reduced motion; swap the accent token to confirm propagation; run the grep checks in §9. Automated: none for v1 (no component test framework; the primitives contain no validation logic).

## 11. Risks & Edge Cases

- Fraunces variable font adds weight → request only needed axes; check the font payload on the network tab.
- Disabling the default palette (`--color-*: initial`) can break any leftover scaffold classes → grep before merging.
- Very long text in `Button`/`Tag` → buttons wrap and keep min height; tags truncate with `max-w-full`.
- `Heading` misuse (skipping levels) → `/design` documents the rule: choose `level` for structure, `size` for looks.
- JS disabled → all primitives are server-rendered; nothing depends on client JS.
- Hover states do not exist on touch → no information is conveyed by hover alone.

## 12. Open Questions

| Question                                                                                                                      | Impact                             | Default if unanswered |
| ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | --------------------- |
| Approve burnt-orange accent `#B83A0B`, or choose teal `#0F6B6B` / ink-blue `#2740B8`?                                         | Whole palette                      | Burnt orange          |
| Approve Fraunces + Inter + JetBrains Mono?                                                                                    | Typography                         | As proposed           |
| Add `--color-line-strong` (`#7F7A6D`) for input borders? `--color-line` alone is 1.31:1 and fails WCAG 1.4.11 for form fields | Adds one token beyond `plan.md §4` | Yes, add it           |
| Should `/design` stay in the repo permanently (dev-only) or be deleted after approval?                                        | Maintenance                        | Keep, dev-only        |
| Include a dark theme later?                                                                                                   | Token structure only               | Defer to backlog      |

## 13. Review Checklist (owner)

- [ ] Matches requirements and design system principles (requirements §5)
- [ ] No scope creep (no sections, no layout chrome)
- [ ] Open questions answered
- [ ] Colors, fonts, and look approved on `/design`
