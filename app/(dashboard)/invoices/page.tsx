"use client";

import { invoices } from "@/data/invoices";
import { useTenantData } from "@/lib/use-tenant-data";

export default function InvoicesPage() {
  const { tenantProjects } = useTenantData();
  const tenantInvoices = tenantProjects.flatMap((project) =>
    (invoices[project.id] ?? []).map((invoice) => ({ ...invoice, project }))
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Invoices & payments</h2>
        <p className="text-sm text-slate-600">
          Stripe hosted invoices with automated reminders, card-on-file, and lien waiver tracking.
        </p>
      </header>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3">Invoice</th>
              <th className="px-6 py-3">Project</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Due</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tenantInvoices.map((invoice) => (
              <tr key={invoice.id}>
                <td className="px-6 py-3 font-medium text-slate-800">{invoice.name}</td>
                <td className="px-6 py-3 text-slate-600">{invoice.project.name}</td>
                <td className="px-6 py-3 text-slate-600">
                  {invoice.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                </td>
                <td className="px-6 py-3 text-slate-600">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                <td className="px-6 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      invoice.status === "paid"
                        ? "bg-emerald-100 text-emerald-600"
                        : invoice.status === "due"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {invoice.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-3 text-right">
                  <a href={invoice.payUrl} className="text-xs font-semibold text-brand-600">
                    View
                  </a>
                </td>
              </tr>
            ))}
            {!tenantInvoices.length && (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-slate-500">
                  No invoices yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
