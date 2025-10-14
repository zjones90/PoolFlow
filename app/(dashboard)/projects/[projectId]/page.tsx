import Link from "next/link";
import { stageUpdates } from "@/data/stage-updates";
import { stageTasks } from "@/data/tasks";
import { messageThreads } from "@/data/messages";
import { appointments } from "@/data/appointments";
import { invoices } from "@/data/invoices";
import { TimelineCard } from "@/components/timeline-card";
import { TaskChecklist } from "@/components/task-checklist";
import { MessagingPreview } from "@/components/messaging-preview";
import { AppointmentsList } from "@/components/appointments-list";
import { InvoiceList } from "@/components/invoice-list";

export default function ProjectOverview({ params }: { params: { projectId: string } }) {
  const updates = stageUpdates[params.projectId] ?? [];
  const tasks = stageTasks[params.projectId] ?? [];
  const threads = messageThreads[params.projectId] ?? [];
  const projectAppointments = appointments[params.projectId] ?? [];
  const projectInvoices = invoices[params.projectId] ?? [];

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-brand-200 bg-brand-50 px-6 py-4 text-sm text-brand-700">
          <p>
            Stage automations summarize here. Visit the <Link className="font-semibold underline" href={`/(dashboard)/projects/${params.projectId}/stage`}>
              stage detail view
            </Link> to manage templates, SLAs, and notifications.
          </p>
        </div>
        <TimelineCard updates={updates} />
        <TaskChecklist items={tasks} />
        <MessagingPreview threads={threads} />
      </div>
      <div className="space-y-6">
        <AppointmentsList appointments={projectAppointments} />
        <InvoiceList invoices={projectInvoices} />
      </div>
    </div>
  );
}
