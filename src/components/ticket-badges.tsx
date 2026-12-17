import { AlertCircle, ArrowUpLeft, CheckCircle2, Clock3, Route, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { decisionLabel } from "@/lib/ai/triage";
import type { Decision, TicketStatus } from "@/lib/domain";
import { useLocale } from "@/lib/i18n";

const statusStyles: Record<TicketStatus, string> = {
  open: "bg-secondary text-secondary-foreground",
  triaged: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  in_progress: "bg-warning/20 text-amber-800 dark:text-amber-200",
  waiting_student: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  resolved: "bg-success/15 text-emerald-800 dark:text-emerald-200",
  closed: "bg-muted text-muted-foreground",
  reopened: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
  duplicate_of_known_issue: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200",
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  const { pick } = useLocale();
  const labels: Record<TicketStatus, [string, string]> = {
    open: ["جديدة", "Open"],
    triaged: ["تم الفرز", "Triaged"],
    in_progress: ["قيد الحل", "In progress"],
    waiting_student: ["بانتظار ردك", "Waiting for you"],
    resolved: ["تم الحل", "Resolved"],
    closed: ["مغلقة", "Closed"],
    reopened: ["مفتوحة مجددًا", "Reopened"],
    duplicate_of_known_issue: ["مشكلة معروفة", "Known issue"],
  };
  return <Badge variant="secondary" className={statusStyles[status]}>{pick(...labels[status])}</Badge>;
}

export function DecisionBadge({ decision }: { decision: Decision }) {
  const { locale } = useLocale();
  const icons = {
    already_in_progress: Clock3,
    route_to: Route,
    escalate_urgent: AlertCircle,
    needs_rep: ArrowUpLeft,
    needs_info: Sparkles,
  };
  const Icon = icons[decision];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
      <Icon className="size-3.5" aria-hidden="true" />
      {decisionLabel(decision, locale)}
    </span>
  );
}

export function ResolvedIcon() {
  return <CheckCircle2 className="size-5 text-success" aria-hidden="true" />;
}
