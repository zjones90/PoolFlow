import { TaskChecklistItem } from "@/types/project";
import { CheckCircleIcon, ClockIcon } from "@heroicons/react/24/outline";

export function TaskChecklist({ items }: { items: TaskChecklistItem[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Checklist</h3>
          <p className="text-sm text-slate-500">Standardized tasks rolled up from the tenant template.</p>
        </div>
        <p className="text-xs font-semibold uppercase text-slate-400">
          {items.filter((item) => item.completed).length}/{items.length} complete
        </p>
      </header>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm hover:border-brand-200"
          >
            {item.completed ? (
              <CheckCircleIcon className="mt-1 h-5 w-5 text-emerald-500" />
            ) : (
              <ClockIcon className="mt-1 h-5 w-5 text-amber-500" />
            )}
            <div className="flex-1">
              <p className="font-medium text-slate-800">{item.name}</p>
              <p className="text-xs text-slate-500">
                Owner: {item.owner} · Due {item.dueDate ? new Date(item.dueDate).toLocaleDateString() : "TBD"}
              </p>
            </div>
          </li>
        ))}
        {!items.length && <p className="text-sm text-slate-500">No checklist items yet for this stage.</p>}
      </ul>
    </section>
  );
}
