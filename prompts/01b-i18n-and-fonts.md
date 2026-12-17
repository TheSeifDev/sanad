# 01b — English/Arabic (RTL) + fonts

```
Follow think-before-code, clean-code, awwwards-ui (see MASTER-RULES).

Task: bilingual setup, no feature work.
1. Check what exists. Add `next-intl` only if missing. Structure (no src): `app/[locale]/layout.tsx`, `i18n/request.ts`, `i18n/routing.ts`, `messages/en.json`, `messages/ar.json`, middleware for locale detection.
2. Fonts with `next/font/google`: **Montserrat** for English, **IBM Plex Sans Arabic** for Arabic. Expose CSS variables; `html[lang=ar]` uses IBM Plex Sans Arabic, `html[lang=en]` uses Montserrat. Subsets: latin / arabic. Only the weights we use.
3. `<html lang dir>` set from the locale (rtl for ar). Language switcher component (remembers choice in a cookie).
4. Convert Tailwind usage to logical properties (ms/me/ps/pe/text-start). Show a tiny test page proving both languages, both fonts, and mirrored layout.
5. Tests: routing picks the right locale; ar renders dir="rtl".
Show the plan first.
```
