import { Link } from "@tanstack/react-router";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { formatDate, relativeDeadline, deadlineBucket } from "@/lib/format";
import type { ActionItem } from "@/lib/types";
import { PriorityTag } from "./DocumentStatusBadge";
import { cn } from "@/lib/utils";

export function ActionCard({
  action,
  onToggle,
}: {
  action: ActionItem;
  onToggle: (id: string, completed: boolean) => void;
}) {
  const bucket = deadlineBucket(action.dueDate);

  return (
    <div className="flex items-start gap-4 border border-border bg-card p-4 shadow-card">
      <Checkbox
        id={`action-${action.id}`}
        checked={action.completed}
        onCheckedChange={(v) => onToggle(action.id, v === true)}
        className="mt-1"
        aria-label={`Mark "${action.title}" as ${action.completed ? "not done" : "done"}`}
      />

      <div className="min-w-0 flex-1">
        <label
          htmlFor={`action-${action.id}`}
          className={cn(
            "block cursor-pointer font-serif text-base text-ink",
            action.completed && "text-muted-foreground line-through",
          )}
        >
          {action.title}
        </label>
        <p className="mt-1 text-sm text-muted-foreground">{action.documentTitle}</p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            className={cn(
              "text-xs",
              action.completed
                ? "text-muted-foreground"
                : bucket === "overdue"
                  ? "text-destructive"
                  : bucket === "soon"
                    ? "text-warning"
                    : "text-ink-soft",
            )}
          >
            Due {formatDate(action.dueDate)}
            {!action.completed ? ` · ${relativeDeadline(action.dueDate)}` : ""}
          </span>
          <PriorityTag priority={action.priority} />
        </div>
      </div>

      <Button asChild variant="outline" size="sm" className="hidden shrink-0 sm:inline-flex">
        <Link to="/documents/$documentId" params={{ documentId: action.documentId }}>
          Open document
        </Link>
      </Button>
    </div>
  );
}
