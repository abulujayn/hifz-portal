# Hifz Portal — TODO

This checklist is intended to be used alongside `PLAN.md` as the implementation backlog for coding agents.

## Working Rules

- Build **mobile-first** and verify every screen at narrow widths first.
- Use **Next.js + TypeScript + React + Chakra UI v3**.
- Use the **latest stable versions** of core dependencies at implementation time.
- Prefer **Chakra UI components, recipes, props, tokens, and layout primitives**.
- Do **not** add custom CSS unless there is a clear, justified need.
- For mixed English/Arabic inline UI, wrap Arabic text in **`<bdi>`**.
- Keep business rules in shared validation/domain layers, not scattered across components.
- Enforce permissions on the **server side**, not just in the UI.

---

## 0. Project Setup

- [ ] Initialize project with latest stable **Next.js**, **TypeScript**, **React**, and **Chakra UI v3**
- [ ] Enable strict TypeScript settings
- [ ] Set up ESLint and Prettier
- [ ] Add environment variable validation
- [ ] Decide and install ORM (**Prisma** or **Drizzle**) and use it consistently
- [ ] Set up PostgreSQL connection
- [ ] Create base folder structure aligned with `PLAN.md`
- [ ] Add scripts for dev, build, lint, typecheck, test, seed
- [ ] Add shared utility modules for dates, enums, formatting, and constants
- [ ] Add a README with local setup instructions

### Definition of done
- App runs locally
- Lint/typecheck/build all pass
- Chakra is wired into the app shell correctly
- Database connection works locally

---

## 1. Core Product Decisions

- [ ] Confirm whether **students have logins in MVP** or remain non-authenticated domain records only
- [ ] Confirm whether **page/juz' manual override** is allowed in MVP or read-only after auto-population
- [ ] Confirm whether **teacher coverage access** is unrestricted for all teachers or limited by policy/admin toggle
- [ ] Confirm whether **message threads are always student-linked** or can also be general
- [ ] Confirm whether **homework status** is needed in MVP or deferred
- [ ] Confirm whether **attendance** supports only `present/absent` initially or full enum (`present/absent/late/excused`)
- [ ] Confirm whether **performance type** should be one record per category or support a combined submission workflow that writes two records
- [ ] Confirm whether **admin UI** is required in MVP or only enough admin capability to seed/manage data

### Definition of done
- All unresolved product decisions are written down in one place
- Defaults are chosen so coding agents do not stall on ambiguity

---

## 2. Database Schema and Migrations

- [ ] Create `users` table
- [ ] Create `parents` table
- [ ] Create `teachers` table
- [ ] Create `students` table
- [ ] Create `student_teacher_assignments` table
- [ ] Create `student_progress` table
- [ ] Create `homework` table
- [ ] Create `performance_entries` table
- [ ] Create `message_threads` table
- [ ] Create `messages` table
- [ ] Create `message_participants` table
- [ ] Create optional `notification_deliveries` table for delivery tracking only
- [ ] Add indexes for common queries
- [ ] Add foreign keys and cascade/restrict rules intentionally
- [ ] Add enums for role, attendance, performance type, rating, delivery channel, delivery status
- [ ] Generate and run migrations
- [ ] Add database seed scripts for demo/dev data

### Schema checks
- [ ] Parent → many students
- [ ] Student → one parent
- [ ] Student ↔ many teachers
- [ ] Teacher ↔ many students
- [ ] Homework stored separately for memorisation/revision
- [ ] Performance entries stored with expected and actual ranges
- [ ] Notifications are **not** modeled as a standalone inbox entity

### Definition of done
- Fresh database can be migrated from zero
- Seed data produces realistic teacher/parent/student relationships
- Common queries are performant enough for MVP use

---

## 3. Authentication and Authorization

- [ ] Install and configure auth solution compatible with App Router
- [ ] Implement login flow
- [ ] Add role support for `admin`, `teacher`, `parent`
- [ ] Create auth/session helpers
- [ ] Create server-side permission helpers
- [ ] Gate routes by role
- [ ] Add relationship checks for teacher/student and parent/student access
- [ ] Add protection for server actions and route handlers
- [ ] Add unauthorized and not-found handling paths

### Permission checks
- [ ] Parent can only access their own child/children
- [ ] Teacher can access assigned students
- [ ] Teacher can access non-assigned students only according to coverage policy
- [ ] Teacher can only message relevant parents/students according to rules
- [ ] Admin can manage all records

### Definition of done
- Users cannot access restricted data via URL guessing or direct server calls
- Permission logic is tested at the server layer

---

## 4. Qur'an Metadata and Range Modeling

- [ ] Add a local Qur'an metadata dataset
- [ ] Include surah number, Arabic name, Latin/transliterated name, total ayah count
- [ ] Include ayah → page mapping
- [ ] Include ayah → juz' mapping
- [ ] Define shared `QuranPoint` type
- [ ] Define shared `QuranRange` type
- [ ] Implement validation for valid surah
- [ ] Implement validation for max ayah in surah
- [ ] Implement validation for start/end ordering
- [ ] Implement auto-population for page number
- [ ] Implement auto-population for juz'
- [ ] Implement optional override logic only if MVP allows it
- [ ] Implement display formatting helpers for readable ranges

### Components
- [ ] Build `SurahSelect`
- [ ] Build `AyahInput`
- [ ] Build `QuranPointInput`
- [ ] Build `QuranRangeInput`
- [ ] Build `QuranRangeDisplay`
- [ ] Build `BdiText` helper/component

### Definition of done
- Every place in the app that accepts a Qur'an location uses the same validated shared model
- Invalid surah/ayah combinations are blocked consistently

---

## 5. Domain Validation Layer

- [ ] Add Zod schemas (or equivalent) for all major entities and mutations
- [ ] Centralize validation for:
  - [ ] parent/student relationship rules
  - [ ] teacher/student assignments
  - [ ] performance entry input
  - [ ] homework input
  - [ ] message input
  - [ ] Qur'an ranges
- [ ] Reuse schemas between forms and server actions where practical
- [ ] Add friendly validation messages for UI use

### Definition of done
- The same business rules are enforced in UI and server flows
- No critical domain rule exists only in a client component

---

## 6. Shared App Shell and UI Foundations

- [ ] Build responsive app shell
- [ ] Build header/navigation patterns for teacher, parent, and admin areas
- [ ] Add mobile-friendly navigation behavior
- [ ] Add empty states, loading states, and error states
- [ ] Add shared badge/status components
- [ ] Add shared list/card layout primitives
- [ ] Add shared form field wrappers for consistent spacing and labeling
- [ ] Add searchable list pattern for student lists and thread lists

### Design checks
- [ ] Clean
- [ ] Modern
- [ ] Simple
- [ ] Sleek
- [ ] Responsive
- [ ] Mobile-first
- [ ] No unnecessary custom CSS

### Definition of done
- Core layout is reusable across all major role dashboards
- Screens look coherent without one-off styling hacks

---

## 7. Student, Parent, and Teacher Domain Features

### Student records
- [ ] Create student profile model and UI
- [ ] Show full name, preferred name, active status, parent, assigned teachers, notes
- [ ] Show current memorisation place
- [ ] Show current revision place
- [ ] Show recent homework
- [ ] Show recent performance history

### Parent records
- [ ] Create parent profile linkage to `users`
- [ ] Link one parent to multiple students

### Teacher records
- [ ] Create teacher profile linkage to `users`
- [ ] Support one teacher assigned to many students
- [ ] Support multiple teachers per student

### Assignment management
- [ ] Build create/remove teacher-student assignment flows
- [ ] Add optional `isPrimary` handling if used
- [ ] Show assignment state clearly in UI

### Definition of done
- A seeded teacher and parent can each see the correct student relationships reflected in the UI

---

## 8. Progress Tracking

- [ ] Implement `student_progress` writes for memorisation
- [ ] Implement `student_progress` writes for revision
- [ ] Show current memorisation place on student profile
- [ ] Show current revision place on student profile
- [ ] Update progress when performance/homework workflows require it
- [ ] Decide and implement the source-of-truth update rule for current place

### Important decision to implement explicitly
- [ ] Decide whether current place updates from:
  - [ ] latest submitted performance actual range
  - [ ] latest assigned homework
  - [ ] explicit progress update action only

### Definition of done
- The app has one clear, predictable rule for “current place” and applies it consistently

---

## 9. Homework Features

- [ ] Build create homework flow for teachers
- [ ] Support homework type: `memorisation` or `revision`
- [ ] Capture assigned range
- [ ] Capture notes/instructions
- [ ] Capture assigned date
- [ ] Capture optional due date
- [ ] Show current homework on student profile
- [ ] Show homework on parent dashboard
- [ ] Show homework history if included in MVP
- [ ] Trigger parent notification delivery when homework is posted

### UX tasks
- [ ] Allow fast assignment from student profile
- [ ] Prefill likely ranges where practical
- [ ] Make memorisation vs revision clearly visible

### Definition of done
- Teacher can assign homework in a few taps
- Parent can clearly see current homework for each child

---

## 10. Performance Entry Features

- [ ] Build performance entry form
- [ ] Capture attendance status
- [ ] Capture expected reading range
- [ ] Capture actual reading range
- [ ] Capture rating
- [ ] Capture teacher comments
- [ ] Capture session date
- [ ] Capture type (`memorisation` / `revision`)
- [ ] Support easy entry from student profile
- [ ] Show performance timeline/history on student profile
- [ ] Show recent performance on parent dashboard
- [ ] Trigger parent notification delivery when performance is submitted
- [ ] Trigger absence delivery when attendance is marked absent

### Workflow checks
- [ ] Handle absent case gracefully without forcing full reading data when not relevant
- [ ] Decide whether rating/comments are required when absent
- [ ] Decide whether one UI submission can produce separate memorisation and revision records

### Definition of done
- Teacher can record a lesson outcome quickly and reliably from mobile
- Parents can see recent performance clearly

---

## 11. Messaging Features

- [ ] Build message thread model usage in UI
- [ ] Build thread list UI
- [ ] Build conversation view UI
- [ ] Build compose message flow
- [ ] Support teacher ↔ parent messaging
- [ ] Support student-linked threads
- [ ] Support unread tracking via `message_participants`
- [ ] Allow teacher to start conversation from student profile
- [ ] Allow teacher to message all their students’ parents
- [ ] Allow teacher to optionally include students not assigned to them where policy allows
- [ ] Trigger delivery when a new message is received

### Important modeling rules
- [ ] Do **not** introduce a standalone `notifications` domain model
- [ ] Treat message notifications as outbound delivery triggered by new messages
- [ ] Keep message domain cleanly separated from delivery-provider plumbing

### Definition of done
- Teacher and parent can have working threaded conversations
- Read/unread state updates correctly
- New messages can trigger outbound delivery

---

## 12. Delivery / Notification Wiring

- [ ] Create `NotificationService` or equivalent delivery abstraction
- [ ] Create email delivery provider implementation
- [ ] Add stub/pluggable messaging provider interface for WhatsApp/SMS/other
- [ ] Wire message-received event to outbound delivery
- [ ] Wire absent event to outbound delivery
- [ ] Wire performance-submitted event to outbound delivery
- [ ] Wire homework-posted event to outbound delivery
- [ ] Add optional `notification_deliveries` logging for observability
- [ ] Store status, channel, source type, source id, timestamps, and failure reason where applicable
- [ ] Make delivery non-blocking or resilient enough for MVP where practical

### MVP target
- [ ] Email delivery works end-to-end
- [ ] External messaging provider can be added later without redesigning the domain layer

### Definition of done
- Required events trigger outbound delivery
- Failures are visible in logs if delivery tracking is enabled

---

## 13. Teacher Dashboard

- [ ] Build teacher dashboard landing page
- [ ] Add “My Students” list
- [ ] Add quick search/filter for students
- [ ] Add quick links to student profile, homework, performance, messages
- [ ] Add “Recent submissions” section
- [ ] Add “Unread messages” section
- [ ] Add coverage/all students view
- [ ] Clearly indicate assigned vs non-assigned students
- [ ] Add quick actions for performance and homework submission

### Definition of done
- A teacher can complete the common daily workflow without hunting through the UI

---

## 14. Parent Dashboard

- [ ] Build parent dashboard landing page
- [ ] Add child selector for parents with multiple students
- [ ] Show recent performance summary
- [ ] Show attendance summary/state
- [ ] Show current memorisation homework
- [ ] Show current revision homework
- [ ] Show unread messages summary
- [ ] Build child detail page
- [ ] Build performance history view
- [ ] Build homework view
- [ ] Build messages view

### Definition of done
- A parent can open the portal and quickly understand recent performance, homework, and teacher communication

---

## 15. Admin Features

- [ ] Decide exact MVP admin scope
- [ ] Build minimum admin tools needed to create/manage:
  - [ ] parents
  - [ ] teachers
  - [ ] students
  - [ ] assignments
- [ ] Add ability to activate/deactivate teachers/students
- [ ] Add ability to reassign students to another teacher
- [ ] Add ability to correct parent-child links

### Definition of done
- Staff can manage the core school relationships without manual database edits

---

## 16. Routes and Navigation

- [ ] Implement `/login`
- [ ] Implement teacher routes
  - [ ] `/teacher`
  - [ ] `/teacher/students`
  - [ ] `/teacher/students/[studentId]`
  - [ ] `/teacher/messages`
  - [ ] `/teacher/students/[studentId]/performance/new`
  - [ ] `/teacher/students/[studentId]/homework/new`
- [ ] Implement parent routes
  - [ ] `/parent`
  - [ ] `/parent/children/[studentId]`
  - [ ] `/parent/messages`
- [ ] Implement admin routes
  - [ ] `/admin`
  - [ ] `/admin/students`
  - [ ] `/admin/students/[studentId]`
  - [ ] `/admin/teachers`
  - [ ] `/admin/parents`
  - [ ] `/admin/assignments`
- [ ] Add route protection and role-aware redirects

### Definition of done
- Role-appropriate users land in the correct area and cannot access others improperly

---

## 17. Testing

- [ ] Set up unit/integration tests with Vitest
- [ ] Set up end-to-end tests with Playwright
- [ ] Add test coverage for:
  - [ ] auth guards
  - [ ] permission checks
  - [ ] parent/student relationship rules
  - [ ] teacher/student assignment rules
  - [ ] Qur'an range validation
  - [ ] performance submission
  - [ ] homework submission
  - [ ] messaging flow
  - [ ] notification delivery triggers
- [ ] Add smoke tests for role dashboards
- [ ] Add mobile viewport coverage for primary flows

### Definition of done
- Critical domain and auth logic has automated coverage
- Core teacher and parent flows pass end-to-end

---

## 18. Seed Data and Demo Scenarios

- [ ] Seed at least:
  - [ ] 1 admin
  - [ ] 2 teachers
  - [ ] 2 parents
  - [ ] 4+ students
  - [ ] overlapping teacher/student assignments
  - [ ] one parent with multiple children
  - [ ] sample memorisation and revision progress
  - [ ] sample homework
  - [ ] sample performance history
  - [ ] sample message threads
- [ ] Seed realistic Qur'an ranges for examples
- [ ] Seed both assigned and coverage-access scenarios

### Definition of done
- The app can be demoed meaningfully immediately after seeding

---

## 19. Performance and UX Polish

- [ ] Optimize common teacher flows for minimal taps
- [ ] Add sensible defaults/prefills in forms
- [ ] Add loading feedback for server actions
- [ ] Add optimistic or near-instant feedback where safe
- [ ] Ensure list views stay usable with larger data sets
- [ ] Verify typography/layout with Arabic + English mixed content
- [ ] Verify narrow mobile screens thoroughly
- [ ] Check touch target sizes
- [ ] Check form usability on mobile keyboards

### Definition of done
- Teacher mobile workflow feels fast
- Parent dashboard feels simple and readable

---

## 20. Security and Hardening

- [ ] Validate all server inputs
- [ ] Sanitize/render message content safely
- [ ] Protect against IDOR-style access issues
- [ ] Audit all mutations for permission checks
- [ ] Add rate limiting where appropriate for messaging/auth endpoints
- [ ] Add secure logging/error handling strategy
- [ ] Review secrets/environment handling
- [ ] Review email/provider credentials handling

### Definition of done
- Common authorization and input-safety mistakes have been explicitly checked

---

## 21. MVP Release Checklist

- [ ] Teacher can log in
- [ ] Parent can log in
- [ ] Teacher can view assigned students
- [ ] Teacher can open student profile
- [ ] Teacher can submit memorisation performance
- [ ] Teacher can submit revision performance
- [ ] Teacher can assign memorisation homework
- [ ] Teacher can assign revision homework
- [ ] Parent can view recent performance
- [ ] Parent can view current homework
- [ ] Teacher and parent can message each other
- [ ] Email delivery triggers for required events work
- [ ] Qur'an range validation works consistently
- [ ] Mobile usability is acceptable on core flows
- [ ] No critical permission holes remain
- [ ] Build, lint, typecheck, and tests pass

---

## 22. Nice-to-Haves After MVP

- [ ] Student login accounts
- [ ] Bulk performance entry workflow
- [ ] Weekly summary emails/messages
- [ ] Teacher timetable/calendar
- [ ] Parent acknowledgements/read receipts
- [ ] Tajwīd-specific scoring rubric
- [ ] Media attachments / voice notes
- [ ] Analytics and reporting
- [ ] Arabic-first UI mode
- [ ] Multi-school / multi-campus support

---

## 23. Suggested Build Order for Coding Agents

### Agent Sprint 1 — Foundations
- [ ] Project setup
- [ ] Tooling
- [ ] Database setup
- [ ] Auth scaffolding
- [ ] Basic app shell
- [ ] Qur'an metadata seed

### Agent Sprint 2 — Core Models
- [ ] Users / parents / teachers / students
- [ ] Assignments
- [ ] Progress
- [ ] Homework
- [ ] Performance entries

### Agent Sprint 3 — Teacher Experience
- [ ] Teacher dashboard
- [ ] Student list
- [ ] Student profile
- [ ] Performance submission
- [ ] Homework submission

### Agent Sprint 4 — Parent Experience
- [ ] Parent dashboard
- [ ] Child detail views
- [ ] Homework + performance display

### Agent Sprint 5 — Messaging + Delivery
- [ ] Threads/messages UI
- [ ] Delivery service abstraction
- [ ] Email wiring
- [ ] Event-triggered delivery

### Agent Sprint 6 — Hardening
- [ ] Permissions audit
- [ ] Testing
- [ ] Mobile polish
- [ ] Release prep

---

## 24. Non-Negotiables

- [ ] No standalone notifications inbox/domain model for MVP
- [ ] Notifications are delivery side-effects of messages and domain events
- [ ] Shared validated Qur'an range model everywhere
- [ ] Server-side authorization on every protected query/mutation
- [ ] Chakra UI-first implementation
- [ ] Mobile-first implementation
- [ ] Arabic text wrapped with `<bdi>` where inline direction isolation is needed
