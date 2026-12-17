# Sanad build plan

## Goal
Build the complete bilingual Sanad demo from the supplied repository and prompts, not just migrate its starter screen.

## Reuse
Preserve the source product requirements, bilingual content direction, design tokens, and button styling intent. Use the target app's existing React, routing, UI, and Cloud conventions.

## Create / change
- [ ] Establish the target app, migration ledger, Cloud schema, and typed data access.
- [ ] Seed realistic fake bilingual cohorts, users, tickets, known issues, directory entries, and notifications.
- [ ] Implement audited ticket transitions, authorization, messages, notifications, and role-aware demo access.
- [ ] Implement Gemini triage with candidate retrieval, strict validation, safe fallbacks, and demo behavior without credentials.
- [ ] Build the Arabic-first animated landing page and lightweight hero visual.
- [ ] Build student, representative, and admin experiences with responsive RTL/LTR layouts.
- [ ] Add focused unit tests and verify core flows in the running app.

## Skip
WhatsApp, SMS, email notifications, payments, file-heavy attachments, public forums, native mobile apps, and multi-university tenancy are explicit non-goals.

## Risks
The source contains no implemented backend, records, users, or existing production integrations to migrate. Existing Neon exports remain unknown. Live Gemini verification requires user-provided credentials; the demo must remain useful without them.

## Tests
Test every valid and invalid ticket transition, role/ticket authorization, input schemas, AI decision validation and fallbacks, then exercise landing, demo entry, ticket creation, rep reply/status change, student notification, and both language directions.
