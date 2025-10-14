import { TaskChecklistItem } from "@/types/project";

export const stageTasks: Record<string, TaskChecklistItem[]> = {
  "proj-101": [
    { id: "task-1", name: "Utility locates", completed: true, owner: "Ops", dueDate: "2024-03-25" },
    { id: "task-2", name: "Excavation", completed: true, owner: "Build", dueDate: "2024-03-29" },
    { id: "task-3", name: "Rebar", completed: true, owner: "Steel Crew", dueDate: "2024-04-02" },
    { id: "task-4", name: "Shotcrete", completed: false, owner: "Shotcrete", dueDate: "2024-04-12" }
  ],
  "proj-202": [
    { id: "task-5", name: "Initial survey", completed: true, owner: "Design", dueDate: "2024-03-20" },
    { id: "task-6", name: "Concept render", completed: false, owner: "Design", dueDate: "2024-04-05" },
    { id: "task-7", name: "HOA submission", completed: false, owner: "PM", dueDate: "2024-04-15" }
  ],
  "proj-303": [
    { id: "task-8", name: "Engineering review", completed: true, owner: "Engineering", dueDate: "2024-03-21" },
    { id: "task-9", name: "Permit upload", completed: false, owner: "Permitting", dueDate: "2024-04-10" }
  ]
};
