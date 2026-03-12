# Hifz Portal — Implementation Plan

## 1. Project Overview

Build a clean, modern, mobile-first web portal for a ḥifẓ school that supports three primary user roles:

- **Students**
- **Parents/Guardians**
- **Teachers**

The portal should help teachers record daily class outcomes, help parents stay informed about their child’s progress and homework, and provide a reliable structure for tracking both **memorisation** and **revision**.

This project should be implemented with:

- **Next.js**
- **TypeScript**
- **React**
- **Chakra UI v3**
- **Latest stable versions of all core dependencies at implementation time**

Design goals:

- Clean
- Modern
- Simple
- Sleek
- Responsive
- Mobile-first
- No custom CSS unless absolutely necessary
- Prefer Chakra UI components, tokens, props, and layout primitives over handcrafted styling

> Note: for mixed English/Arabic text flow, use the HTML `<bdi>` element wherever Arabic text may appear inline inside predominantly LTR UI.

---

## 2. Core Objectives

The portal must enable the school to:

1. Manage relationships between students, parents/guardians, and teachers.
2. Track **memorisation** and **revision** separately.
3. Record daily class performance with clear, structured data.
4. Assign and display homework for memorisation and revision.
5. Let teachers quickly access student records and submit updates.
6. Let parents view recent performance, homework, and messages.
7. Support teacher-parent communication with message and event-triggered delivery notifications.
8. Maintain accurate Qur'an location/range validation for all reading-related entries.

---

## 3. User Roles and Relationships

### 3.1 Roles

#### Student
- Has one parent/guardian account assigned.
- Can have multiple teachers.
- Has memorisation and revision progress records.
- Has performance history.
- Has homework records.

#### Parent/Guardian
- Has one account.
- Can be linked to multiple students (their children).
- Can view child progress, homework, and messages.
- Can send messages to teachers.

#### Teacher
- Has one account.
- Usually manages many students.
- Can be assigned to many students.
- Can enter class performance records.
- Can post homework.
- Can message parents.
- Can access non-assigned students when covering other teachers.

### 3.2 Relationship Rules

- One **parent/guardian** → many **students**
- One **student** → one **parent/guardian**
- One **student** ↔ many **teachers**
- One **teacher** ↔ many **students**

Implementation recommendation:

- Parent/student = **one-to-many**
- Teacher/student = **many-to-many**

---

## 4. Functional Scope

### 4.1 Student Management
The system should allow admins or authorized staff to:

- Create student profiles
- Assign a parent/guardian to a student
- Assign one or more teachers to a student
- View student profile details
- View current memorisation and revision status
- View performance history
- View homework history

### 4.2 Memorisation Tracking
For memorisation, support:

- **Current place**
- **Homework**
- **Class performance**

### 4.3 Revision Tracking
For revision, support:

- **Current place**
- **Homework**
- **Class performance**

### 4.4 Class Performance Tracking
Each class performance entry should capture:

- Whether the student was in attendance
- What the student was supposed to read
- How much the student actually read
- Reading rating
- Teacher comments
- Whether the entry is for memorisation, revision, or both
- Teacher who submitted it
- Date/time submitted

### 4.5 Messaging and Delivery Notifications
Support communication between teachers and parents, including:

- Direct messages
- Delivery notifications for new messages
- Delivery notifications when student is absent
- Delivery notifications when performance is submitted
- Delivery notifications when homework is posted

Delivery channels planned:

- Email
- Messaging platform integration (WhatsApp, SMS, or equivalent)

Important modeling note:

- Do **not** treat notifications as a standalone user-facing domain entity for MVP
- Treat them as delivery actions triggered by messages and other domain records (attendance/performance/homework)
- If delivery tracking is needed, use a lightweight delivery log rather than a full notifications inbox model

Because third-party messaging providers vary, this should be designed with a provider abstraction so implementations can be swapped later.

---

## 5. Qur'an Range / Location Model

The portal needs a reusable structure for describing a reading location or range for memorisation, revision, homework, and performance entries.

### 5.1 Required Location Fields
Each location/range should support:

- **Start point**
- **End point**
- **Surah name in Arabic**
- **Surah name transliterated / Latin script**
- **Surah number**
- **Ayah number**
- **Page number**
- **Juz'**

### 5.2 Validation Requirements
- Validate that the surah exists.
- Validate that the ayah number does not exceed the maximum ayāt for that surah.
- Validate that the end point is not before the start point.
- Auto-populate page number and juz' based on canonical Qur'an metadata.
- Allow manual override of page/juz' only if the product owner explicitly wants that flexibility preserved.
- Keep source-of-truth Qur'an metadata in a local structured dataset.

### 5.3 Suggested Internal Structure
Use a shared `QuranRange` model:

```ts
QuranPoint = {
  surahNumber: number
  surahNameArabic: string
  surahNameLatin: string
  ayahNumber: number
  pageNumber?: number
  juz?: number
}

QuranRange = {
  start: QuranPoint
  end: QuranPoint
}
```

### 5.4 Data Source Recommendation
Maintain a local Qur'an metadata file that includes at minimum:

- Surah number
- Arabic name
- Latin/transliterated name
- Total ayah count
- Ayah-to-page mapping
- Ayah-to-juz' mapping

This should be used for:

- Form validation
- Auto-complete
- Auto-population
- Display formatting

---

## 6. Core Data Domains

### 6.1 Users
All authenticated people should exist in a core `User` model with role-based access.

Suggested roles:

- `admin`
- `teacher`
- `parent`

Students can either:

- exist as their own domain entity without login in MVP, or
- later gain optional user accounts if student login is introduced

### 6.2 Student Profile
Suggested fields:

- Full name
- Preferred/display name
- Parent/guardian ID
- Active/inactive status
- Assigned teachers
- Current memorisation range
- Current revision range
- Notes

### 6.3 Homework
Homework should be trackable separately for memorisation and revision.

Suggested fields:

- Student ID
- Type: `memorisation` or `revision`
- Assigned range
- Date assigned
- Due date (optional)
- Assigned by teacher
- Notes/instructions
- Status (optional in MVP, useful later)

### 6.4 Performance Entry
Suggested fields:

- Student ID
- Teacher ID
- Session date
- Attendance status
- Category: `memorisation`, `revision`, or both represented as separate records
- Expected reading range
- Actual reading range
- Rating
- Teacher comments
- Homework assigned after lesson (optional linked record)

### 6.5 Message Thread / Message
Suggested fields:

- Thread participants
- Message sender
- Message recipient(s)
- Message body
- Timestamp
- Read/unread status
- Related student (optional, but highly useful)

### 6.6 Delivery Tracking (Optional)
Avoid a standalone `notifications` domain model in MVP.

If the team wants delivery observability, store a lightweight outbound delivery log for message/event-triggered notifications. Suggested fields:

- Recipient user
- Source type (`message`, `performance_entry`, `homework`, `attendance`)
- Source record id
- Channel
- Delivery status
- Provider message id (optional)
- Error reason (optional)
- Created timestamp
- Sent timestamp

This should exist only for operational tracking, not as a user-facing inbox unless that becomes a future requirement.

---

## 7. Recommended Database Schema

Use a relational database design. Suggested entities:

- `users`
- `parents`
- `teachers`
- `students`
- `student_teacher_assignments`
- `student_progress`
- `homework`
- `performance_entries`
- `message_threads`
- `messages`
- `notification_deliveries` (optional; only if delivery tracking is needed in MVP)
- `quran_metadata` (seeded/static or referenced locally)

### 7.1 Table/Entity Outline

#### users
- id
- name
- email
- role
- phone (optional)
- auth provider fields
- createdAt
- updatedAt

#### parents
- id
- userId
- createdAt
- updatedAt

#### teachers
- id
- userId
- active
- createdAt
- updatedAt

#### students
- id
- fullName
- preferredName
- parentId
- active
- notes
- createdAt
- updatedAt

#### student_teacher_assignments
- id
- studentId
- teacherId
- isPrimary (optional)
- createdAt

#### student_progress
Tracks current place snapshots.
- id
- studentId
- type (`memorisation` | `revision`)
- currentRangeStart
- currentRangeEnd
- updatedByTeacherId
- updatedAt

#### homework
- id
- studentId
- teacherId
- type (`memorisation` | `revision`)
- assignedRangeStart
- assignedRangeEnd
- assignedAt
- dueAt (optional)
- notes

#### performance_entries
- id
- studentId
- teacherId
- date
- attendanceStatus
- type (`memorisation` | `revision`)
- expectedRangeStart
- expectedRangeEnd
- actualRangeStart
- actualRangeEnd
- rating
- comments
- createdAt

#### message_threads
- id
- subject (optional)
- relatedStudentId (optional)
- createdAt
- updatedAt

#### messages
- id
- threadId
- senderUserId
- body
- sentAt

#### message_participants
- id
- threadId
- userId
- lastReadAt

#### notification_deliveries (optional)
- id
- recipientUserId
- sourceType
- sourceId
- channel
- status
- providerMessageId (optional)
- errorReason (optional)
- createdAt
- sentAt

---

## 8. Ratings and Attendance

### 8.1 Attendance
Use a clear enum, not a boolean.

Suggested values:

- `present`
- `absent`
- `late`
- `excused`

### 8.2 Reading Rating
Avoid freeform-only ratings. Use a structured rating system plus optional comments.

Suggested MVP rating options:

- `excellent`
- `good`
- `average`
- `weak`
- `poor`

Alternative later enhancement:
- numeric score
- tajwīd-specific sub-ratings
- fluency/confidence/mistake-count dimensions

For MVP, keep it simple with one rating enum and comments.

---

## 9. Teacher Dashboard Requirements

The teacher dashboard should prioritize speed and daily usability.

### 9.1 Main Capabilities
Teachers should be able to:

- View their assigned students quickly
- Open a student profile
- Submit class performance
- View past performance entries
- View and assign homework
- Send message to parent
- Access students assigned to other teachers when covering
- Message all their students' parents, with optional inclusion of other students not assigned to them

### 9.2 Recommended Teacher Dashboard Sections

#### Home / Overview
- Today's students
- Quick actions
- Recent submissions
- Unread messages

#### My Students
- Searchable list
- Compact cards/table rows
- Quick links to profile, homework, performance, messaging

#### Student Profile View
- Student summary
- Assigned teachers
- Parent info
- Current memorisation place
- Current revision place
- Latest homework
- Recent performance timeline
- Quick submit performance action

#### Coverage / All Students
- Searchable access to all students
- Clear indicator of whether student is assigned to current teacher
- Permissions should allow viewing and temporary action where appropriate

#### Messaging
- Inbox/thread list
- Compose message
- Broadcast/send-to-multiple flow

### 9.3 Speed UX Requirements
Teacher workflows should be optimized for minimal taps/clicks on mobile:

- Quick-submit forms
- Sensible defaults
- Reusable range input component
- Prefill current student data where appropriate
- Easy switching between memorisation and revision entries

---

## 10. Parent Dashboard Requirements

The parent dashboard should be simple and highly readable.

### 10.1 Main Capabilities
Parents should be able to:

- View their child/children
- See recent performance entries
- See current memorisation homework
- See current revision homework
- Read and send messages to teachers

### 10.2 Recommended Parent Dashboard Sections

#### Overview
- Child selector if multiple children
- Most recent performance summary
- Attendance status
- Current homework summary
- Unread messages

#### Performance History
- Timeline/list of recent class performance entries
- Filters by memorisation/revision

#### Homework
- Current memorisation homework
- Current revision homework
- Optional past homework list

#### Messages
- Conversation view with teacher(s)
- New message composer

### 10.3 Parent UX Priorities
- Extremely clear layout
- Large touch-friendly controls
- Minimal clutter
- Important alerts visible immediately
- Arabic ranges displayed clearly without breaking English UI flow

---

## 11. Messaging and Delivery Notification System

### 11.1 Messaging Scope
MVP messaging should support:

- Teacher ↔ Parent conversations
- Contextual thread per student where useful
- One-to-one and one-to-many sending capability for teachers

### 11.2 Notification Triggers
Notify parent when:

- A new teacher message is received
- The student is marked absent
- A performance entry is submitted
- Homework is posted

Notify teacher when:

- A new parent message is received

### 11.3 Notification Channels
Support provider abstraction from day one.

Suggested architecture:

- `NotificationService` interface
- `EmailNotificationProvider`
- `MessagingNotificationProvider` (SMS/WhatsApp/etc.)

### 11.4 Delivery Strategy
For MVP:

- Trigger delivery directly from application services when a message is received or a qualifying domain event occurs
- Implement email delivery first
- Keep external messaging provider pluggable for later rollout
- Do **not** build a standalone notifications inbox/table unless a concrete product need appears
- Add a lightweight `notification_deliveries` log only if delivery observability is needed

This reduces early complexity while preserving the future architecture.

---

## 12. Permissions and Access Control

Use role-based access control plus relationship checks.

### 12.1 Teachers
Teachers can:
- View assigned students
- Submit performance for assigned students
- View homework and history for assigned students
- Message parents of assigned students
- Access other students when covering, subject to policy

### 12.2 Parents
Parents can:
- View only their own children
- View related homework, performance, and messages
- Message relevant teachers

### 12.3 Admins
Admins can:
- Manage all users
- Manage assignments
- View all students and records
- Override teacher/student assignments
- Configure school-wide settings

### 12.4 Important Rule
Every query and server action must enforce authorization on the server side, not just in the UI.

---

## 13. Recommended App Architecture

### 13.1 Frontend
Use Next.js App Router with server-first patterns where appropriate.

Suggested frontend patterns:

- Route groups by role
- Shared layout and navigation primitives
- Chakra UI component-driven UI
- Reusable forms and domain components
- Strong TypeScript typing throughout

### 13.2 Backend
Use Next.js server actions and/or route handlers for secure mutations and API endpoints.

Suggested backend layers:

- Authentication layer
- Authorization layer
- Domain services
- Data access layer / ORM
- Delivery dispatch layer

### 13.3 Recommended Project Structure

```txt
src/
  app/
    (public)/
    (auth)/
    teacher/
    parent/
    admin/
  components/
    ui/
    layout/
    forms/
    quran/
    students/
    performance/
    homework/
    messaging/
  features/
    auth/
    students/
    teachers/
    parents/
    performance/
    homework/
    messaging/
    delivery/
    quran/
  lib/
    auth/
    db/
    validation/
    permissions/
    utils/
  data/
    quran/
  types/
```

---


## 13.5 Suggested Default Tooling

Unless there is an existing team standard, use the following sensible defaults:

- **Database:** PostgreSQL
- **ORM:** Prisma or Drizzle (pick one and stay consistent)
- **Auth:** a modern auth solution compatible with Next.js App Router and role-based access
- **Validation:** Zod
- **Forms:** React Hook Form
- **Email:** Resend, Postmark, or equivalent transactional email provider
- **Testing:** Vitest for unit/integration and Playwright for end-to-end
- **Tables/Searchable Lists:** Chakra-first composition, avoiding heavy table libraries unless clearly needed

Keep the stack as lean as possible for the MVP.

---

## 14. Recommended Components

### 14.1 Shared Components
- App shell
- Responsive sidebar/nav
- Mobile bottom or drawer navigation if needed
- Empty states
- Status badges
- Timeline/list cards
- Search input
- Confirm dialog

### 14.2 Domain Components
- Student card/list item
- Student profile header
- Teacher assignment list
- Parent child selector
- Homework card
- Performance card
- Message thread view
- Compose message form
- Message unread indicator

### 14.3 Qur'an Components
- Surah selector
- Ayah selector/input with validation
- Quran point input
- Quran range input
- Read-only range display component
- `BdiText` helper component wrapping Arabic display safely in `<bdi>`

---

## 15. Forms and Validation

Use a shared schema validation library and keep validation logic close to domain rules.

### 15.1 Required Validation Areas
- User role constraints
- Parent/student relationship rules
- Teacher/student assignment rules
- Surah existence
- Ayah max-per-surah validation
- Start/end range ordering
- Required comments or rating fields where applicable
- Message body requirements

### 15.2 Recommendation
Centralize domain validation so the same rules power:

- Form validation
- Server actions
- Database-safe input checking

---

## 16. Suggested Routes / Screens

### Public/Auth
- `/login`
- `/forgot-password` (optional)

### Teacher
- `/teacher`
- `/teacher/students`
- `/teacher/students/[studentId]`
- `/teacher/messages`
- `/teacher/students/[studentId]/performance/new`
- `/teacher/students/[studentId]/homework/new`

### Parent
- `/parent`
- `/parent/children/[studentId]`
- `/parent/messages`

### Admin
- `/admin`
- `/admin/students`
- `/admin/students/[studentId]`
- `/admin/teachers`
- `/admin/parents`
- `/admin/assignments`

---

## 17. MVP Definition

Focus the first deliverable on the smallest useful version that works well for real daily school usage.

### 17.1 MVP Must Include
- Authentication
- Teacher and parent roles
- Student records
- Parent-child linking
- Teacher-student assignments
- Current memorisation place
- Current revision place
- Homework for memorisation and revision
- Performance entry submission
- Teacher dashboard
- Parent dashboard
- Teacher-parent messaging
- Email delivery notifications
- Qur'an range validation

### 17.2 MVP Can Exclude Initially
- Student logins
- Advanced analytics
- Rich admin reporting
- WhatsApp/SMS live integration if email-first is faster
- Multi-school tenancy
- Complex attendance reports
- File attachments in messages
- Deep settings/customization

---

## 18. Post-MVP Enhancements

Possible next phases:

- Student login accounts
- Weekly progress summaries
- Teacher timetable/calendar
- Bulk performance entry workflow
- Advanced performance analytics
- Tajwīd-specific rubrics
- Voice notes or media attachments
- Parent acknowledgements/read receipts
- Automated reminder campaigns
- Multi-campus or multi-school support
- Arabic-first UI mode

---

## 19. Recommended Development Phases

### Phase 1 — Foundations
- Initialize Next.js project with TypeScript and Chakra UI v3
- Set up linting, formatting, strict TypeScript, environment validation
- Set up auth and base role model
- Create seed Qur'an metadata
- Establish database schema and migrations

### Phase 2 — Core Domain Models
- Users, parents, teachers, students
- Assignments
- Progress snapshots
- Homework
- Performance entries

### Phase 3 — Teacher Workflow
- Teacher dashboard
- Student list
- Student profile
- Submit performance
- Assign homework
- Send messages

### Phase 4 — Parent Workflow
- Parent dashboard
- Child switcher
- View recent performance
- View homework
- Messaging

### Phase 5 — Delivery Notifications
- Message/event-triggered delivery wiring
- Email provider integration
- Trigger required parent/teacher delivery notifications
- Optional delivery logging

### Phase 6 — Hardening
- Authorization review
- Mobile UX pass
- Form polish
- Error handling
- Audit/logging where needed
- Testing of Qur'an range rules and permissions

---

## 20. Engineering Standards

### 20.1 Code Quality
- Strict TypeScript
- Strong domain typing
- Reusable components
- Keep business logic out of UI components
- Prefer server-side authorization checks
- Avoid duplicated form/domain logic

### 20.2 UI Standards
- Chakra UI only wherever possible
- No custom CSS unless absolutely necessary
- Mobile-first layout decisions
- Accessible component usage
- Consistent spacing and typography scales
- Minimal visual noise

### 20.3 Data Integrity
- Use enums for constrained status fields
- Validate all range inputs on server side
- Protect relational consistency with foreign keys and constraints
- Preserve history rather than overwriting important records

---

## 21. Testing Priorities

At minimum, test:

- Parent/student relationship constraints
- Teacher/student many-to-many assignment behavior
- Qur'an range validation
- Ayah max validation by surah
- Attendance-triggered delivery notifications
- Performance submission flow
- Homework posting flow
- Parent visibility restrictions
- Teacher access to assigned vs non-assigned students
- Messaging permissions

Recommended layers:

- Unit tests for validation and domain services
- Integration tests for server actions / route handlers
- End-to-end tests for core teacher and parent workflows

---

## 22. Key Product Decisions to Preserve

These decisions should remain explicit in the codebase and documentation:

1. Memorisation and revision are separate first-class domains.
2. A student belongs to one parent/guardian but may have multiple teachers.
3. Daily teacher usability is a top priority.
4. Parent visibility should be simple and focused.
5. Qur'an range accuracy and validation are core product requirements, not optional extras.
6. Messaging and delivery notifications are part of the essential workflow.
7. Arabic text must render safely within an English-first interface.

---

## 23. Suggested Initial Deliverables for Coding Agents

Ask coding agents to deliver in this order:

### Deliverable 1
Project bootstrap:
- Next.js + TypeScript
- Chakra UI v3
- App layout
- Authentication scaffold
- Role-based route protection

### Deliverable 2
Database and domain models:
- Users
- Parents
- Teachers
- Students
- Assignments
- Homework
- Performance
- Messaging
- Optional delivery log
- Qur'an metadata seed

### Deliverable 3
Teacher MVP:
- Dashboard
- Student list
- Student detail page
- Performance submission form
- Homework form
- Messaging flow

### Deliverable 4
Parent MVP:
- Dashboard
- Child overview
- Recent performance
- Homework view
- Messaging

### Deliverable 5
Delivery notification layer:
- Event triggers
- Email sending
- Optional delivery logging

### Deliverable 6
Polish and QA:
- Mobile UX improvements
- Validation tightening
- Authorization audit
- Testing pass

---

## 24. Final Implementation Notes for Agents

- Treat this as a **real production-oriented MVP**, not a throwaway prototype.
- Optimize daily teacher workflows first.
- Keep parent views clear and low-friction.
- Use reusable domain-driven components for Qur'an range input/display.
- Prefer maintainability and correctness over premature complexity.
- Build the messaging and notification layers with provider abstraction from the start.
- Use Chakra UI primitives and variants instead of custom CSS.
- Preserve a polished, modern look while keeping the interface calm and uncluttered.
