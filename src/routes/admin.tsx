import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";
import { accountQuery } from "@/lib/queries";
import { useLocale } from "@/lib/i18n";

function AdminApp() {
  const { pick } = useLocale();
  const account = useQuery(accountQuery());

  if (account.isLoading) return <p>{pick("جارٍ تحميل الحساب…", "Loading account…")}</p>;
  if (account.isError || !account.data) return <p role="alert">{pick("تعذر تحميل الحساب.", "Could not load account.")}</p>;

  return (
    <DashboardShell account={account.data}>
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
