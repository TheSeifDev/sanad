import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";
import { StatusBadge } from "@/components/ticket-badges";
import { useLocale } from "@/lib/i18n";

function StudentApp() {
  const { pick } = useLocale();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("sanad_demo_role") !== "student") {
      void navigate({ to: "/auth", replace: true });
      return;
    }
    setReady(true);
  }, [navigate]);
  if (!ready) return null;
  const account = {
    id: "demo-student",
    fullName: pick("ليلى حسن", "Layla Hassan"),
    cohortId: "demo-cohort",
    cohortName: pick("دفعة تجريبية", "Demo cohort"),
    role: "student" as const,
    isDemo: true,
    preferredLanguage: "ar" as const,
  };
  const tickets = [
    { id: "1", title: pick("نتيجة قواعد البيانات لسه مظهرتش", "Database grades have not appeared yet"), details: pick("النتيجة غير موجودة في صفحتي حتى الآن.", "The grade is not available in my page yet."), status: "in_progress" as const },
    { id: "2", title: pick("أين أقدم تظلم درجات؟", "Where do I appeal a grade?"), details: pick("أريد مراجعة درجة مادة قواعد البيانات.", "I want to appeal my database course grade."), status: "triaged" as const },
  ];

  return (
    <DashboardShell account={account}>
      <div>
        <p className="text-sm font-semibold text-muted-foreground">{pick("مساحتي", "My workspace")}</p>
        <h1 className="mt-2 text-3xl font-semibold">{pick("مشاكلي", "My tickets")}</h1>
        <div className="mt-8 grid gap-4">
          {tickets.map((ticket) => (
            <article key={ticket.id} className="rounded-2xl border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-lg font-semibold">{ticket.title}</h2>
                <StatusBadge status={ticket.status} />
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted-foreground">{ticket.details}</p>
            </article>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

export const Route = createFileRoute("/app")({
  ssr: false,
  component: StudentApp,
});
