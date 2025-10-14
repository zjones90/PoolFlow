import { InvoiceItem } from "@/types/project";

export const invoices: Record<string, InvoiceItem[]> = {
  "proj-101": [
    { id: "inv-1", name: "Construction draw #2", amount: 22500, dueDate: "2024-04-15", status: "due", payUrl: "https://stripe.test/pay/1" },
    { id: "inv-2", name: "Equipment allowance", amount: 8500, dueDate: "2024-05-01", status: "draft", payUrl: "https://stripe.test/pay/2" }
  ],
  "proj-202": [
    { id: "inv-3", name: "Design retainer", amount: 2500, dueDate: "2024-03-15", status: "paid", payUrl: "https://stripe.test/pay/3" }
  ],
  "proj-303": []
};
