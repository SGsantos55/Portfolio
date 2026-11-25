# ADR-005: Tailwind v4 `@theme` tokens backed by CSS variables

- **Status:** Accepted
- **Date:** 2026-11-25

## Context

Design tokens must be defined once and used consistently, with no arbitrary values.

## Decision

Use Tailwind v4 CSS-first configuration: `@import "tailwindcss";` followed by an `@theme` block in `globals.css`. There is no `tailwind.config.js`. Color tokens replace the default palette.

## Consequences

- Utilities read from tokens (`bg-bg`, `text-ink`).
- Tokens can support a dark theme later by swapping CSS variables.
- Tokens are defined in spec 01 (design system).
