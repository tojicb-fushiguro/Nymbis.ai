// Mock data for NYMBIS AI — home service contractors in DFW

export interface Metric {
  id: string;
  title: string;
  value: string | number;
  trend: string;
  description: string;
}

export interface Agent {
  id: string;
  name: string;
  status: "Active" | "Draft" | "Paused";
  phone: string;
  role: string;
  callsHandled: number;
}

export interface Conversation {
  id: string;
  date: string;
  customer: string;
  intent: string;
  status: "Booked" | "Follow-up" | "Resolved";
  duration: string;
}

export const MOCK_METRICS: Metric[] = [
  {
    id: "calls-handled",
    title: "Calls Handled",
    value: 342,
    trend: "+18%",
    description: "Total AI-answered calls this month",
  },
  {
    id: "appointments-booked",
    title: "Appointments Booked",
    value: 28,
    trend: "+12%",
    description: "Jobs scheduled via AI this month",
  },
  {
    id: "hours-saved",
    title: "Hours Saved",
    value: 45,
    trend: "+9%",
    description: "Estimated staff hours freed this month",
  },
  {
    id: "revenue-captured",
    title: "Est. Revenue Captured",
    value: "$14,200",
    trend: "+22%",
    description: "Revenue from AI-booked jobs this month",
  },
];

export const MOCK_AGENTS: Agent[] = [
  {
    id: "agent-1",
    name: "Dispatch Dan",
    status: "Active",
    phone: "(214) 555-0199",
    role: "HVAC Scheduling",
    callsHandled: 187,
  },
  {
    id: "agent-2",
    name: "Penny the Plumber",
    status: "Active",
    phone: "(817) 555-0143",
    role: "Plumbing Dispatch",
    callsHandled: 94,
  },
  {
    id: "agent-3",
    name: "Ellie Electric",
    status: "Paused",
    phone: "(972) 555-0167",
    role: "Electrical Quote",
    callsHandled: 61,
  },
  {
    id: "agent-4",
    name: "Roofie McRoof",
    status: "Draft",
    phone: "(469) 555-0222",
    role: "Roofing Intake",
    callsHandled: 0,
  },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-101",
    date: "2026-04-22",
    customer: "John Smith",
    intent: "Emergency AC Repair",
    status: "Booked",
    duration: "3m 12s",
  },
  {
    id: "conv-102",
    date: "2026-04-21",
    customer: "Sarah Jenkins",
    intent: "Plumbing Quote Request",
    status: "Follow-up",
    duration: "2m 45s",
  },
  {
    id: "conv-103",
    date: "2026-04-21",
    customer: "Mike Torres",
    intent: "HVAC Maintenance Scheduling",
    status: "Booked",
    duration: "4m 01s",
  },
  {
    id: "conv-104",
    date: "2026-04-20",
    customer: "Linda Nguyen",
    intent: "Electrical Panel Inspection",
    status: "Resolved",
    duration: "1m 58s",
  },
  {
    id: "conv-105",
    date: "2026-04-20",
    customer: "Carlos Reyes",
    intent: "Roof Damage Assessment",
    status: "Follow-up",
    duration: "5m 30s",
  },
];
