# Hifz Portal

Hifz Portal is a mobile-first Next.js application for a hifz school. This first pass establishes the app foundation, shared Qur'an validation, demo-backed permissions, and a usable teacher and parent MVP slice.

## Stack

- Next.js App Router
- TypeScript with strict mode
- React
- Chakra UI v3
- Zod
- Prisma schema targeting PostgreSQL

## First-pass decisions

- Students do not have logins in MVP.
- Teachers can access non-assigned students in coverage mode for MVP.
- Message threads are student-linked in MVP.
- Homework status is deferred.
- Attendance uses `present | absent | late | excused`.
- Performance submissions create one record per category.
- Current progress snapshots follow the latest submitted performance actual range.
- Page and juz' are auto-populated from local metadata and are read-only in MVP.
- Admin UI is deferred; admin capability is represented in schema and demo data.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Add an environment file:

```bash
cp .env.example .env.local
```

3. Start the app:

```bash
npm run dev
```

4. Validate before handoff:

```bash
npm run lint
npm run typecheck
npm run build
```

## Database

The project is scaffolded for PostgreSQL with Prisma. The first pass uses seeded in-memory demo data for the vertical slice so the app stays runnable before a real database is connected.

- Prisma schema: `prisma/schema.prisma`
- Seed preview script: `npm run seed`

## Demo accounts

Use the login screen to enter the portal as seeded demo users:

- Teacher: `teacher-safiyyah`
- Teacher: `teacher-hamza`
- Parent: `parent-khadijah`
- Parent: `parent-yusuf`

## Repo docs

- `PLAN.md` is the source of truth.
- `TODO.md` is the implementation order/backlog.
- `AGENTS.md` describes repo-specific execution rules.
