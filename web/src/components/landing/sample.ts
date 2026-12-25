import type { Status } from "@/lib/types";

/** The projects in the pictures on the landing page. */
export const sample: {
  name: string;
  lead: string;
  status: Status;
  done: number;
  total: number;
  due: string;
  late?: boolean;
}[] = [
  {
    name: "New booking page",
    lead: "Noor Hadad",
    status: "active",
    done: 4,
    total: 5,
    due: "Was due 3 Apr",
    late: true,
  },
  { name: "Move to the new office", lead: "Ada Winter", status: "active", done: 4, total: 6, due: "Due 14 Apr" },
  { name: "Spring catalogue", lead: "Jonas Berg", status: "active", done: 4, total: 5, due: "Due 28 Apr" },
  { name: "Hire a second designer", lead: "Ada Winter", status: "planned", done: 1, total: 3, due: "Due 30 May" },
];
