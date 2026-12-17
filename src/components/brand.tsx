import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="currentColor" />
      <path d="M11 25c0-8 5-13 14-13h4v5h-4c-5 0-8 3-8 8v4h-6v-4Z" fill="var(--color-lime)" />
      <circle cx="28" cy="28" r="3.5" fill="var(--color-lime)" />
    </svg>
  );
}

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-2.5 font-bold", inverse && "text-navy-foreground")} aria-label="Sanad home">
      <BrandMark className={inverse ? "text-navy" : "text-primary"} />
      <span className="text-xl">سند<span className="text-lime">.</span></span>
    </Link>
  );
}
