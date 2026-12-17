import { useEffect, useState } from "react";
import { Languages, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n";

export function LanguageToggle({ inverse = false }: { inverse?: boolean }) {
  const { locale, setLocale, pick } = useLocale();
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={inverse ? "text-navy-foreground hover:bg-white/10 hover:text-white" : ""}
      onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
      aria-label={pick("Switch to English", "التبديل إلى العربية")}
    >
      <Languages />
      <span>{locale === "ar" ? "EN" : "عربي"}</span>
    </Button>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("sanad_theme") === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={dark ? "Light mode" : "Dark mode"}
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("sanad_theme", next ? "dark" : "light");
      }}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
