export type ProjectStage =
  | "Sales"
  | "Design"
  | "Permit"
  | "Build"
  | "Startup";

export interface StageUpdate {
  id: string;
  stage: ProjectStage;
  title: string;
  description: string;
  media?: { type: "image" | "video"; url: string }[];
  createdAt: string;
  author: string;
  actions?: { label: string; url?: string }[];
}

export interface TaskChecklistItem {
  id: string;
  name: string;
  completed: boolean;
  dueDate?: string;
  owner: string;
}

export interface AppointmentItem {
  id: string;
  title: string;
  start: string;
  end: string;
  location: string;
  description?: string;
}

export interface InvoiceItem {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: "draft" | "due" | "paid";
  payUrl: string;
}

export interface MessageThread {
  id: string;
  channel: "sms" | "email" | "in-app";
  subject: string;
  participants: string[];
  messages: {
    id: string;
    sender: string;
    body: string;
    sentAt: string;
  }[];
}
