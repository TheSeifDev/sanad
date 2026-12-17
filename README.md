# Sanad AI Pack (v2)

## استخدام مع أداة AI أونلاين
1. الصق `MASTER-RULES.md` كـ Project Instructions أو كأول رسالة.
2. حط المتغيرات في الـ Secrets بتاعة الأداة (مش في الشات): `DATABASE_URL`, `GEMINI_API_KEY`, `AI_MODEL`, `NEXT_PUBLIC_DEMO=true`.
3. شغّل `prompts/00-understand-project.md` الأول، وبعدين بالترتيب.
4. لو الأداة بتشتغل على repo (GitHub/Codespaces) ارفع الفولدر كله: `AGENTS.md` و `.claude/skills` هتتقرا تلقائي في بعض الأدوات.

## القرارات
- AI: Gemini free tier (SDK: @google/genai) — الموديل من `AI_MODEL`.
- لغات: EN + AR (RTL) — Montserrat للإنجليزي، IBM Plex Sans Arabic للعربي.
- Demo: داتا وهمية، إشعارات جوه الموقع بس، من غير واتساب.

## الترتيب
00 → 01 → 01b → 02 → 03 → 04 → 05 → 05b → 06 → 07 → 08 → 09 → 10 → 11
