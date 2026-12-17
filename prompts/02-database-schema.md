# 02 — Database schema & migrations

```
Use skills: think-before-code, logic-and-data, security, testing, clean-code.

Task: implement the Neon Postgres schema from the logic-and-data skill (cohorts, users, tickets, ticket_messages, known_issues, directory_entries, notifications, ticket_status_events).

First output the plan block + the full table list with columns, types, constraints, indexes (cohort_id, status, urgency, created_at; trigram index for known_issues/directory search). Wait for my OK.

Then: schema files in db/, migration generated (not applied blindly — show me the SQL), a `db/client.ts` (server-only), seed script for dev (1 cohort, 1 admin, 2 reps, 3 students, 3 known issues, 5 directory entries in Arabic).
Tests: constraints and the seed run against a test branch/schema, never the main data.
```
