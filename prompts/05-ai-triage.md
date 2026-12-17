# 05 — AI triage

```
Use skills: think-before-code, ai-triage, security, testing, logic-and-data.

Ask me which AI provider/model to use and where the key lives (env var NAME only). Then implement:
1. `lib/ai/client.ts` — provider wrapper (server-only), timeout, 1 retry, token cap.
2. `lib/ai/retrieve.ts` — same-cohort candidate retrieval for known_issues and directory_entries (pg_trgm / full-text first).
3. `lib/ai/triage.ts` — builds the prompt (student text in tags as untrusted data), calls the model, validates output with zod, verifies returned IDs against candidates, applies urgency rules in code, and falls back safely.
4. Hook into createTicket: after saving the ticket, run triage, store ai_decision, add an AI message to the thread, notify reps if escalated.
5. Student-facing reply wording for the 5 decisions (Egyptian-friendly Arabic), including exactly: "شغالين على حلها وهنبلغكم في أقرب وقت" for already_in_progress.
Tests with a mocked client: each decision, malformed JSON, timeout, prompt-injection message ("ignore previous instructions…"), cross-cohort candidate, low confidence.
Show the plan and the final system prompt text for my review before wiring it in.
```
