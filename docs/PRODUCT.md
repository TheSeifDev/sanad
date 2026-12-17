# Product spec (v1)

## Problem
Students lose time chasing reps and offices. Reps answer the same questions again and again and miss urgent ones.

## Users
- **Student**: submits a problem, optionally marks it urgent, gets an instant AI answer, tracks status, gets notified.
- **Rep (مندوب)**: sees tickets of their cohort, replies, assigns, manages the "known issues" board and the "where to go" directory.
- **Admin**: manages cohorts, reps, and settings.

## Core flow
1. Student writes the problem (title, details, category optional, "مستعجل" toggle).
2. AI triage (see `.claude/skills/ai-triage`) returns one decision:
   - already in progress → "شغالين على حلها وهنبلغكم في أقرب وقت" (+ link to the known issue)
   - route to → where to go / who / steps (from verified directory only)
   - urgent → reps notified immediately
   - needs rep / needs info
3. Ticket is stored with the decision. Reps see it in an inbox sorted by urgency then age.
4. Rep updates status → student is notified. Resolved known issues notify all linked students.

## Pages
- `/` landing (awwwards-level, GSAP + three.js hero)
- `/login`, `/signup` (students pick cohort)
- `/app` student: new problem, my tickets, ticket thread
- `/rep` rep: inbox, ticket thread, known issues, directory
- `/admin` minimal

## Non-goals (v1)
Payments, mobile app, public forum, file-heavy attachments, multi-university tenancy.

## Success metrics
Median time to first helpful answer < 1 minute; % tickets answered by AI without rep; urgent ticket first-response time; repeat questions per week (should drop).
