import { StageUpdate } from "@/types/project";
import { StageBadge } from "@/components/stage-badge";

export function StageDetail({ updates }: { updates: StageUpdate[] }) {
  const grouped = updates.reduce<Record<string, StageUpdate[]>>((acc, update) => {
    acc[update.stage] = acc[update.stage] ?? [];
    acc[update.stage].push(update);
    return acc;
  }, {});

  return (
    <section className="space-y-6">
      {Object.entries(grouped).map(([stage, items]) => (
        <div key={stage} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <StageBadge stage={stage as StageUpdate["stage"]} />
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{stage} stage</h3>
                <p className="text-sm text-slate-500">SLA timers and automation triggers for {stage.toLowerCase()} stage.</p>
              </div>
            </div>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">
              Manage template
            </button>
          </header>
          <ul className="mt-4 space-y-4">
            {items.map((item) => (
              <li key={item.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                  <span className="text-xs uppercase text-slate-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {!updates.length && <p className="text-sm text-slate-500">No stage updates yet.</p>}
    </section>
  );
}
