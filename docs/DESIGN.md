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

## Typography & language (confirmed)
- English: **Montserrat**. Arabic: **IBM Plex Sans Arabic**. Load both with `next/font/google`, expose CSS variables, and switch by `lang` (`html[lang="ar"]` uses IBM Plex Sans Arabic, `html[lang="en"]` uses Montserrat).
- Direction: `dir="rtl"` for Arabic, `ltr` for English. Use logical CSS (`ms-*`, `ps-*`, `text-start`) and mirror directional icons (arrows, chevrons) in RTL.
- Arabic needs slightly larger line-height (≈1.7) and no letter-spacing; check headings in both languages.
- A language switcher in the nav and dashboard header; the choice is remembered (cookie).
