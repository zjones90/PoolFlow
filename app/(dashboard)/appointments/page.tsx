"use client";

import { appointments } from "@/data/appointments";
import { useTenantData } from "@/lib/use-tenant-data";

export default function AppointmentsPage() {
  const { tenantProjects } = useTenantData();
  const tenantAppointments = tenantProjects.flatMap((project) =>
    (appointments[project.id] ?? []).map((appointment) => ({ ...appointment, project }))
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Appointments</h2>
        <p className="text-sm text-slate-600">
          Manage crew schedules, homeowner walkthroughs, and inspections with Google Calendar sync.
        </p>
      </header>
      <div className="grid gap-4">
        {tenantAppointments.map((appointment) => (
          <article key={appointment.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">{appointment.title}</p>
            <p className="text-xs text-slate-500">Project: {appointment.project.name}</p>
            <p className="mt-2 text-sm text-slate-600">
              {new Date(appointment.start).toLocaleString()} – {new Date(appointment.end).toLocaleTimeString()}
            </p>
            <p className="mt-1 text-xs text-slate-500">Location: {appointment.location}</p>
            {appointment.description && <p className="mt-2 text-sm text-slate-600">{appointment.description}</p>}
            <div className="mt-4 flex gap-2">
              <button className="rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white">Send reminder</button>
              <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">
                Reschedule
              </button>
            </div>
          </article>
        ))}
        {!tenantAppointments.length && <p className="text-sm text-slate-500">No appointments scheduled.</p>}
      </div>
    </section>
  );
}
