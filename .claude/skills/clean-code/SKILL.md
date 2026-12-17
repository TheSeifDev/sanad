---
name: clean-code
description: Use when writing or reviewing any TypeScript/React code in this project. Enforces small typed functions, clear naming, no dead code or duplication, and consistent structure for Next.js app router without a src folder.
---

# Clean code

## Structure (no `src/`)
```
app/            routes, layouts, server actions (colocate route-specific bits)
components/     ui/ (shadcn), shared/, features/<feature>/
lib/            domain logic (tickets/, ai/, auth/), utils
db/             schema, client, migrations, queries
tests/          or colocated *.test.ts
```
Confirm against `docs/PROJECT_MAP.md`; never create a parallel structure.

## Rules
- TypeScript strict. No `any`; use `unknown` + narrowing/zod. Export types from the schema (`z.infer`).
- Functions do one thing, ≤ ~30 lines, ≤ 3 params (else an options object). Early returns over deep nesting.
- Names say intent: `canRepAccessTicket`, not `check`. Booleans read as questions (`isUrgent`).
- No magic strings/numbers: constants or enums in one place (statuses, categories, limits).
- DRY on **logic**, not on coincidental similarity. Extract only when used 2+ times or when it clarifies.
- Delete dead code, unused imports, commented-out blocks, console.logs before finishing.
- Components: presentational vs. data-fetching separated; server by default; props typed; no giant files (>250 lines → split by responsibility).
- Data fetching in Server Components / server functions; never fetch your own API from a Server Component.
- Error handling is explicit: typed errors in `lib/`, `error.tsx` / user-friendly messages in UI.
- Comments explain *why*, not *what*. Public functions get a one-line doc.
- Accessibility is part of clean: semantic HTML, labels, focus states, aria only when needed.
- Format with the repo's Prettier/ESLint config; don't reformat unrelated files.
