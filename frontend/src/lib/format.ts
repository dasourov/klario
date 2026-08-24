import type { CategoryId, DocumentStatus, Priority } from "@/lib/types";
import {
  Landmark,
  Stamp,
  GraduationCap,
  Home,
  ShieldPlus,
  Wallet,
  Briefcase,
  Receipt,
  Wifi,
  FileText,
  type LucideIcon,
} from "lucide-react";

export const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  government: Landmark,
  immigration: Stamp,
  education: GraduationCap,
  housing: Home,
  insurance: ShieldPlus,
  banking: Wallet,
  employment: Briefcase,
  tax: Receipt,
  telecom: Wifi,
  other: FileText,
};

export const STATUS_LABEL: Record<DocumentStatus, string> = {
  action_required: "Action required",
  waiting: "Waiting for response",
  completed: "Completed",
  informational: "For your records",
};

export const PRIORITY_LABEL: Record<Priority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

export function formatDate(iso: string, opts?: { short?: boolean }) {
  const date = parseDate(iso);
  const month = MONTHS[date.getMonth()] ?? "";
  return opts?.short
    ? `${date.getDate()} ${month.slice(0, 3)}`
    : `${date.getDate()} ${month} ${date.getFullYear()}`;
}

/** "today" is pinned so the mock data always reads sensibly. */
export const TODAY = parseDate("2026-08-12");

export function daysUntil(iso: string) {
  const diff = parseDate(iso).getTime() - TODAY.getTime();
  return Math.round(diff / 86_400_000);
}

export function relativeDeadline(iso: string) {
  const d = daysUntil(iso);
  if (d < 0) return `${Math.abs(d)} ${Math.abs(d) === 1 ? "day" : "days"} overdue`;
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `In ${d} days`;
}

export type DeadlineBucket = "overdue" | "soon" | "upcoming";

export function deadlineBucket(iso: string): DeadlineBucket {
  const d = daysUntil(iso);
  if (d < 0) return "overdue";
  if (d <= 10) return "soon";
  return "upcoming";
}
