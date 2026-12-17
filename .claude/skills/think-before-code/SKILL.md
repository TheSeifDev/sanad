---
name: think-before-code
description: Use before writing or changing any code. Forces a short plan stating what will be written, what is reused, and what is deliberately skipped, so the result is minimal, correct, and free of unnecessary imports or files.
---

# Think before code

Before the first edit, output this block (keep it short):

```
GOAL:        one sentence
READ:        files I inspected
REUSE:       existing components/utils/deps I will use
CREATE:      new files (each with a reason it can't be avoided)
CHANGE:      existing files + what changes
SKIP:        things that look tempting but are unnecessary
RISKS:       security / data / UX risks
TESTS:       what I will test
```

## Decision rules
- Existing code beats new code. shadcn component beats custom. Next built-in (`next/image`, `next/font`, `next/link`, Server Actions, Route Handlers, `loading.tsx`, `error.tsx`) beats a package.
- Server Component by default; add `"use client"` only for state, effects, browser APIs, GSAP, three.js.
- Import only what you use: named lucide icons, specific GSAP plugins registered once, three.js loaded with `next/dynamic` (`ssr: false`) only where the canvas lives.
- New dependency allowed only if: (1) nothing installed does it, (2) it's maintained, (3) you state why in the plan.
- If the request is ambiguous or the "obvious" approach is wrong, say so and propose the correct one before coding.
- If the task is bigger than ~3 files, split it and get approval per step.
