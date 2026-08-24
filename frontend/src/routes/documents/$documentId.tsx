import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarClock, Download, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { DocumentStatusBadge } from "@/components/klario/DocumentStatusBadge";
import { DocumentViewer } from "@/components/klario/DocumentViewer";
import { TranslationPanel } from "@/components/klario/TranslationPanel";
import { AIInsightPanel } from "@/components/klario/AIInsightPanel";
import { EmptyState } from "@/components/klario/EmptyState";
import { documentsApi } from "@/services/api";
import { CATEGORY_LABEL, DOCUMENTS } from "@/lib/mock-data";
import { formatDate, relativeDeadline } from "@/lib/format";

export const Route = createFileRoute("/documents/$documentId")({
  loader: ({ params }) => {
    const doc = DOCUMENTS.find((d) => d.id === params.documentId);
    if (!doc) throw notFound();
    return { title: doc.title, sender: doc.sender };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Document"} — Klario` },
      {
        name: "description",
        content: `Translation, plain-English explanation and deadlines for a letter from ${loaderData?.sender ?? "a German authority"}.`,
      },
      { property: "og:title", content: `${loaderData?.title ?? "Document"} — Klario` },
      {
        property: "og:description",
        content: "Read the original, the English translation and Klario's explanation.",
      },
    ],
  }),
  component: DocumentDetail,
});

function DocumentDetail() {
  const { documentId } = Route.useParams();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["document", documentId],
    queryFn: () => documentsApi.get(documentId),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-40 rounded-none" />
        <Skeleton className="h-32 rounded-none" />
        <Skeleton className="h-96 rounded-none" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <EmptyState
        title="We couldn't open this document"
        description="The document may have been removed, or the connection failed."
        action={
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <article className="space-y-8">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/documents" search={{}}>
          <ArrowLeft aria-hidden className="size-4" />
          Back to Documents
        </Link>
      </Button>

      <header className="border-b border-border pb-6">
        <p className="label-caps text-primary">{data.sender}</p>
        <h1 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {data.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span>{formatDate(data.receivedAt)}</span>
          <span aria-hidden>·</span>
          <span>{CATEGORY_LABEL[data.category]}</span>
          <span aria-hidden>·</span>
          <DocumentStatusBadge status={data.status} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success("Download will start once Klario is connected")}
          >
            <Download aria-hidden className="size-4" />
            Download
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success("Secure share link copied")}
          >
            <Share2 aria-hidden className="size-4" />
            Share securely
          </Button>
        </div>
      </header>

      {data.deadline ? (
        <section
          className={
            data.status === "action_required"
              ? "border border-destructive/30 bg-destructive/6 p-6"
              : "border border-border bg-surface p-6"
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
                <CalendarClock aria-hidden className="size-4.5" />
                {data.status === "action_required" ? "Action required" : "Awaiting response"}
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Deadline: {formatDate(data.deadline)} — {relativeDeadline(data.deadline)}
              </p>
            </div>
            <Button asChild variant="default" size="sm">
              <Link to="/actions">Open in Action Center</Link>
            </Button>
          </div>
        </section>
      ) : null}

      <Tabs defaultValue="insights">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
          {[
            { v: "original", l: "Original" },
            { v: "translation", l: "Translation" },
            { v: "insights", l: "AI Insights" },
          ].map((t) => (
            <TabsTrigger
              key={t.v}
              value={t.v}
              className="rounded-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              {t.l}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="original" className="mt-6">
          <DocumentViewer document={data} />
        </TabsContent>
        <TabsContent value="translation" className="mt-6">
          <TranslationPanel document={data} />
        </TabsContent>
        <TabsContent value="insights" className="mt-6">
          <AIInsightPanel document={data} />
        </TabsContent>
      </Tabs>
    </article>
  );
}
