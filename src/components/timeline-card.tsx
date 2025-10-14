import { StageUpdate } from "@/types/project";
import { CalendarDaysIcon, PlayCircleIcon } from "@heroicons/react/24/outline";

export function TimelineCard({ updates }: { updates: StageUpdate[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Stage updates</h3>
          <p className="text-sm text-slate-500">Automated recap of inspections, media uploads, and approvals.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-600">
          <PlayCircleIcon className="h-4 w-4" /> Replay timeline
        </button>
      </header>
      <ol className="mt-6 space-y-6">
        {updates.map((update) => (
          <li key={update.id} className="flex gap-4">
            <div className="mt-1 h-10 w-10 flex-shrink-0 rounded-full bg-brand-100 text-brand-600">
              <CalendarDaysIcon className="m-2 h-6 w-6" />
            </div>
            <div className="flex-1 rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">{update.title}</p>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {new Date(update.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{update.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {update.actions?.map((action) => (
                  <a
                    key={action.label}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                    href={action.url}
                  >
                    {action.label}
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
        {!updates.length && <p className="text-sm text-slate-500">No updates yet. Workflow automations will appear here.</p>}
      </ol>
    </section>
  );
}
