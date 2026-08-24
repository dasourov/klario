import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ListChecks } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/klario/PageHeader";
import { ActionCard } from "@/components/klario/ActionCard";
import { EmptyState } from "@/components/klario/EmptyState";
import { actionsApi } from "@/services/api";
import { deadlineBucket } from "@/lib/format";
import type { ActionItem } from "@/lib/types";

export const Route = createFileRoute("/actions")({
  head: () => ({
    meta: [
      { title: "Action Center — Klario" },
      {
        name: "description",
        content:
          "Everything German authorities, insurers and landlords expect from you, grouped by urgency.",
      },
      { property: "og:title", content: "Action Center — Klario" },
      {
        property: "og:description",
        content: "Overdue, due soon and upcoming tasks extracted from your documents.",
      },
    ],
  }),
  component: ActionCenter,
});

const GROUPS = [
  { id: "overdue", title: "Overdue", hint: "Handle these first" },
  { id: "soon", title: "Due soon", hint: "Within the next 10 days" },
  { id: "upcoming", title: "Upcoming", hint: "Further ahead" },
  { id: "completed", title: "Completed", hint: "Done and archived" },
] as const;

function ActionCenter() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["actions"],
    queryFn: () => actionsApi.list(),
  });

  const toggle = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      actionsApi.setCompleted(id, completed),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: ["actions"] });
      const previous = queryClient.getQueryData<ActionItem[]>(["actions"]);
      queryClient.setQueryData<ActionItem[]>(["actions"], (old) =>
        (old ?? []).map((a) => (a.id === id ? { ...a, completed } : a)),
      );
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      queryClient.setQueryData(["actions"], ctx?.previous);
      toast.error("We couldn't update that task");
    },
    onSuccess: (_d, v) => {
      toast.success(v.completed ? "Marked as done" : "Moved back to your list");
    },
  });

  const group = (id: (typeof GROUPS)[number]["id"]) => {
    const items = data ?? [];
    if (id === "completed") return items.filter((a) => a.completed);
    return items.filter((a) => !a.completed && deadlineBucket(a.dueDate) === id);
  };

  return (
    <div>
      <PageHeader
        eyebrow="What to do next"
        title="Action Center"
        description="Klario extracts required actions from every letter so no deadline slips past you."
      />

      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 rounded-none" />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          title="We couldn't load your actions"
          description="Please try again in a moment."
          action={
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          }
        />
      ) : (data?.length ?? 0) === 0 ? (
        <EmptyState
          icon={<ListChecks className="size-7" />}
          title="No open actions"
          description="Once you add documents, Klario lists what you need to do here."
        />
      ) : (
        <div className="space-y-10">
          {GROUPS.map((g) => {
            const items = group(g.id);
            if (items.length === 0) return null;
            return (
              <section key={g.id}>
                <div className="mb-4 flex items-baseline justify-between border-b border-border pb-2">
                  <h2 className="font-serif text-xl text-ink">
                    {g.title}
                    <span className="ml-2 text-sm text-muted-foreground">({items.length})</span>
                  </h2>
                  <p className="text-xs text-ink-soft">{g.hint}</p>
                </div>
                <div className="space-y-3">
                  {items.map((a) => (
                    <ActionCard
                      key={a.id}
                      action={a}
                      onToggle={(id, completed) => toggle.mutate({ id, completed })}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
