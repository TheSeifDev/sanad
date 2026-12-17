# 10 — Security audit

```
Use the `security` skill as a checklist. Act as an attacker, not the author.
Audit every server action, route handler, page, and the AI pipeline. For each: what can a malicious student/rep do? Try (in tests): reading another student's ticket, another cohort's data, forging role/cohortId, oversized input, XSS payload in ticket text and in AI output, prompt injection to leak other tickets or change the decision, rate-limit bypass, secret exposure to client bundle (grep the build for env names/values).
Output a table: finding · severity · file · fix. Fix the high/critical ones with tests; list the rest. Run npm audit.
```
