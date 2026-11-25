---
description: Create a feature spec file in specs/ (usage: /spec 01-design-system)
argument-hint: <NN-feature-name>  e.g. 01-design-system
allowed-tools: Read, Write, Edit, Glob, Grep
---

Create a feature specification file for this portfolio project.

## Argument

`$ARGUMENTS` — the first token must match `NN-kebab-case-name` (two-digit number, hyphen, lowercase kebab name), e.g. `01-design-system`, `09-contact-form`. Any text after the first token is owner hints; reflect them in the spec or flag conflicts with `plan.md` under Open Questions.

Below, `<spec-id>` means that first token.

If the argument is missing or the first token doesn't match that format, stop and tell the user the expected format. Do not guess.

## Steps

1. Read `.claude/spec-guidelines.md` fully — it defines the spec template, quality rules, and the numbering map. Follow it exactly.
2. Read `requirements.md`, `plan.md`, `tasks.md`, `STATUS.md` at the project root. Specs must trace to requirement IDs (FR-_/NFR-_) and task IDs (T*.*).
3. Glob `specs/*.md` to stay consistent and avoid overlap. If `specs/<spec-id>.md` already exists, do **not** overwrite; ask the user whether to revise it.
4. If the number is above 00 and the previous number's spec is missing, warn the user but continue.
5. Write `specs/<spec-id>.md` using the template from the guidelines.
6. Fill every section with concrete, testable content. Use `TBD (owner input)` only for facts that must come from the owner (real content, links, dates) and list them under "Open Questions".
7. Do **not** implement code. Spec only.
8. Update `STATUS.md`: add the spec under a "Specs" list with status `Draft` and today's date.
9. Reply with: file path, a 3-line summary, open questions, and the suggested next spec.
