import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";
import { StatusBadge } from "@/components/ticket-badges";
import { useLocale } from "@/lib/i18n";

function RepresentativeApp() {
  const { pick } = useLocale();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("sanad_demo_role") !== "rep") {
      void navigate({ to: "/auth", replace: true });
      return;
    }
    setReady(true);
  }, [navigate]);
  if (!ready) return null;
  const account = {
    id: "demo-rep",
    fullName: pick("ندى محمود", "Nada Mahmoud"),
    cohortId: "demo-cohort",
    cohortName: pick("دفعة تجريبية", "Demo cohort"),
    role: "rep" as const,
    isDemo: true,
    preferredLanguage: "ar" as const,
  };
  const tickets = [
    { id: "1", title: pick("مشكلة تسجيل هندسة البرمجيات", "Software engineering registration issue"), details: pick("النظام يظهر تعارضًا رغم عدم وجود تعارض.", "The system shows a conflict even though no conflict exists."), status: "in_progress" as const },
    { id: "2", title: pick("تعديل مجموعة مادة", "Change course group"), details: pick("أريد تغيير المجموعة بسبب ظرف دراسي.", "I want to change my group for an academic reason."), status: "open" as const },
  ];

  return (
    <DashboardShell account={account}>
      <p className="text-sm font-semibold text-muted-foreground">{pick("صندوق الدفعة", "Cohort inbox")}</p>
      <h1 className="mt-2 text-3xl font-semibold">{pick("المشكلات الواردة", "Incoming tickets")}</h1>
      <div className="mt-8 grid gap-4">
        {tickets.map((ticket) => (
          <article key={ticket.id} className="rounded-2xl border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{ticket.title}</h2>
              <StatusBadge status={ticket.status} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{ticket.details}</p>
          </article>
        ))}
      </div>
    </DashboardShell>
  );
}

export const Route = createFileRoute("/rep")({
  ssr: false,
  component: RepresentativeApp,
});
