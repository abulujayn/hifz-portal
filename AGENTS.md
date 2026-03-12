# AGENTS.md

This repository contains the `hifz-portal` project.

## How to use the repo docs

Read these files before making decisions:

1. `PLAN.md` — source of truth for product requirements, architecture direction, constraints, and domain rules
2. `TODO.md` — execution backlog and recommended implementation order

If `PLAN.md` and `TODO.md` conflict, follow `PLAN.md`.

Do not stop at analysis. Begin implementation.

## Working style

- Default to action.
- Make reasonable decisions autonomously unless a missing answer would cause major structural rework.
- Prefer a usable vertical slice over isolated scaffolding.
- Work in small, coherent steps.
- Keep the codebase clean, typed, and easy to extend.
- After each meaningful milestone, report:
  - what changed
  - files created or updated
  - commands run
  - assumptions made
  - next recommended step

## Core stack

Use the stack defined in `PLAN.md`:

- Next.js
- TypeScript
- React
- Chakra UI v3
- latest stable versions of core dependencies at implementation time

## Product and UI guardrails

- Build mobile-first.
- Keep the UI clean, modern, simple, and sleek.
- Use Chakra UI components, props, tokens, recipes, and layout primitives wherever possible.
- Do not introduce custom CSS unless it is genuinely necessary.
- In mixed English/Arabic inline UI, wrap Arabic text with `<bdi>`.
- Use shared components and patterns rather than one-off UI implementations.

## Domain guardrails

Honor these core rules:

- One parent/guardian can have many students.
- One student belongs to one parent/guardian.
- Students and teachers are many-to-many.
- Memorisation and revision are separate tracked domains.
- Class performance must support attendance, expected reading, actual reading, rating, and teacher comments.
- Qur'an locations and ranges must be validated consistently across the app.
- Notifications are not a standalone primary entity for MVP.
  - Treat them as delivery side-effects of messages and other domain events.
  - If tracking is needed, use a lightweight delivery log.

## Qur'an data rules

Use a shared, validated model for Qur'an points and ranges.

Minimum expectations:

- validate surah existence
- validate ayah does not exceed max ayah count for the surah
- validate end is not before start
- use a local structured metadata dataset as the source of truth
- auto-populate page and juz' from metadata
- only support manual override if the product rules explicitly require it

Do not duplicate this logic across unrelated components.

## Architecture and implementation expectations

- Keep business rules in shared validation and domain layers.
- Enforce permissions on the server side, not only in the UI.
- Prefer clear abstractions over premature complexity.
- Use sensible modern defaults when a concrete tool choice is still unspecified.
- If auth is unspecified, choose a good App Router-compatible solution and document the choice.
- If the database is unspecified, choose a sensible default and document the choice.
- If real persistence is not fully ready yet, structure the app cleanly and use seeded demo data where helpful.
- Seed realistic data early so dashboards and flows are testable.

## Initial implementation priorities

Unless the repository already has substantial progress, begin with:

1. app scaffolding and project conventions
2. Chakra UI setup and app shell
3. core domain types and validation
4. core schema and persistence setup
5. teacher dashboard MVP
6. parent dashboard MVP
7. messaging MVP
8. notification trigger handling for messages, absence, performance submissions, and homework postings

## Validation before handing off work

Before considering a step complete, run relevant checks where available, such as:

- install
- lint
- typecheck
- tests
- build

Fix obvious errors instead of leaving avoidable breakage behind.

## What not to do

- Do not ignore `PLAN.md`.
- Do not invent product behavior that contradicts the documented plan.
- Do not add custom CSS for things Chakra UI can already handle.
- Do not model notifications as a full standalone inbox/domain entity unless the plan is explicitly changed.
- Do not scatter domain validation across random components.
- Do not rely on client-only permission checks for sensitive data.

## First response behavior

When starting work in this repo:

1. briefly summarize your understanding of the project
2. state the first-pass implementation plan
3. start making changes immediately
