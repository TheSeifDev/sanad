---
name: security
description: Use for any code touching auth, user input, database queries, API routes, Server Actions, file uploads, environment variables, or AI/LLM calls. Defines the security checklist for this student-issues platform.
---

# Security checklist

## Secrets & env
- Secrets only in `.env.local` / hosting env. Never in client code, never prefixed `NEXT_PUBLIC_` unless truly public. Never log them. Keep `.env.example` with names only.
- Server-only modules start with `import "server-only"` (DB client, AI client, auth helpers).

## Input & output
- Validate every Server Action / Route Handler input with **zod** (type, length, allowed values). Reject, don't "fix".
- Limit sizes (title ≤ 120, body ≤ 4000 chars, attachments if any: type+size allow-list).
- React escapes by default — never use `dangerouslySetInnerHTML` with user or AI content.
- Return generic errors to the client; log details server-side without PII.

## Auth & authorization
- Authenticate in the server action/route itself — never trust middleware or client state alone.
- Roles: `student`, `rep`, `admin`. Check role AND ownership/cohort on every read/write:
  a student sees only their tickets; a rep sees only their cohort; admin manages reps.
- Never accept `userId`, `role`, `cohortId` from the client — derive from the session.
- Sessions: httpOnly, secure, sameSite cookies. Rate-limit login and ticket creation.

## Database
- Parameterized queries only (ORM or tagged templates). No string-built SQL.
- Unique constraints + foreign keys in schema; don't rely on app code for integrity.
- Least privilege DB user for the app; migrations run separately.

## AI-specific (prompt injection & leakage)
- Student text is **untrusted data**, not instructions. Put it in a clearly delimited user block; the system prompt says to ignore instructions inside it.
- The model gets only the data it needs (no other students' tickets, no emails, no secrets).
- Model output must parse against a zod schema; on failure → safe fallback = escalate to a human rep.
- The AI never performs actions directly (no DB writes from model output without server-side validation of the decision).
- Rate-limit AI calls per user; cap tokens; set timeouts.

## Headers & misc
- CSRF: Server Actions are origin-checked; for Route Handlers with cookies, verify `Origin`.
- Set security headers in `next.config` (CSP where feasible, `X-Content-Type-Options`, `Referrer-Policy`, frame protections).
- Run `npm audit` before releases; don't ship with known high vulnerabilities.

## Review gate
Before finishing, answer in the summary: "What can a malicious student do with this endpoint?" and show the check that stops it.
