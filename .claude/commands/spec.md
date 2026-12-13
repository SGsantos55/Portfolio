---
description: Draft a traceable feature spec in specs/ (usage: /spec 09-contact-form [hints])
argument-hint: <NN-feature-name> [optional hints]  e.g. 09-contact-form use Resend, honeypot
allowed-tools: Read, Write, Edit, Glob, Grep
---

Draft one feature spec for this portfolio. Specs only — do not implement code.

## Input

`<spec-id>` is the first token: two digits, a hyphen, then a kebab-case name (e.g. `09-contact-form`). Remaining tokens are constraints/hints for that spec, not part of the ID.

If the argument is missing or malformed, stop and show the expected format. Do not guess an ID.

## Workflow

1. **Load context.** Read `.claude/spec-guidelines.md` fully — it owns the template, quality rules, numbering map, and cheat-sheet. Then read `requirements.md`, `plan.md`, `tasks.md`, and `STATUS.md`. Cite exact FR-/NFR- and T*.* IDs; never invent them — propose a missing requirement under Open Questions.
2. **Preflight.** Glob `specs/*.md`. If `specs/<spec-id>.md` exists, stop and ask whether to revise it; never overwrite silently. If the ID is absent from both the numbering map and the cheat-sheet, warn and confirm before drafting. If the previous-number spec is missing, warn but continue. Read the closest existing spec to match tone and avoid duplicating its scope.
3. **Draft.** Write `specs/<spec-id>.md` with the guidelines' headings verbatim and in order; fill every section. Be specific and testable: layout at 360 / 768 / 1280, named tokens, interactive states, data file, components (server/client), acceptance criteria, risks. Use `TBD (owner input)` only for facts only the owner can supply (real content, links, dates, metrics), and repeat each under §12 Open Questions with impact and default. One feature per spec; if it would exceed ~250 lines, stop and propose a split.
4. **Verify.** Re-check the guidelines' quality rules against the draft: traceable IDs, no vague wording, token-only styling, no invented content, no new dependencies without justification, no git/GitHub steps. Fix the file before finishing.
5. **Record.** Add one row to the `## Specs` table in `STATUS.md` with status `Draft` and today's date (`YYYY-MM-DD`); update its `Last updated` line. For a revision, update the existing row instead. Change nothing else in `STATUS.md`.
6. **Report.** Reply with: the path `specs/<spec-id>.md`, a three-line summary (goal / scope / dependencies), open questions (or "none"), and the suggested next spec from the numbering map.
