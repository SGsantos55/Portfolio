# Building Portfolio

Developer portfolio: Python Developer & AI Engineer. Built with Next.js (App Router), TypeScript (strict), and Tailwind CSS v4.

## Prerequisites

- Node.js 20 or newer (LTS)
- npm

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values when the contact form is built
npm run dev                  # http://localhost:3000
```

## Scripts

| Script                            | Purpose                  |
| --------------------------------- | ------------------------ |
| `npm run dev`                     | Start dev server         |
| `npm run build` / `start`         | Production build / serve |
| `npm run lint`                    | ESLint                   |
| `npm run typecheck`               | `tsc --noEmit`           |
| `npm run format` / `format:check` | Prettier write / check   |

## Folder map

- `src/app` — routes, layout, `globals.css`
- `src/components/{ui,layout,sections}` — primitives, layout, page sections
- `src/data` — typed content (never hardcode content in components)
- `src/lib`, `src/types` — helpers and shared types
- `public` — resume, certificates, project screenshots
- `docs/adr` — architecture decision records
- `specs` — feature specs

## Workflow

Spec-driven: spec → implement → review → sign-off. See `requirements.md`, `plan.md`, `tasks.md`, `STATUS.md`. The design system (spec 01) must be approved before any section is built.
