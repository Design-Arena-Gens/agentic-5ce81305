export type UUID = string;

export interface Client {
  id: UUID;
  name: string;
  accountManager: string;
  industry?: string;
  billingEmail?: string;
}

export interface SOW {
  id: UUID;
  clientId: UUID;
  projectId?: UUID;
  title: string;
  startDate: string; // ISO
  endDate: string; // ISO
  totalValue: number; // contracted value
  currency: string;
  billingModel: "T&M" | "Fixed" | "Retainer";
}

export interface Project {
  id: UUID;
  clientId: UUID;
  name: string;
  status: "Planned" | "Active" | "On Hold" | "Completed";
  startDate: string;
  endDate?: string;
  pm: string;
  rateCardUSDPerHour: number; // blended
}

export interface ChangeRequest {
  id: UUID;
  projectId: UUID;
  title: string;
  status: "Proposed" | "Approved" | "Rejected" | "Delivered";
  estimateHours: number;
  priceUSD: number;
}

export interface TimesheetEntry {
  id: UUID;
  projectId: UUID;
  user: string;
  date: string; // ISO date
  hours: number;
  costRateUSDPerHour: number;
}

export interface Invoice {
  id: UUID;
  clientId: UUID;
  projectId?: UUID;
  sowId?: UUID;
  issueDate: string;
  dueDate: string;
  amountUSD: number;
  status: "Draft" | "Sent" | "Paid" | "Overdue";
}

export interface Reminder {
  id: UUID;
  type: "InvoiceDue" | "ProjectEnd" | "CRPending";
  date: string; // ISO
  title: string;
  relatedId?: UUID;
}
