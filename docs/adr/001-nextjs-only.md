# ADR-001: Next.js only, no separate backend

- **Status:** Accepted
- **Date:** 2026-11-25

## Context

The site is mostly static content. The only dynamic need is the contact form.

## Decision

Use Next.js (App Router) for everything. The contact endpoint is a Server Action or Route Handler. No Flask/Django service.

## Consequences

- One deployable unit on Vercel; less infrastructure.
- Server code is limited to the contact flow.
- A separate backend can be added later if requirements outgrow this.
