import { MessageThread } from "@/types/project";

export const messageThreads: Record<string, MessageThread[]> = {
  "proj-101": [
    {
      id: "thread-1",
      channel: "in-app",
      subject: "Shotcrete schedule",
      participants: ["Morgan Lee", "Miguel Sanchez"],
      messages: [
        {
          id: "msg-1",
          sender: "Morgan Lee",
          body: "Shotcrete crew is available next Friday at 7am. Works for you?",
          sentAt: "2024-04-03T17:45:00Z"
        },
        {
          id: "msg-2",
          sender: "Miguel Sanchez",
          body: "Yes, let's go with that. I'll clear the driveway for access.",
          sentAt: "2024-04-03T18:02:00Z"
        }
      ]
    }
  ],
  "proj-202": [
    {
      id: "thread-2",
      channel: "email",
      subject: "Concept render feedback",
      participants: ["Sydney Roy", "Dylan Lee"],
      messages: [
        {
          id: "msg-3",
          sender: "Sydney Roy",
          body: "Let me know if the raised spa height works or if you'd like adjustments.",
          sentAt: "2024-04-02T19:15:00Z"
        }
      ]
    }
  ],
  "proj-303": []
};
