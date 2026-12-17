# 04 — Tickets: create, list, state machine

```
Use skills: think-before-code, logic-and-data, security, testing, clean-code.

Task (no AI yet): 
1. `lib/tickets/transitions.ts` — the state machine from logic-and-data, pure and fully unit-tested (list every valid/invalid transition as cases first).
2. Server actions: createTicket (zod: title ≤120, body ≤4000, category, urgent flag), listMyTickets, getTicket, addMessage, changeStatus (rep only).
3. Transaction: ticket + first message + status event + notification to reps if urgent.
4. Plain, accessible forms with shadcn (react-hook-form only if already installed). Loading/error/empty states.
Show me the plan first. Report tests run.
```
