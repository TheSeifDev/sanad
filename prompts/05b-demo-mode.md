# 05b — Demo mode & seed data

```
Follow think-before-code, security, clean-code (see MASTER-RULES).

Make the project demo-ready:
1. Seed script (idempotent) with fake data in AR + EN: 1 cohort, 1 admin, 2 reps, 4 students, 4 known_issues (some open, one resolved), 8 directory_entries (registration office, fees, grades appeal, timetable, library, IT support…), 10 tickets in different statuses.
2. One-click "Enter as Student / Rep / Admin" login buttons using seeded accounts, only when `NEXT_PUBLIC_DEMO=true`. No privileged shortcut may work when it's false.
3. In-app notifications only (bell + list). No WhatsApp/SMS/email code.
4. Visible notice: "Demo — don't enter real personal data" (AR + EN).
5. A /demo-script page or README section: 5 sample problems to type that show each AI decision (already in progress, route to, urgent, needs rep, needs info).
Tests: demo login disabled when flag is false.
```
