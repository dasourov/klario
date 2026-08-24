import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Camera, FileUp, ImageUp, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DocumentCard } from "@/components/klario/DocumentCard";
import { DocumentStatusBadge } from "@/components/klario/DocumentStatusBadge";
import { SectionHeading } from "@/components/klario/PageHeader";
import { EmptyState } from "@/components/klario/EmptyState";
import { documentsApi, actionsApi } from "@/services/api";
import { CATEGORY_LABEL } from "@/lib/mock-data";
import { CATEGORY_ICON, formatDate, relativeDeadline, PRIORITY_LABEL } from "@/lib/format";
import type { KlarioDocument } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Klario" },
      {
        name: "description",
        content:
          "Your German paperwork at a glance: documents that need attention, upcoming deadlines and recent letters.",
      },
      { property: "og:title", content: "Dashboard — Klario" },
      {
        property: "og:description",
        content: "Documents that need attention, deadlines and recent letters in one place.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const documents = useQuery({ queryKey: ["documents"], queryFn: () => documentsApi.list() });
  const actions = useQuery({ queryKey: ["actions"], queryFn: () => actionsApi.list() });

  const attention = documents.data?.filter((d) => d.status !== "informational").slice(0, 3) ?? [];
  const recent = documents.data?.slice(0, 5) ?? [];
  const openActions = actions.data?.filter((a) => !a.completed).length ?? 0;

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="border border-border bg-card p-6 shadow-card sm:p-10">
        <p className="label-caps text-primary">Wednesday, 12 August 2026 · München</p>
        <h1 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">Good afternoon.</h1>
        <p className="mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
          Understand your documents. Know what to do next.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link to="/upload">
              <Plus aria-hidden className="size-4" />
              Add document
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/upload" search={{ mode: "photo" }}>
              <Camera aria-hidden className="size-4" />
              Scan document
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/upload" search={{ mode: "pdf" }}>
              <FileUp aria-hidden className="size-4" />
              Upload PDF
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/upload" search={{ mode: "image" }}>
              <ImageUp aria-hidden className="size-4" />
              Upload image
            </Link>
          </Button>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
          <Stat label="Documents" value={documents.data?.length ?? 0} />
          <Stat label="Open actions" value={openActions} />
          <Stat label="Due this month" value={3} />
          <Stat label="Categories" value={10} />
        </dl>
      </section>

      {/* Needs your attention */}
      <section>
        <SectionHeading
          title="Needs your attention"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/actions">
                Action Center
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          }
        />
        {documents.isLoading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-52 rounded-none" />
            ))}
          </div>
        ) : attention.length === 0 ? (
          <EmptyState title="Nothing needs your attention" description="You are all caught up." />
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {attention.map((doc) => (
              <AttentionCard key={doc.id} document={doc} />
            ))}
          </div>
        )}
      </section>

      {/* Recent documents */}
      <section>
        <SectionHeading
          title="Recent documents"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/documents" search={{}}>
                View all
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          }
        />
        {documents.isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-none" />
            ))}
          </div>
        ) : documents.isError ? (
          <EmptyState
            title="We couldn't load your documents"
            description="Please check your connection and try again."
            action={
              <Button variant="outline" onClick={() => documents.refetch()}>
                Try again
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {recent.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card px-4 py-5">
      <dt className="label-caps text-ink-soft">{label}</dt>
      <dd className="mt-2 font-serif text-2xl text-ink">{value}</dd>
    </div>
  );
}

function AttentionCard({ document }: { document: KlarioDocument }) {
  const Icon = CATEGORY_ICON[document.category];
  return (
    <Link
      to="/documents/$documentId"
      params={{ documentId: document.id }}
      className="group flex h-full flex-col border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40"
    >
      <div className="flex items-center justify-between">
        <span className="label-caps flex items-center gap-2 text-ink-soft">
          <Icon aria-hidden className="size-4 text-primary" />
          {CATEGORY_LABEL[document.category]}
        </span>
        {document.priority ? (
          <span className="text-xs text-ink-soft">{PRIORITY_LABEL[document.priority]}</span>
        ) : null}
      </div>

      <h3 className="mt-4 font-serif text-xl text-ink group-hover:text-primary">
        {document.title.split("—")[0]?.trim()}
      </h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{document.sender}</p>

      <div className="mt-5 space-y-3 border-t border-border pt-4">
        <DocumentStatusBadge status={document.status} />
        {document.deadline ? (
          <p className="text-sm text-ink">
            Deadline {formatDate(document.deadline)}
            <span className="ml-2 text-xs text-muted-foreground">
              {relativeDeadline(document.deadline)}
            </span>
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">No deadline</p>
        )}
      </div>
    </Link>
  );
}
