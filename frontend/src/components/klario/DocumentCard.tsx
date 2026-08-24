import { Link } from "@tanstack/react-router";
import { CalendarClock } from "lucide-react";
import { CATEGORY_ICON, formatDate, relativeDeadline, deadlineBucket } from "@/lib/format";
import { CATEGORY_LABEL } from "@/lib/mock-data";
import type { KlarioDocument } from "@/lib/types";
import { DocumentStatusBadge } from "./DocumentStatusBadge";
import { cn } from "@/lib/utils";

export function DocumentCard({
  document,
  compact,
}: {
  document: KlarioDocument;
  compact?: boolean;
}) {
  const Icon = CATEGORY_ICON[document.category];
  const bucket = document.deadline ? deadlineBucket(document.deadline) : null;

  return (
    <Link
      to="/documents/$documentId"
      params={{ documentId: document.id }}
      className="group block border border-border bg-card p-4 shadow-card transition-colors hover:border-primary/40 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-5"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-border bg-surface-strong text-primary"
        >
          <Icon className="size-4.5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="label-caps text-ink-soft">{CATEGORY_LABEL[document.category]}</span>
            <span aria-hidden>·</span>
            <span className="truncate">{document.sender}</span>
          </div>

          <h3 className="mt-1.5 font-serif text-base leading-snug text-ink group-hover:text-primary sm:text-lg">
            {document.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <DocumentStatusBadge status={document.status} />
            <span className="text-xs text-muted-foreground">
              Received {formatDate(document.receivedAt)}
            </span>
          </div>

          {document.deadline && !compact ? (
            <p
              className={cn(
                "mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-xs",
                bucket === "overdue" && "text-destructive",
                bucket === "soon" && "text-warning",
                bucket === "upcoming" && "text-ink-soft",
              )}
            >
              <CalendarClock aria-hidden className="size-3.5" />
              Deadline {formatDate(document.deadline)} — {relativeDeadline(document.deadline)}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
