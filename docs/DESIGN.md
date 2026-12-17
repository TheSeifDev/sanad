# Design direction

## Landing (reference: aifordevs.org — study pacing/structure only)
Sections: Hero (three.js) → The problem (scroll-pinned story) → How it works (3 steps, animated) → Live demo of the AI answer (typing + decision chips) → For reps → Trust/FAQ → Final CTA.
Tone: confident, simple, Egyptian-Arabic first with English toggle (RTL/LTR).

## Product UI (reference image provided by owner: "Messages" screen)
- Dark navy sidebar with rounded nav pills; active item = lime highlight.
- Light, soft-gray canvas; rounded-2xl cards; two-pane messaging: conversation list (All / Unread / Urgent filters) + thread.
- Thread header shows student + status chip; ticket "cards" inside the thread (id, date, amount→ here: category/urgency/status).
- Composer at bottom: "اسأل أو اكتب مشكلتك…" with attach + send.
- Dark mode toggle.

## Tokens (adjust after first pass)
- Accent: lime (#D8F25C range) · Ink: deep navy (#12122B range) · Surface: soft gray/white · Success green · Warn amber · Danger red.
- Radius 16–24px · Soft shadows · 8px spacing grid · One display font + one Arabic-capable body font via `next/font`.

## Status chips
open (gray) · triaged (blue) · in_progress (amber) · waiting_student (violet) · resolved (green) · urgent (red outline).
