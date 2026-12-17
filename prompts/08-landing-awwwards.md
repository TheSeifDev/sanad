# 08 — Landing page (GSAP, awwwards-level)

```
Use skills: think-before-code, awwwards-ui, clean-code.

1. Open the reference https://aifordevs.org/ and write a short analysis: structure, pacing, typography, motion patterns. Do NOT copy content or assets.
2. Propose our own concept (name, story, section list, motion language, palette from docs/DESIGN.md) — wait for my approval.
3. Implement `lib/gsap.ts` (plugin registration once), then build sections one per step: Hero → Problem (pinned scroll story) → How it works → Live AI demo → For reps → FAQ → CTA. Arabic-first with EN toggle, RTL-safe.
4. Respect prefers-reduced-motion with gsap.matchMedia, clean up contexts, animate transform/opacity only.
Run Lighthouse + keyboard pass and report numbers.
```

## Add-ons (confirmed)
Fonts: Montserrat (EN) + IBM Plex Sans Arabic (AR). Every section must have AR and EN copy in messages/*.json, mirror correctly in RTL, and GSAP animations must work in both directions (use logical x-offsets: flip sign in RTL).
