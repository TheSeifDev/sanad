---
name: logic-and-data
description: Use when designing or changing business rules, the database schema, ticket statuses, known-issues matching, notifications, or any server-side flow. Keeps the logic explicit, consistent, and testable.
---

# Logic & data

## Domain
- `users` (role: student | rep | admin, cohort_id), `cohorts`
- `tickets` (student_id, cohort_id, category, title, body, urgency, status, assigned_rep_id, known_issue_id?, ai_decision jsonb, timestamps)
- `ticket_messages` (ticket_id, author_type: student | rep | ai, body)
- `known_issues` (cohort_id, title, summary, status, public_note, updated_by) — problems reps are already working on
- `directory_entries` (cohort_id, topic, where_to_go, who, steps, hours, verified_by, verified_at) — the ONLY source for "go here" answers
- `notifications` (user_id, type, payload, read_at)

## Ticket state machine (enforce in ONE module: `lib/tickets/transitions.ts`)
```
open → triaged → in_progress → resolved → closed
            ↘ waiting_student ↗
open|triaged → duplicate_of_known_issue (linked, student notified)
resolved → reopened → in_progress
```
- A transition function takes (current, event, actor) and returns the next status or throws a typed error. UI and API never set `status` directly.
- Every transition writes an audit row (who, from, to, when).

## Rules
- Business rules live in server code (`lib/`), not in components and not in SQL triggers you can't test.
- Multi-step writes (create ticket + message + notification) happen in a **transaction**.
- Make operations idempotent where retries are likely (notifications, AI triage re-runs).
- Urgent tickets: notify the cohort's reps immediately; define SLA fields (`first_response_due_at`).
- When a rep marks a known issue `resolved`, notify all linked students once.
- Timestamps in UTC in DB; format in Africa/Cairo in UI. Arabic (RTL) + English must both render correctly.
- Migrations: forward-only, reviewed, never edit an applied migration.

## Before coding any rule
Write the rule as a table of cases (input → expected result), including edge cases. Those cases become the tests.
