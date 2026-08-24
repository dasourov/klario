import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/klario/PageHeader";
import { DeadlineCard } from "@/components/klario/DeadlineCard";
import { EmptyState } from "@/components/klario/EmptyState";
import { actionsApi } from "@/services/api";
import { parseDate, TODAY, daysUntil } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — Klario" },
      {
        name: "description",
        content: "Deadlines automatically extracted from your German letters, on one calendar.",
      },
      { property: "og:title", content: "Calendar — Klario" },
      {
        property: "og:description",
        content: "See every appointment and deadline Klario found in your documents.",
      },
    ],
  }),
  component: CalendarPage,
});

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function CalendarPage() {
  const { data, isLoading } = useQuery({ queryKey: ["actions"], queryFn: () => actionsApi.list() });
  const upcoming = (data ?? []).filter((a) => !a.completed);

  const year = TODAY.getFullYear();
  const month = TODAY.getMonth();
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const deadlinesByDay = new Map<number, number>();
  upcoming.forEach((a) => {
    const d = parseDate(a.dueDate);
    if (d.getMonth() === month && d.getFullYear() === year) {
      deadlinesByDay.set(d.getDate(), (deadlinesByDay.get(d.getDate()) ?? 0) + 1);
    }
  });

  return (
    <div>
      <PageHeader
        eyebrow="August 2026"
        title="Calendar"
        description="Every appointment and deadline Klario extracted from your documents."
      />

      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <section className="h-fit border border-border bg-card p-5 shadow-card">
          <h2 className="mb-4 font-serif text-lg text-ink">August 2026</h2>
          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((w) => (
              <div key={w} className="label-caps py-1 text-ink-soft">
                {w}
              </div>
            ))}
            {cells.map((day, i) => {
              const count = day ? (deadlinesByDay.get(day) ?? 0) : 0;
              const isToday = day === TODAY.getDate();
              return (
                <div
                  key={i}
                  className={cn(
                    "flex aspect-square flex-col items-center justify-center border text-sm",
                    day ? "border-border bg-card text-ink" : "border-transparent",
                    isToday && "border-primary bg-accent/50 font-medium text-primary",
                  )}
                >
                  {day ?? ""}
                  {count > 0 ? (
                    <span aria-hidden className="mt-1 size-1.5 rounded-full bg-destructive" />
                  ) : null}
                </div>
              );
            })}
          </div>
          <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
            Dots mark days with an extracted deadline.
          </p>
        </section>

        <section>
          <h2 className="mb-4 font-serif text-xl text-ink">Upcoming deadlines</h2>
          {isLoading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-24 rounded-none" />
              ))}
            </div>
          ) : upcoming.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="size-7" />}
              title="No deadlines ahead"
              description="Klario will add dates here as soon as it finds them in your letters."
            />
          ) : (
            <div className="space-y-3">
              {upcoming.map((a) => (
                <DeadlineCard
                  key={a.id}
                  date={a.dueDate}
                  title={a.documentTitle}
                  description={a.title}
                  documentId={a.documentId}
                />
              ))}
            </div>
          )}
          <p className="mt-6 text-xs text-muted-foreground">
            {upcoming.filter((a) => daysUntil(a.dueDate) >= 0).length} deadlines still ahead of you.
          </p>
        </section>
      </div>
    </div>
  );
}
