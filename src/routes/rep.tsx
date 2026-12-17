import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";
import { StatusBadge } from "@/components/ticket-badges";
import { accountQuery, repTicketsQuery } from "@/lib/queries";
import { useLocale } from "@/lib/i18n";

function RepresentativeApp() {
  const { pick } = useLocale();
  const account = useQuery(accountQuery());
  const tickets = useQuery(repTicketsQuery());

  if (account.isLoading) return <p>{pick("جارٍ تحميل الحساب…", "Loading account…")}</p>;
  if (account.isError || !account.data) return <p role="alert">{pick("تعذر تحميل الحساب.", "Could not load account.")}</p>;

  return (
    <DashboardShell account={account.data}>
      <p className="text-sm font-semibold text-muted-foreground">{pick("صندوق الدفعة", "Cohort inbox")}</p>
      <h1 className="mt-2 text-3xl font-semibold">{pick("المشكلات الواردة", "Incoming tickets")}</h1>
      {tickets.isLoading && <p className="mt-8 text-muted-foreground">{pick("جارٍ تحميل الصندوق…", "Loading inbox…")}</p>}
      {tickets.isError && <p className="mt-8 text-danger" role="alert">{pick("تعذر تحميل الصندوق.", "Could not load inbox.")}</p>}
      <div className="mt-8 grid gap-4">
        {tickets.data?.map((ticket) => (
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
