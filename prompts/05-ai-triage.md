# 05 — AI triage (Gemini free tier)

```
Follow think-before-code, ai-triage, security, testing, logic-and-data (see MASTER-RULES).

Provider is decided: Google Gemini free tier. I'll add GEMINI_API_KEY and AI_MODEL to the env/secrets myself (tell me the exact names; never print values). Implement:
1. `lib/ai/client.ts` — server-only wrapper over `@google/genai`: model from `AI_MODEL`, JSON output with a response schema, timeout 15s, max 1 retry, token cap, 429 handling.
2. `lib/ai/retrieve.ts` — same-cohort candidates from known_issues + directory_entries (pg_trgm / full-text; AR + EN).
3. `lib/ai/triage.ts` — prompt (student text inside tags as untrusted data), call, zod-validate, verify returned IDs belong to the candidates, apply urgency rules in code, safe fallback to needs_rep on any failure. Reply in the student's language (language field).
4. Hook into createTicket: store ai_decision, add an AI message to the thread, notify reps when urgent.
5. Per-user rate limit + cache for identical messages (free tier limits are tight).
Required wording for already_in_progress: AR "شغالين على حلها وهنبلغكم في أقرب وقت" / EN "We're working on it and will notify you as soon as possible".
Tests with a MOCKED client: each decision, bad JSON, timeout, 429, prompt injection, cross-cohort ID, Arabic and English inputs.
Show the plan and the final system prompt for review before wiring it in.
```
