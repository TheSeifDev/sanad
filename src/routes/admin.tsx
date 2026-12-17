import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";
import { useLocale } from "@/lib/i18n";

function AdminApp() {
  const { pick } = useLocale();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("sanad_demo_role") !== "admin") {
      void navigate({ to: "/auth", replace: true });
      return;
    }
    setReady(true);
  }, [navigate]);
  if (!ready) return null;
  const account = {
    id: "demo-admin",
    fullName: pick("سلمى فؤاد", "Salma Fouad"),
    cohortId: "demo-cohort",
    cohortName: pick("دفعة تجريبية", "Demo cohort"),
    role: "admin" as const,
    isDemo: true,
    preferredLanguage: "ar" as const,
  };

  return (
    <DashboardShell account={account}>
      <p className="text-sm font-semibold text-muted-foreground">{pick("الإدارة", "Administration")}</p>
      <h1 className="mt-2 text-3xl font-semibold">{pick("لوحة المسؤول", "Admin workspace")}</h1>
      <div className="mt-8 rounded-2xl border bg-card p-6">
        <p className="text-muted-foreground">
          {pick("تم تسجيل دخولك بنجاح. إدارة المندوبين متاحة لهذه النسخة التجريبية.", "You are signed in. Representative administration is available in this demo.")}
        </p>
      </div>
    </DashboardShell>
  );
}

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminApp,
});
