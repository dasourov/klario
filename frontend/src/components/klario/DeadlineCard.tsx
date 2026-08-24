import { Link } from "@tanstack/react-router";
import { deadlineBucket, formatDate, relativeDeadline, parseDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const MONTH_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

export function DeadlineCard({
  date,
  title,
  description,
  documentId,
}: {
  date: string;
  title: string;
  description: string;
  documentId?: string;
}) {
  const d = parseDate(date);
  const bucket = deadlineBucket(date);

  const body = (
    <div className="flex items-stretch gap-4 border border-border bg-card p-4 shadow-card transition-colors hover:border-primary/40">
      <div
        className={cn(
          "flex w-16 shrink-0 flex-col items-center justify-center border-r border-border pr-4",
          bucket === "overdue" && "text-destructive",
          bucket === "soon" && "text-warning",
          bucket === "upcoming" && "text-primary",
        )}
      >
        <span className="font-serif text-2xl leading-none">{d.getDate()}</span>
        <span className="label-caps mt-1">{MONTH_SHORT[d.getMonth()]}</span>
      </div>
      <div className="min-w-0">
        <h3 className="font-serif text-base text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <p
          className={cn(
            "mt-2 text-xs",
            bucket === "overdue" ? "text-destructive" : "text-ink-soft",
          )}
        >
          {formatDate(date)} · {relativeDeadline(date)}
        </p>
      </div>
    </div>
  );

  if (!documentId) return body;
  return (
    <Link to="/documents/$documentId" params={{ documentId }} className="block">
      {body}
    </Link>
  );
}
