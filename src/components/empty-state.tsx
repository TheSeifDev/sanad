import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="grid min-h-56 place-items-center rounded-2xl border border-dashed bg-card p-8 text-center">
      <div className="max-w-xs">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary"><Icon className="size-5" /></span>
        <h3 className="mt-4 font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}
