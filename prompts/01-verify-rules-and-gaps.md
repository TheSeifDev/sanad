# 01 — Verify rules, fill gaps, set up tooling

```
Read docs/PROJECT_MAP.md and AGENTS.md, then use `think-before-code`.

1. Compare the repo with the stack in AGENTS.md. List what is missing for: zod, ORM/migrations (prefer Drizzle with the Neon serverless driver unless something is already installed), auth, Vitest + Testing Library, Playwright, @gsap/react.
2. For each missing tool: say if it is truly needed now, why, and the lightest option. Give me the list and WAIT for my approval before installing anything.
3. After approval: install, add scripts (typecheck, lint, test, test:e2e, db:generate, db:migrate), add `.env.example` with names only, add `server-only` where needed.
4. Add one trivial passing test to prove the test runner works. Run everything and report.
```
