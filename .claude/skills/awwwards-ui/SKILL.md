---
name: awwwards-ui
description: Use when building landing page sections, animations, the three.js hero, page transitions, or any visual/UI work. Defines the design direction, GSAP/three.js patterns in Next.js, performance budgets, and accessibility requirements.
---

# Awwwards-level UI (without breaking the product)

Read `docs/DESIGN.md` first. Look at the reference landing (aifordevs.org) for pacing and structure; do not copy its content or assets.

## Principles
- One strong idea per section. Big type, generous space, confident motion, a real point of view — not template look.
- Product first: the student must understand "post a problem → get help fast" within 5 seconds.
- Dashboard (messages style from the provided reference image): calm, dense, usable. Motion there is subtle.

## GSAP in Next.js
- Client components only. Use `useGSAP` from `@gsap/react` (install only if missing) or `gsap.context()` inside `useEffect` with cleanup (`ctx.revert()`).
- Register plugins once (e.g., `lib/gsap.ts`: `gsap.registerPlugin(ScrollTrigger)`), import from there.
- Animate `transform` and `opacity` only. No layout-thrashing properties. Set initial states in CSS to avoid flash.
- Wrap in `gsap.matchMedia()`: full motion for `(prefers-reduced-motion: no-preference)`, near-static fallback otherwise.
- Smooth scroll (Lenis) only if it passes the test below; must not break anchor links, keyboard scroll, or RTL.
- Kill ScrollTriggers on unmount; `ScrollTrigger.refresh()` after fonts/images load.

## three.js
- One canvas, in the hero only, via `next/dynamic(..., { ssr: false })`. Lazy-load when near viewport.
- Prefer plain three (or `@react-three/fiber` only if already installed/approved). Cap DPR at 1.5–2, pause when off-screen/tab hidden, dispose geometries/materials/renderers on unmount.
- Mobile / low-power / reduced-motion → static gradient or poster image fallback.
- Concept ideas: floating "problem → solution" particles resolving into order; a node network connecting student ↔ rep ↔ office.

## Budgets & checks
- LCP < 2.5s on mobile 4G, CLS ≈ 0, 60fps scroll on a mid phone. Hero JS lazy. Fonts via `next/font` (Arabic-capable font + display font).
- RTL/LTR safe layouts (logical CSS properties). Arabic typography tested.
- Contrast AA, visible focus, all content reachable without animation, no motion-only meaning.
- Test: Lighthouse + manual keyboard pass + reduced-motion pass before calling it done.
