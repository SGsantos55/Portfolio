# STATUS

_Last updated: 2026-11-25_

**Current phase:** Phase 0 — Foundation (specs written, awaiting owner review)

## Phase progress

| Phase | Name                  | Status                         | Approved |
| ----- | --------------------- | ------------------------------ | -------- |
| 0     | Foundation            | 🟡 In progress (specs drafted) | ☐        |
| 1     | Design system         | ⚪ Not started                 | ☐        |
| 2     | Core portfolio        | ⚪ Not started                 | ☐        |
| 3     | Projects & experience | ⚪ Not started                 | ☐        |
| 4     | Contact               | ⚪ Not started                 | ☐        |
| 5     | SEO & optimization    | ⚪ Not started                 | ☐        |
| 6     | Deployment            | ⚪ Not started                 | ☐        |

## Requirement tracker

| ID    | Requirement             | Status |
| ----- | ----------------------- | ------ |
| FR-1  | Navigation & layout     | ⚪     |
| FR-2  | Hero                    | ⚪     |
| FR-3  | About                   | ⚪     |
| FR-4  | Skills                  | ⚪     |
| FR-5  | Projects + detail pages | ⚪     |
| FR-6  | Experience              | ⚪     |
| FR-7  | Certifications          | ⚪     |
| FR-8  | Contact                 | ⚪     |
| FR-9  | Resume download         | ⚪     |
| FR-10 | SEO & metadata          | ⚪     |

## NFR measurements (fill in at Phase 5)

| Metric                          | Target          | Actual |
| ------------------------------- | --------------- | ------ |
| Lighthouse Performance (mobile) | ≥ 95            | —      |
| Lighthouse Accessibility        | ≥ 95            | —      |
| Lighthouse SEO                  | ≥ 95            | —      |
| LCP / CLS                       | < 2.5 s / < 0.1 | —      |

## Specs

| Spec                                    | Status                                      | Date       |
| --------------------------------------- | ------------------------------------------- | ---------- |
| `specs/00-project-foundation.md`        | Implemented                                 | 2026-11-25 |
| `specs/01-design-system.md`             | Implemented (awaiting owner approval, T1.9) | 2026-11-25 |
| `specs/02-layout-navigation.md`         | Implemented                                 | 2026-11-25 |
| `specs/03-hero-about.md`                | Implemented                                 | 2026-11-25 |
| `specs/04-skills.md`                    | Implemented                                 | 2026-11-25 |
| `specs/05-projects-showcase.md`         | Implemented                                 | 2026-11-25 |
| `specs/06-project-detail-pages.md`      | Implemented                                 | 2026-11-25 |
| `specs/07-experience.md`                | Implemented                                 | 2026-11-25 |
| `specs/08-certificates.md`              | Implemented                                 | 2026-11-25 |
| `specs/09-contact-form.md`              | Implemented                                 | 2026-11-25 |
| `specs/10-seo-metadata.md`              | Implemented                                 | 2026-11-25 |
| `specs/11-performance-accessibility.md` | Draft                                       | 2026-11-25 |

## Done

- Raw brief (`therock.md`) reviewed and evaluated.
- `requirements.md`, `plan.md`, `tasks.md`, `STATUS.md` drafted.

## Next

1. Owner reviews the specs and answers Open Questions (requirements §7).
2. T0.2–T0.7: scaffold project, tooling, structure.

## Blockers / decisions needed

- [ ] Internship details (organization, dates, responsibilities)
- [ ] Real links (GitHub, LinkedIn, email), photo, resume PDF
- [ ] Which projects have repos/screenshots; confirm skills to list (Docker, Scikit-learn, pandas?)
- [ ] Accent color approval (default: burnt orange `#B83A0B`)
- [ ] Contact: email only vs. also PostgreSQL storage
- [ ] Domain choice

## Decisions log

| Date       | Decision                                                  |
| ---------- | --------------------------------------------------------- |
| 2026-11-25 | Next.js (App Router) + TS + Tailwind; no separate backend |
| 2026-11-25 | Forest Monitoring is the featured project                 |
| 2026-11-25 | Design system must be approved before building sections   |
