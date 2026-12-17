# Sanad — Student Issue Resolution Platform (working name)

A website where students submit problems to their cohort representatives ("مناديب الدفعة").
An AI triages every problem: it either (a) says "we're already working on it, we'll notify you",
(b) tells the student exactly where to go / what to do, or (c) escalates urgent/unknown cases to a human rep fast.

Read `docs/PRODUCT.md` (what we build) and `docs/DESIGN.md` (how it looks) before any feature work.

## Stack (fixed — do not swap without asking)
- Next.js (App Router) — **no `src/` folder**: code lives in `app/`, plus root-level `components/`, `lib/`, `db/`, `hooks/` (verify real paths in `docs/PROJECT_MAP.md`).
- shadcn/ui + Tailwind, lucide-react (named imports only), GSAP (+ ScrollTrigger), three.js.
- Neon Postgres via `DATABASE_URL` in `.env.local`. Never print, log, or commit env values.
- Working locally with an AI coding assistant.

## Workflow (every task, no exceptions)
1. **Understand** — read the relevant existing files first. If `docs/PROJECT_MAP.md` is missing, run `prompts/00-understand-project.md` first.
2. **Plan out loud** — before writing code, output a short plan (see "Think before code" below). Wait for approval on anything bigger than ~3 files.
3. **Implement small** — smallest change that solves the task. One concern per change.
4. **Verify** — run typecheck, lint, tests, and (for UI) check in the browser. Report real results, never claim "should work".
5. **Summarize** — list files changed, why, and what was deliberately NOT done.

## The 5 rules (details live in `.claude/skills/*/SKILL.md`)
1. **Security** → `security` skill. Treat all user input and all AI output as untrusted. Validate on the server, authorize every query.
2. **Logic** → `logic-and-data` skill. Explicit ticket state machine, server-side rules, transactions, no hidden magic.
3. **Tests** → `testing` skill. No feature is done without tests for its logic and its failure paths.
4. **Clean code** → `clean-code` skill. Small typed functions, clear names, no dead code, no duplicated logic.
5. **Think before code** → `think-before-code` skill. State what you'll write *before* writing it. If something is unnecessary, don't add it. If an import/dependency/component already exists, reuse it; pick the correct, minimal approach.

Feature-specific skills: `ai-triage` (the AI assistant), `awwwards-ui` (GSAP/three.js/design), `project-onboarding`.

## Hard "don'ts"
- Don't add a dependency if Next.js, React, shadcn, or an installed package already does the job.
- Don't create a file, hook, util, or abstraction "for later".
- Don't use `any`, `@ts-ignore`, or disable lint rules to get green.
- Don't touch `.env*`, migrations already applied, or lockfiles unless the task requires it.
- Don't invent facts the AI assistant shows to students (locations, policies, deadlines). Only verified data from the DB.
- Don't import all of three.js / GSAP plugins / icon sets "just in case".

## Definition of done
Typecheck ✅ · Lint ✅ · Tests added/updated and passing ✅ · No secrets in diff ✅ · Inputs validated ✅ · Auth checked ✅ · Mobile + keyboard + `prefers-reduced-motion` checked for UI ✅ · Summary written ✅

## Decisions (confirmed by owner)
- AI provider: Google Gemini **free tier** (AI Studio key), SDK `@google/genai`, server-side only. Env `GEMINI_API_KEY`, `AI_MODEL` — never hardcode the model id.
- Languages: English + Arabic (RTL) using `next-intl`, routes under `app/[locale]/`.
- Fonts: **Montserrat** (EN) + **IBM Plex Sans Arabic** (AR) via `next/font/google`.
- Scope: DEMO. Fake seeded data, in-app notifications only, no WhatsApp/SMS/email integrations.
- Built with an online AI coding tool: if skills files aren't read, paste `MASTER-RULES.md` first.
