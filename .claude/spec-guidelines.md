# Spec Writing Guidelines (for the agent)

Read by `/spec`. Goal: a spec precise enough that another agent can implement it without asking questions, and the owner can review it in 5 minutes.

## Project context (do not re-decide)

- Next.js App Router + TypeScript (strict) + Tailwind v4 (CSS-first `@theme`) — see `plan.md`.
- Content lives in `src/data/*.ts`, never hardcoded in components.
- Server Components by default; Client Components only where interactivity requires.
- Design: editorial minimalism, one accent, tokens only, no animation libs, no repetitive cards, no arbitrary Tailwind values.
- Design system (spec 01) must be approved before any section spec is implemented.

## Standard spec numbering

| Spec | Name                      | Covers                                              |
| ---- | ------------------------- | --------------------------------------------------- |
| 00   | project-foundation        | Tooling, structure, conventions (Phase 0)           |
| 01   | design-system             | Tokens, fonts, primitives, `/design` page (Phase 1) |
| 02   | layout-navigation         | Header, mobile menu, footer (FR-1)                  |
| 03   | hero-about                | FR-2, FR-3, FR-9                                    |
| 04   | skills                    | FR-4                                                |
| 05   | projects-showcase         | FR-5 list/featured + data model                     |
| 06   | project-detail-pages      | FR-5.3–5.5                                          |
| 07   | experience                | FR-6                                                |
| 08   | certificates              | FR-7                                                |
| 09   | contact-form              | FR-8                                                |
| 10   | seo-metadata              | FR-10                                               |
| 11   | performance-accessibility | NFR-1..4 audit                                      |

One spec = one reviewable feature. If a spec would exceed ~250 lines, split it.

## Template (use these exact headings)

```markdown
# NN — <Feature Title>

- **Status:** Draft <!-- Draft | Implemented -->
- **Phase:** <phase number/name>
- **Requirements:** FR-x.y, NFR-z
- **Tasks:** Tx.y–Tx.z
- **Depends on:** <spec numbers or "none">
- **Date:** YYYY-MM-DD

## 1. Goal

One or two sentences: what the visitor/owner can do after this ships, and why it matters.

## 2. Scope

**In scope:** bullets
**Out of scope:** bullets (explicitly name tempting extras)

## 3. User Stories

- As a <recruiter/collaborator/owner>, I want … so that …

## 4. Functional Specification

Numbered, testable statements ("The header MUST …"). Use MUST / SHOULD / MAY.
Include content structure, behavior, states (default, hover, focus-visible, active, disabled, loading, empty, error, success).

## 5. UI / Design Specification

- Layout per breakpoint: mobile (360), tablet (768), desktop (1280). Describe, don't just say "responsive".
- Tokens used (colors, type scale, spacing, radius) — reference by name, never raw values.
- Typography roles (display / body / mono) per element.
- Accessibility: landmarks, heading levels, focus order, aria, contrast, reduced motion.
- What NOT to do (anti-patterns relevant to this feature).

## 6. Data Model / Content

TypeScript types and an example entry. Name the data file (e.g. `src/data/skills.ts`). Mark unknown real content as `TBD (owner input)`.

## 7. Components & Files

Table: file path | component/function | server or client | responsibility.
Reuse existing primitives from the design system; list any NEW primitive and justify it.

## 8. Technical Constraints

Next.js/Tailwind specifics, dependencies allowed (default: none new — justify any), performance budget, image handling (`next/image`, sizes, alt), security notes.

## 9. Acceptance Criteria

Checklist, each item objectively verifiable:

- [ ] Given … when … then …
- [ ] Lighthouse (mobile) A11y ≥ 95, no CLS regressions
- [ ] Keyboard-only walkthrough passes
- [ ] Verified at 360 / 768 / 1280 px, no horizontal scroll
- [ ] `lint`, `typecheck`, `build` pass

## 10. Test Plan

Manual steps and any automated checks (unit for validation logic, e2e only for contact flow).

## 11. Risks & Edge Cases

Long titles, missing image, no live demo link, JS disabled, slow network, etc.

## 12. Open Questions

Owner decisions/content needed. Each: question | impact | default if unanswered.

## 13. Review Checklist (owner)

- [ ] Matches requirements and design system
- [ ] No scope creep
- [ ] Open questions answered
```

## Quality rules

1. **Traceable:** every spec cites FR/NFR/task IDs from `requirements.md`/`tasks.md`. If the spec needs a requirement that doesn't exist, propose it under Open Questions; don't silently add scope.
2. **Testable:** no vague words ("nice", "clean", "modern", "fast") without a measurable criterion.
3. **Specific over generic:** describe the actual layout of _this_ section (columns, order, alignment, what is mono vs serif), not "a responsive card grid".
4. **Token-only styling:** reference design tokens; never introduce a color/font/radius not in the design system. If one is needed, flag a design-system change.
5. **No code dumps:** types, signatures, and short snippets are fine; full component implementations are not.
6. **Honest content:** never invent internship details, dates, metrics, certificates, or links. Use `TBD (owner input)`.
7. **Accessibility is a requirement,** not an afterthought: every interactive element states keyboard + focus + label behavior.
8. **Performance-aware:** default to Server Components; justify every `"use client"`; no new dependencies without justification.
9. **Skills credibility:** only list technologies the owner confirmed (see requirements FR-4 warning).
10. **Small & independent:** one feature per spec; list dependencies; avoid cross-spec duplication — link instead.
11. **Status in heading:** new specs start as `Draft`. Once a spec is implemented, set its `**Status:**` line to `Implemented` and mirror it in `STATUS.md`.
12. **No git/GitHub steps:** specs must not include git init, commits, or GitHub repo/remote setup.
13. **Don't implement:** the spec command writes specs only.

## Arguments cheat-sheet for `/spec`

Format: `/spec NN-kebab-name [optional hints]`

```
/spec 00-project-foundation
/spec 01-design-system
/spec 02-layout-navigation
/spec 03-hero-about
/spec 04-skills
/spec 05-projects-showcase
/spec 06-project-detail-pages
/spec 07-experience
/spec 08-certificates
/spec 09-contact-form
/spec 10-seo-metadata
/spec 11-performance-accessibility
/spec 12-deployment
```

Example with hints: `/spec 09-contact-form use Resend, honeypot + Upstash rate limit`.
