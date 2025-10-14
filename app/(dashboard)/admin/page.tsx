"use client";

import { tenants } from "@/data/tenants";
import { useTenantData } from "@/lib/use-tenant-data";

const roles = [
  { id: "role-1", name: "Project Manager", permissions: ["projects.read", "projects.update", "invoices.create"] },
  { id: "role-2", name: "Homeowner", permissions: ["projects.read", "files.read", "invoices.pay"] },
  { id: "role-3", name: "Sales Rep", permissions: ["leads.create", "projects.read"] }
];

export default function AdminPage() {
  const { tenant } = useTenantData();
  const tenantConfig = tenants.find((t) => t.id === tenant.id)!;

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Tenant administration</h2>
        <p className="text-sm text-slate-600">
          Configure branding, quiet hours, role-based access, and communication channels for {tenantConfig.name}.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Branding</h3>
          <p className="mt-2 text-sm text-slate-600">Domain: {tenantConfig.domain}</p>
          <p className="text-sm text-slate-600">Primary contact: {tenantConfig.contact.email}</p>
          <button className="mt-4 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white">
            Update branding
          </button>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Roles & permissions</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-600">
            {roles.map((role) => (
              <li key={role.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                <p className="font-semibold text-slate-800">{role.name}</p>
                <p className="text-xs text-slate-500">{role.permissions.join(", ")}</p>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Communication channels</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Twilio SMS: {tenantConfig.contact.phone}</li>
            <li>SendGrid email: {tenantConfig.contact.email}</li>
            <li>Push provider: Firebase Cloud Messaging</li>
          </ul>
          <button className="mt-4 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">
            Manage profiles
          </button>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Automations</h3>
          <p className="mt-2 text-sm text-slate-600">
            Firestore triggers power notifications, SLA timers, and stage progression rollups.
          </p>
          <button className="mt-4 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white">
            Configure automations
          </button>
        </article>
      </div>
    </section>
  );
}
