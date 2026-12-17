---
name: project-onboarding
description: Use at the start of the project, after pulling big changes, or whenever you don't fully know the repo. Audits the Next.js project (no src dir, app router) and writes docs/PROJECT_MAP.md so later work reuses what exists instead of duplicating it.
---

# Project onboarding

Goal: understand the repo well enough that you never reinvent something that exists.

## Steps
1. Read: `package.json`, `tsconfig.json` (path aliases!), `next.config.*`, `components.json`, `tailwind/postcss config`, `.gitignore`, `.env.example` (never open or print `.env*` values — only list variable NAMES that exist).
2. List the tree to depth 3 (ignore `node_modules`, `.next`). Note: `app/`, `components/`, `lib/`, `db/`, etc.
3. Detect: installed UI primitives (`components/ui/*`), icon usage, GSAP/three setup, DB client, ORM, auth, validation lib, test runner, lint/format config.
4. Run (and record results): install check, `tsc --noEmit`, lint, build. Note pre-existing failures — don't fix unrelated ones silently.
5. Check the DB connection safely (a `select 1` via script, no secrets printed). Record existing tables if any.
6. Write `docs/PROJECT_MAP.md` with: stack versions, folder map, aliases, scripts, existing components/utilities worth reusing, missing pieces, risks, and the exact commands to typecheck/lint/test/build.

## Output rules
- No feature code in this step. Only the map + a short list of questions for the owner.
- Mark each claim as VERIFIED (you saw it) or ASSUMED.
