# ADR-002: Resend for email; database optional

- **Status:** Accepted
- **Date:** 2026-11-25

## Context

Contact messages must reach the owner reliably. Persisting messages is optional (requirements FR-8.6).

## Decision

Send email with Resend. Do not persist messages in v1 (no database) unless the owner asks.

## Consequences

- Needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` as environment variables.
- Messages exist only in the owner's inbox.
- PostgreSQL can be added later via `DATABASE_URL` without changing the form contract.
