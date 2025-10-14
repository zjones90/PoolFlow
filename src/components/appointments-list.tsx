import { AppointmentItem } from "@/types/project";
import { MapPinIcon, VideoCameraIcon } from "@heroicons/react/24/outline";

export function AppointmentsList({ appointments }: { appointments: AppointmentItem[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Appointments</h3>
      <p className="text-sm text-slate-500">Tenant-managed calendar with sync to Google Calendar and push reminders.</p>
      <ul className="mt-4 space-y-3">
        {appointments.map((appointment) => (
          <li key={appointment.id} className="rounded-2xl border border-slate-200 px-4 py-3">
            <p className="text-sm font-semibold text-slate-800">{appointment.title}</p>
            <p className="text-xs text-slate-500">
              {new Date(appointment.start).toLocaleString()} – {new Date(appointment.end).toLocaleTimeString()}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-600">
              {appointment.location.includes("Meet") ? (
                <VideoCameraIcon className="h-4 w-4" />
              ) : (
                <MapPinIcon className="h-4 w-4" />
              )}
              {appointment.location}
            </p>
            {appointment.description && <p className="mt-2 text-xs text-slate-500">{appointment.description}</p>}
          </li>
        ))}
        {!appointments.length && <p className="text-sm text-slate-500">No appointments scheduled.</p>}
      </ul>
    </section>
  );
}
