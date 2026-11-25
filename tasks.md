# Tasks

Legend: `[ ]` todo · `[~]` in progress · `[x]` done. Each task lists requirement IDs. Update `STATUS.md` after finishing a phase.
Rule: **do not start a phase until the previous phase's review task is checked.**

## Phase 0 — Foundation

- [ ] T0.1 Gather real content: name, tagline, links, photo, resume, internship details, certificates, project screenshots (Open Questions in requirements §7)
- [x] T0.2 Init Next.js (App Router, TypeScript, Tailwind, ESLint, `src/` dir)
- [~] T0.3 Init git repo + `.gitignore` + first commit; create GitHub repo (local repo done; GitHub repo pending)
- [x] T0.4 Add Prettier + scripts: `lint`, `typecheck`, `format`
- [x] T0.5 Create folder structure from plan §2; `.env.example`
- [x] T0.6 Write `docs/adr/` ADR-001, 002, 004, 005
- [ ] T0.7 **Review:** structure + tooling approved

## Phase 1 — Design system (approval gate)

- [ ] T1.1 Define tokens in `globals.css` (colors, radius, shadow, spacing, type scale) and map via Tailwind `@theme`
- [ ] T1.1b Add `cn()` helper (`clsx` + `tailwind-merge`); remove default palette usage per plan "Tailwind conventions"
- [ ] T1.2 Load fonts with `next/font` (display, body, mono)
- [ ] T1.3 Verify color contrast pairs (AA) and record results in plan §4
- [ ] T1.4 Build primitives: Container, Section, Heading, Text, Rule
- [ ] T1.5 Build Button (3 variants), LinkArrow, Tag
- [ ] T1.6 Build form primitives: Input, Textarea, Label, FieldError
- [ ] T1.7 Build `/design` preview page showing all components + states (hover, focus, disabled)
- [ ] T1.8 Add reduced-motion + focus-visible global styles
- [ ] T1.9 **Review:** owner approves design system (colors, fonts, look) — or revises tokens

## Phase 2 — Core portfolio (FR-1, FR-2, FR-3, FR-4, FR-9)

- [ ] T2.1 `data/site.ts` (name, role, links, meta) and `data/skills.ts`
- [ ] T2.2 Root layout: Header (desktop nav), MobileMenu (client), Footer
- [ ] T2.3 Hero section with CTAs + resume download
- [ ] T2.4 About section
- [ ] T2.5 Skills section (rules/definition-list layout)
- [ ] T2.6 Add `public/resume.pdf`
- [ ] T2.7 Responsive + keyboard + Lighthouse check
- [ ] T2.8 **Review:** core pages approved

## Phase 3 — Projects, experience, certificates (FR-5, FR-6, FR-7)

- [ ] T3.1 Define `Project` type and `data/projects.ts` (decide TS vs MDX → ADR-003)
- [ ] T3.2 Featured project component (Forest Monitoring)
- [ ] T3.3 Project list rows component
- [ ] T3.4 `/projects/[slug]` page with `generateStaticParams` + per-page metadata
- [ ] T3.5 Write detail content for each published project (problem, architecture, decisions, challenges)
- [ ] T3.6 Optimize screenshots with `next/image` (sizes, alt text)
- [ ] T3.7 Experience section + `data/experience.ts` (needs real internship details)
- [ ] T3.8 Certificates grid + `data/certificates.ts` + lightbox/preview
- [ ] T3.9 Responsive + a11y check
- [ ] T3.10 **Review:** content and layout approved

## Phase 4 — Contact (FR-8)

- [ ] T4.1 Zod schema in `lib/validation.ts` (shared client/server)
- [ ] T4.2 Contact form UI (client): fields, loading, success, error states
- [ ] T4.3 Server Action / route handler: validate → honeypot → rate limit → send
- [ ] T4.4 Resend email integration (`lib/email.ts`), reply-to visitor, sanitize subject
- [ ] T4.5 Rate limiting (Upstash or equivalent) — document choice
- [ ] T4.6 Optional: persist messages in PostgreSQL (skip if not wanted)
- [ ] T4.7 Social links block (GitHub, LinkedIn, email)
- [ ] T4.8 Test: valid, invalid, honeypot filled, rate-limited, email provider failure
- [ ] T4.9 **Review:** end-to-end send verified in a real inbox

## Phase 5 — SEO & optimization (FR-10, NFR-1..4)

- [ ] T5.1 Site + per-page metadata, canonical, Open Graph, Twitter
- [ ] T5.2 `opengraph-image`, favicon, `sitemap.ts`, `robots.ts`
- [ ] T5.3 JSON-LD `Person`
- [ ] T5.4 Image optimization audit (formats, sizes, priority on LCP image)
- [ ] T5.5 Accessibility audit (axe, keyboard, screen-reader spot check, contrast)
- [ ] T5.6 Lighthouse ≥ 95 on mobile for Perf/A11y/SEO/Best Practices; record scores
- [ ] T5.7 Responsive test 360 / 768 / 1024 / 1440
- [ ] T5.8 Security headers in `next.config`
- [ ] T5.9 **Review:** audit results accepted

## Phase 6 — Deployment

- [ ] T6.1 Production build locally (`lint`, `typecheck`, `build`, `start`)
- [ ] T6.2 Deploy to Vercel; set env vars
- [ ] T6.3 Domain + HTTPS (if purchased)
- [ ] T6.4 Production smoke test: all routes, resume download, contact form
- [ ] T6.5 Submit sitemap (Search Console); verify OG previews (LinkedIn/X share)
- [ ] T6.6 Replace all placeholder content; final proofread
- [ ] T6.7 **Sign-off:** Definition of Done met (requirements §8)

## Backlog (post-v1)

- Dark mode via tokens
- Blog / writing section
- Analytics (privacy-friendly)
- Project demo videos / GIFs
