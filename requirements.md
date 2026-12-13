# Requirements — Developer Portfolio

> Source: `therock.md` (raw brief). This document is the refined, reviewable version.
> Status of each requirement is tracked in `STATUS.md`.

## 1. Purpose & Positioning

A personal portfolio positioning the owner as a **Python Developer | AI Engineer** (not "a student with a list of languages").

Two pillars to communicate:

- **Backend engineering** — Python, Flask, Django, REST APIs, SQL databases, Git.
- **AI/ML engineering** — LLM apps, RAG, agents (LangChain/LangGraph), CNNs, ML projects.

Core message: _"I build real software products, integrate AI into them, and work across the backend and AI stack."_

**Audience:** recruiters, hiring managers, collaborators, other developers.
**Primary goal:** within 30 seconds a visitor knows who I am, sees the best 2–3 projects, and can contact me.

## 2. Tech Stack (decided)

| Concern            | Choice                                  | Note                                                                        |
| ------------------ | --------------------------------------- | --------------------------------------------------------------------------- |
| Framework          | Next.js (App Router)                    | SSG-first; server code only where needed                                    |
| Language           | TypeScript (strict)                     |                                                                             |
| Styling            | Tailwind CSS + CSS variables for tokens |                                                                             |
| Contact backend    | Next.js Route Handler / Server Action   | No Flask/Django needed                                                      |
| Email              | Resend (or Nodemailer/SMTP)             | Pick one in plan                                                            |
| Validation         | Zod                                     | Shared client/server schema                                                 |
| Storage (optional) | PostgreSQL                              | **Only if** message persistence is wanted; email alone is acceptable for v1 |
| Hosting            | Vercel (default)                        |                                                                             |
| VCS                | Git + GitHub                            |                                                                             |

## 3. Functional Requirements

IDs are referenced from `tasks.md` and `STATUS.md`.

### FR-1 Navigation & Layout

- FR-1.1 Header with: Home, Projects, About, Contact (+ Resume download).
- FR-1.2 Sticky/simple header, mobile menu, visible focus + active-link states.
- FR-1.3 Footer with GitHub, LinkedIn, Email.
- FR-1.4 Single-page home with anchor sections **plus** dedicated `/projects/[slug]` pages.

### FR-2 Hero

- FR-2.1 Headline stating role (Python Developer / AI Engineer).
- FR-2.2 One-line value statement (backend, ML, AI-powered apps).
- FR-2.3 CTAs: **View Projects**, **Contact Me**; secondary: **Download Resume**.

### FR-3 About

- FR-3.1 Short professional intro (2 short paragraphs, from brief §2).
- FR-3.2 Optional portrait/photo (optimized image).

### FR-4 Technical Skills

- FR-4.1 Skills grouped by category (see table below), **no logo walls, no % progress bars**.
- FR-4.2 Data comes from a structured file (`data/skills.ts`).

| Category         | Items                                       |
| ---------------- | ------------------------------------------- |
| Programming      | Python, C, C++                              |
| Backend          | Flask, Django, REST APIs                    |
| Databases        | PostgreSQL, MySQL, SQLite                   |
| Machine Learning | Scikit-learn, CNN, Deep Learning            |
| AI & LLM         | LangChain, LangGraph, RAG, AI Agents        |
| AI Tools         | LangSmith, n8n                              |
| Data Processing  | NumPy, Pandas, Matplotlib, Mel Spectrograms |
| Development      | Git, GitHub, Docker                         |

> ⚠ **Verify before publishing:** Scikit-learn, NumPy, Pandas, Matplotlib, Docker, SQLite were _added in the brief_ but are not in the original skill list. Only keep what the owner can discuss in an interview.

### FR-5 Projects

- FR-5.1 Home shows a **featured** project (Forest Monitoring) prominently, then the rest as a list/grid.
- FR-5.2 Each project record: name, slug, short description, problem solved, tech tags, key implementation details, screenshots, GitHub link, live demo link (optional), featured flag, status.
- FR-5.3 Each project has a detail page: overview, problem, architecture, technical decisions, challenges, results, links.
- FR-5.4 Per-project SEO title, description, Open Graph image.
- FR-5.5 Data comes from structured files (MDX or TS), not hardcoded in components.

Initial projects:

| #   | Project                               | Stack                                      | Role                                                 |
| --- | ------------------------------------- | ------------------------------------------ | ---------------------------------------------------- |
| 1   | **Forest Monitoring** (minor project) | CNN, Mel Spectrograms, ESP32, LoRa, TinyML | **Featured**                                         |
| 2   | Spendly — Expense Tracker             | Flask, Python, PostgreSQL/SQLite, HTML/CSS | Standard                                             |
| 3   | Corrective RAG                        | Python, LangChain, RAG, LLMs               | Standard                                             |
| 4   | Agentic AI Workflows                  | LangChain, LangGraph, LangSmith            | Standard                                             |
| 5   | LLM Chatbots                          | Python, LLMs, LangChain                    | Optional (weakest; publish only if it has substance) |

Rule: publish only projects with real depth; 3–4 strong projects beat 5 thin ones.

### FR-6 Experience

- FR-6.1 Python/Django Development Intern entry: organization, duration, responsibilities (concrete, outcome-oriented).
- FR-6.2 Academic/minor project may be listed as additional experience.
- FR-6.3 **Blocker:** organization name, dates, and real responsibilities must be supplied by the owner.

### FR-7 Certifications

- FR-7.1 Each certificate: title, issuer, date, image/preview, verification URL (optional).
- FR-7.2 Compact browsable layout (does not dominate the page); image opens in a lightbox/modal or new tab.
- FR-7.3 Data from `data/certificates.ts`; images in `public/certificates/`.

### FR-8 Contact

- FR-8.1 Social links: GitHub, LinkedIn, Email.
- FR-8.2 Form fields: Name, Email, Subject, Message, Submit.
- FR-8.3 **Server-side** validation (Zod) with field-level errors.
- FR-8.4 Spam protection: honeypot field + rate limiting (+ Cloudflare Turnstile if abuse appears).
- FR-8.5 Clear loading / success / error feedback; form is not lost on error.
- FR-8.6 Delivery: email notification to the owner (required); DB storage (optional).
- FR-8.7 No visitor authentication.
- FR-8.8 Secrets only in environment variables.

### FR-9 Resume

- FR-9.1 Visible "Download Resume" button serving a PDF from `public/`.

### FR-10 SEO & Metadata

- FR-10.1 Site metadata, Open Graph, Twitter cards, canonical URLs.
- FR-10.2 `sitemap.xml`, `robots.txt`, favicon, OG image.
- FR-10.3 JSON-LD `Person` structured data.

## 4. Non-Functional Requirements

| ID    | Requirement     | Target                                                                                                            |
| ----- | --------------- | ----------------------------------------------------------------------------------------------------------------- |
| NFR-1 | Performance     | Lighthouse ≥ 95 (Perf), LCP < 2.5 s, CLS < 0.1 on mobile                                                          |
| NFR-2 | Accessibility   | Lighthouse ≥ 95; WCAG 2.2 AA contrast; keyboard-navigable; semantic landmarks; `prefers-reduced-motion` respected |
| NFR-3 | Responsiveness  | 360 px → 1440 px+ with no horizontal scroll                                                                       |
| NFR-4 | SEO             | Lighthouse ≥ 95                                                                                                   |
| NFR-5 | Maintainability | Content in `/data`; reusable components; strict TS; ESLint + Prettier clean                                       |
| NFR-6 | Security        | Input validated server-side; no secrets in client bundle; security headers; rate-limited endpoint                 |
| NFR-7 | Bundle          | No animation/UI libraries unless justified in an ADR; JS kept minimal (prefer Server Components)                  |
| NFR-8 | Browser support | Latest 2 versions of Chrome, Firefox, Safari, Edge                                                                |

## 5. Design System Requirements

> The original CSS notes were directionally good but too abstract to implement. They are made concrete here; the exact values live in `plan.md §4` and must be approved **before** any section is built.

### Principles

- Editorial minimalism + modern software-product feel; intentional, content-driven.
- One accent color on a restrained neutral palette.
- Design tokens as CSS variables, exposed to Tailwind; **no arbitrary values** (`w-[13px]`, random hex) when a token exists.
- Subtle borders, minimal shadows, small radii, one container width.
- Do not force every section into the same card pattern (featured project ≠ project list ≠ certificates ≠ skills).

### Typography

- Display font (distinctive), body font (highly readable), mono font (tags, code, metadata).
- Loaded via `next/font` (self-hosted, no layout shift). Max 3 families.

### Must avoid

Gradient-heavy backgrounds, glassmorphism, neon glows, floating decorative elements, repetitive card grids, large radii, animation libraries, duplicated CSS, skill percentage bars, generic template layouts.

### Component rules

Every component has: a clear purpose, token-only styling, responsive behavior, and hover / focus-visible / active / disabled states.

### Gate

**Design system approved → then sections.** Any new pattern or color requires a design-system update first.

## 6. Out of Scope (v1)

- Blog/CMS, dark-mode toggle (consider later; tokens should allow it), i18n, analytics dashboards, admin panel, visitor accounts, separate Flask/Django backend.

## 7. Open Questions (owner to answer)

1. Real name, tagline, photo, location, email, GitHub/LinkedIn URLs.
2. Internship: organization, dates, responsibilities, any measurable outcomes.
3. Which projects have public repos / live demos / screenshots?
4. Certificate list with issuer, date, images, verification links.
5. Domain name (or default `*.vercel.app` for now)?
6. Contact: email-only, or also store messages in PostgreSQL?
7. Accent color preference (default proposed in plan).
8. Is Docker / Scikit-learn / pandas genuinely in your skill set?

## 8. Definition of Done (project level)

- All FR marked ✅ in `STATUS.md`; NFR targets measured and recorded.
- Production build passes (`lint`, `typecheck`, `build`).
- Deployed, contact form verified end-to-end in production.
- Placeholder content fully replaced with real content.
