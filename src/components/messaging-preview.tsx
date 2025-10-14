import { MessageThread } from "@/types/project";
import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";

export function MessagingPreview({ threads }: { threads: MessageThread[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Messaging</h3>
          <p className="text-sm text-slate-500">Unified inbox across SMS, email, and in-app chat.</p>
        </div>
        <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">Compose</button>
      </header>
      <ul className="mt-4 space-y-3">
        {threads.map((thread) => (
          <li key={thread.id} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3">
            <div className="mt-1 h-8 w-8 flex-shrink-0 rounded-full bg-brand-100 text-brand-600">
              <ChatBubbleOvalLeftEllipsisIcon className="m-1.5 h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-800">{thread.subject}</p>
                <span className="text-xs uppercase text-slate-400">{thread.channel}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">Participants: {thread.participants.join(", ")}</p>
              <p className="mt-2 text-sm text-slate-600">
                {thread.messages.at(-1)?.sender}: {thread.messages.at(-1)?.body}
              </p>
            </div>
          </li>
        ))}
        {!threads.length && <p className="text-sm text-slate-500">No threads yet. Automations create threads when updates send.</p>}
      </ul>
    </section>
  );
}
