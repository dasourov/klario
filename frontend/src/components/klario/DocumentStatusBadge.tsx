import { cn } from "@/lib/utils";
import { STATUS_LABEL, PRIORITY_LABEL } from "@/lib/format";
import type { DocumentStatus, Priority } from "@/lib/types";

const STATUS_STYLES: Record<DocumentStatus, string> = {
  action_required: "border-destructive/30 bg-destructive/8 text-destructive",
  waiting: "border-warning/35 bg-warning/10 text-warning",
  completed: "border-success/30 bg-success/10 text-success",
  informational: "border-border bg-surface-strong text-ink-soft",
};

export function DocumentStatusBadge({
  status,
  className,
}: {
  status: DocumentStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-medium",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}

const PRIORITY_STYLES: Record<Priority, string> = {
  high: "text-destructive",
  medium: "text-warning",
  low: "text-ink-soft",
};

export function PriorityTag({ priority }: { priority: Priority }) {
  return (
    <span className={cn("label-caps", PRIORITY_STYLES[priority])}>
      {PRIORITY_LABEL[priority]} priority
    </span>
  );
}
