"use client";

import { tenantMetrics } from "@/data/metrics";
import { useTenantData } from "@/lib/use-tenant-data";

const kpiCards = [
  { id: "kpi-1", label: "Active projects", key: "activeProjects" },
  { id: "kpi-2", label: "Avg cycle time (days)", key: "averageCycleTimeDays" },
  { id: "kpi-3", label: "SLA health", key: "slaHealth", format: (value: number) => `${Math.round(value * 100)}%` },
  { id: "kpi-4", label: "Invites this week", key: "invitesSentThisWeek" },
  { id: "kpi-5", label: "Approvals completed", key: "approvalsCompleted" },
  { id: "kpi-6", label: "Upcoming deadlines", key: "upcomingDeadlines" }
] as const;

export default function ReportsPage() {
  const { tenant } = useTenantData();
  const metrics = tenantMetrics[tenant.id as keyof typeof tenantMetrics];

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Operational reports</h2>
        <p className="text-sm text-slate-600">
          Track engagement, SLA adherence, and growth metrics across tenants. Export data for deeper analysis.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {kpiCards.map((card) => (
          <article key={card.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-400">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">
              {typeof card.format === "function"
                ? card.format(metrics[card.key as keyof typeof metrics] as number)
                : metrics[card.key as keyof typeof metrics]}
            </p>
          </article>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Engagement trends</h3>
        <p className="mt-2 text-sm text-slate-600">
          Integrate Firebase Analytics and PostHog to visualize daily active users, referral sources, and notification CTR.
        </p>
        <div className="mt-6 h-56 rounded-2xl bg-gradient-to-r from-brand-100 via-white to-brand-100"></div>
      </div>
    </section>
  );
}
