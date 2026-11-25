# ADR-004: No animation libraries

- **Status:** Accepted
- **Date:** 2026-11-25

## Context

The design is editorial and minimal. Animation libraries add bundle size and client JS (NFR-7).

## Decision

Use CSS transitions only (about 150 ms ease-out), wrapped in `motion-safe:` and honoring `prefers-reduced-motion`.

## Consequences

- Smaller JS bundle and mostly Server Components.
- No complex choreographed animation.
- Any library requires a new ADR justifying it.
