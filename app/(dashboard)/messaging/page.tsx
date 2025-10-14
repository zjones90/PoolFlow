"use client";

import { messageThreads } from "@/data/messages";
import { useTenantData } from "@/lib/use-tenant-data";

export default function MessagingPage() {
  const { tenantProjects } = useTenantData();
  const tenantThreads = tenantProjects.flatMap((project) =>
    (messageThreads[project.id] ?? []).map((thread) => ({ ...thread, project }))
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Messaging center</h2>
        <p className="text-sm text-slate-600">
          Monitor conversations across SMS, email, and in-app chat with automation responses and SLA timers.
        </p>
      </header>
      <div className="grid gap-4">
        {tenantThreads.map((thread) => (
          <article key={thread.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{thread.subject}</p>
                <p className="text-xs text-slate-500">Project: {thread.project.name}</p>
              </div>
              <span className="text-xs uppercase text-slate-400">{thread.channel}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Latest from {thread.messages.at(-1)?.sender}: {thread.messages.at(-1)?.body}
            </p>
            <button className="mt-4 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white">Open thread</button>
          </article>
        ))}
        {!tenantThreads.length && <p className="text-sm text-slate-500">No messaging threads yet.</p>}
      </div>
    </section>
  );
}
