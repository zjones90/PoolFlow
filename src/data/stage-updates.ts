import { StageUpdate } from "@/types/project";

export const stageUpdates: Record<string, StageUpdate[]> = {
  "proj-101": [
    {
      id: "update-1",
      stage: "Build",
      title: "Rebar inspection passed",
      description: "City inspector cleared rebar layout and electrical bonding.",
      createdAt: "2024-04-03T16:15:00Z",
      author: "Morgan Lee",
      actions: [{ label: "View inspection report", url: "https://example.com/report.pdf" }]
    },
    {
      id: "update-2",
      stage: "Build",
      title: "Plumbing pressure test",
      description: "24hr pressure test completed with no variance detected.",
      createdAt: "2024-04-01T20:20:00Z",
      author: "Field Ops Bot"
    }
  ],
  "proj-202": [
    {
      id: "update-3",
      stage: "Design",
      title: "3D concept delivered",
      description: "Review the immersive render and provide any feedback within 3 business days.",
      createdAt: "2024-04-02T18:00:00Z",
      author: "Sydney Roy",
      actions: [{ label: "View render", url: "https://example.com/render" }]
    }
  ],
  "proj-303": [
    {
      id: "update-4",
      stage: "Permit",
      title: "Structural engineer stamps uploaded",
      description: "Signed plans available for review and automated delivery to the city portal.",
      createdAt: "2024-03-29T15:45:00Z",
      author: "Jordan Blake"
    }
  ]
};
