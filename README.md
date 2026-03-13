# Hifz Portal

Hifz Portal is a school portal for hifz programs that helps teachers record daily lesson outcomes and helps parents stay informed about each child's progress, homework, attendance, and communication from the school.

It is designed for schools that want a simple, mobile-friendly way to keep memorisation and revision organised without relying on scattered notes and chat messages.

## Who it is for

- Hifz schools and Qur'an programs
- Teachers who need to record class outcomes quickly
- Parents and guardians who want a clear view of their child's learning
- School staff who need one place for student progress, homework, and communication

## What the portal helps with

- Track memorisation and revision separately
- Record daily class performance, attendance, and teacher comments
- Assign homework clearly for each student
- Let parents see recent progress and current homework
- Support direct teacher-parent messaging
- Keep Qur'an reading ranges accurate and consistent across the app

## Why this matters

Many schools manage hifz progress across notebooks, spreadsheets, and messaging apps. That makes it harder for teachers to work quickly and harder for parents to know exactly how their child is doing.

Hifz Portal brings that into one system built around the day-to-day reality of a hifz school:

- fast teacher workflows
- clear parent visibility
- mobile-first access
- structured progress records instead of informal updates

## Current product scope

The current MVP direction focuses on:

- teacher dashboards for student lookup, homework, performance, and messaging
- parent dashboards for recent performance, homework, and messages
- validated Qur'an range handling
- message and event-triggered delivery notifications

## Demo access

This repository currently includes demo sign-in identities for local preview:

- `teacher-safiyyah`
- `teacher-hamza`
- `parent-khadijah`
- `parent-yusuf`

## Technical details

This section is for developers working on the project.

### Stack

- Next.js App Router
- TypeScript
- React
- Chakra UI v3
- Zod
- Prisma targeting PostgreSQL

### Current implementation decisions

- Students do not have logins in MVP.
- Teachers can access non-assigned students in coverage mode for MVP.
- Message threads are student-linked in MVP.
- Homework status is deferred.
- Attendance uses `present | absent | late | excused`.
- Performance submissions create one record per category.
- Current progress snapshots follow the latest submitted performance actual range.
- Page and juz' are auto-populated from local metadata and are read-only in MVP.
- Admin UI is deferred; admin capability exists in schema and demo data.

### Local development

1. Install dependencies:

```bash
npm install
```

2. Create the local environment file:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Run validation checks:

```bash
npm run lint
npm run typecheck
npm run build
```

### Data and persistence

- Prisma schema: `prisma/schema.prisma`
- Seed preview command: `npm run seed`
- The current vertical slice uses seeded demo data so the app remains usable before full database wiring is complete.

### Repository documents

- `PLAN.md` is the product and architecture source of truth.
- `TODO.md` is the execution backlog and recommended build order.
- `AGENTS.md` contains repository-specific working instructions.
