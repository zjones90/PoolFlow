import { InvoiceItem } from "@/types/project";
import { CurrencyDollarIcon } from "@heroicons/react/24/outline";

export function InvoiceList({ invoices }: { invoices: InvoiceItem[] }) {
  const statusStyles: Record<InvoiceItem["status"], string> = {
    draft: "bg-slate-100 text-slate-600",
    due: "bg-amber-100 text-amber-600",
    paid: "bg-emerald-100 text-emerald-600"
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Invoices</h3>
      <p className="text-sm text-slate-500">Stripe powered payment requests with automated reminders.</p>
      <ul className="mt-4 space-y-3">
        {invoices.map((invoice) => (
          <li key={invoice.id} className="rounded-2xl border border-slate-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800">{invoice.name}</p>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[invoice.status]}`}>
                {invoice.status.toUpperCase()}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Due {new Date(invoice.dueDate).toLocaleDateString()}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
              <CurrencyDollarIcon className="h-5 w-5" />
              {invoice.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </p>
            <a href={invoice.payUrl} className="mt-3 inline-flex text-xs font-semibold text-brand-600">
              Pay now
            </a>
          </li>
        ))}
        {!invoices.length && <p className="text-sm text-slate-500">No invoices outstanding.</p>}
      </ul>
    </section>
  );
}
