# 03 — Auth & roles

```
Use skills: think-before-code, security, logic-and-data, testing.

Task: signup/login with roles student | rep | admin and cohort membership.
- Check what's installed first; propose ONE auth approach that fits Neon + Next app router (Auth.js or Better Auth) and why. Wait for approval.
- Students pick a cohort on signup; reps are promoted by admin only.
- Create `lib/auth/session.ts` with `requireUser()`, `requireRole()`, and `canAccessTicket(user, ticket)`; all server actions/pages use them.
- Role/cohort/userId never come from the client.
- Rate limit login. Secure cookies.
Tests: authorization matrix (student/rep/admin × own/other cohort × own/other ticket).
```
