# 00 — Understand the project (DO THIS FIRST, no feature code)

```
Use the `project-onboarding` skill. Read AGENTS.md, docs/PRODUCT.md, docs/DESIGN.md.

Goal: understand this existing Next.js project (app router, NO src folder) before we build anything.

Do:
1. Inspect package.json, tsconfig (aliases), next.config, components.json, tailwind config, the folder tree (depth 3), and the names (not values) of variables in env files.
2. Detect what is installed and configured: shadcn components, lucide-react, gsap (+@gsap/react?), three, DB client/ORM, auth, zod, test runner, lint/format.
3. Run typecheck, lint, and build. Record exact results and any pre-existing failures. Do not fix them yet.
4. Verify the Neon connection with a safe `select 1` script (never print secrets). List existing tables if any.
5. Write docs/PROJECT_MAP.md with VERIFIED vs ASSUMED markers, reusable pieces, missing pieces, risks, and the exact commands for typecheck/lint/test/build.

Do NOT write feature code and do NOT install packages. End with: (a) a 10-line summary of what you understood, (b) questions for me, (c) your recommended next step.
```
