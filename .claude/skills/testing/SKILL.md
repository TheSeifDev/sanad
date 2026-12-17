---
name: testing
description: Use whenever you add or change logic, API routes, server actions, DB code, AI triage, or UI behavior. Defines what to test, how, and when a task counts as done.
---

# Testing

## Tooling (check what's installed first; add only what's missing)
- Unit/integration: **Vitest**. Components: **@testing-library/react**. E2E for key flows: **Playwright**.
- Tests next to code or in `tests/` — follow whatever `docs/PROJECT_MAP.md` says.

## What must be tested
1. **Pure logic**: state machine transitions (every valid + every invalid), urgency rules, input schemas (valid/invalid/boundary).
2. **Authorization**: student A can't read student B's ticket; student can't call rep-only actions; rep can't see other cohorts.
3. **AI triage**: with the model **mocked** — decisions for: known issue match, directory match, urgent, unknown, malformed model output, prompt-injection text, model timeout → all must end in a safe outcome.
4. **DB**: use a separate Neon branch / test schema — never the main data. Reset between tests.
5. **UI**: forms show validation errors, loading and error states, keyboard works; critical flow E2E: submit ticket → AI answer → rep sees it → status update → student notified.

## Rules
- Write the test cases list (from the logic table) BEFORE implementation; prefer test-first for logic.
- Never call real AI APIs in tests. Never use production data.
- A bug fix starts with a failing test that reproduces it.
- Tests are deterministic: fake timers/clock, no sleeping, no order dependence.
- Don't weaken or delete a test to make it pass. Fix the code or explain why the test was wrong.
- Report: commands run + pass/fail counts. If you couldn't run something, say so.
