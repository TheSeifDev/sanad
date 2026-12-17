# Prompts — run in order

**Online AI coding tool?** First paste `MASTER-RULES.md` as project instructions (or your first message). Wherever a prompt says "skill", it means the section with that name in MASTER-RULES. Pick a tool that supports Next.js App Router + env secrets (e.g., v0, Bolt, Replit, or Cursor/Codespaces in the cloud). Add `DATABASE_URL`, `GEMINI_API_KEY`, `AI_MODEL`, `NEXT_PUBLIC_DEMO=true` in the tool's secrets panel, not in chat.
Paste each block into your AI coding tool (Claude Code / Cursor / Codex). After each step: review the plan, approve, check the result, commit.

00 understand → 01 tooling → 01b i18n+fonts → 02 database → 03 auth → 04 tickets → 05 AI triage → 05b demo mode → 06 rep dashboard → 07 student app → 08 landing → 09 three.js hero → 10 security audit → 11 final review

Tip: start every new chat with: "Read AGENTS.md and docs/PROJECT_MAP.md, then continue with prompts/0X."
