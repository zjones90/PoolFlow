import { AppointmentItem } from "@/types/project";

export const appointments: Record<string, AppointmentItem[]> = {
  "proj-101": [
    {
      id: "appt-1",
      title: "Pre-shotcrete walkthrough",
      start: "2024-04-10T15:00:00Z",
      end: "2024-04-10T16:00:00Z",
      location: "On site",
      description: "Review plumbing and lighting layout prior to shotcrete"
    }
  ],
  "proj-202": [
    {
      id: "appt-2",
      title: "Design review call",
      start: "2024-04-05T20:00:00Z",
      end: "2024-04-05T20:30:00Z",
      location: "Google Meet",
      description: "Walkthrough of latest 3D concept"
    }
  ],
  "proj-303": []
};
