import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Files, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/klario/PageHeader";
import { DocumentCard } from "@/components/klario/DocumentCard";
import { EmptyState } from "@/components/klario/EmptyState";
import { documentsApi } from "@/services/api";
import { CATEGORIES } from "@/lib/mock-data";
import type { CategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

type DocumentsSearch = { category?: CategoryId };

export const Route = createFileRoute("/documents/")({
  validateSearch: (search: Record<string, unknown>): DocumentsSearch => {
    const category = search["category"];
    const valid = CATEGORIES.some((c) => c.id === category);
    return valid ? { category: category as CategoryId } : {};
  },
  head: () => ({
    meta: [
      { title: "Documents — Klario" },
      {
        name: "description",
        content:
          "Your secure archive of German letters, translated and categorised, with deadlines attached.",
      },
      { property: "og:title", content: "Documents — Klario" },
      {
        property: "og:description",
        content: "Search and browse every German letter you have uploaded to Klario.",
      },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const { category } = Route.useSearch();
  const [query, setQuery] = useState("");

  const documents = useQuery({
    queryKey: ["documents", category ?? "all", query],
    queryFn: () => documentsApi.list({ ...(category ? { category } : {}), query }),
  });

  return (
    <div>
      <PageHeader
        eyebrow="Archive"
        title="Documents"
        description="Every letter you have added, translated into English and sorted by category."
        actions={
          <Button asChild>
            <Link to="/upload">
              <Plus aria-hidden className="size-4" />
              Add document
            </Link>
          </Button>
        }
      />

      <div className="mb-6 space-y-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by title, sender or content…"
          aria-label="Filter documents"
          className="max-w-md"
        />

        <div className="flex flex-wrap gap-2">
          <FilterChip to={{}} active={!category} label="All" />
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.id}
              to={{ category: c.id }}
              active={category === c.id}
              label={c.label}
            />
          ))}
        </div>
      </div>

      {documents.isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-none" />
          ))}
        </div>
      ) : documents.isError ? (
        <EmptyState
          title="We couldn't load your documents"
          description="Something went wrong while contacting Klario."
          action={
            <Button variant="outline" onClick={() => documents.refetch()}>
              Try again
            </Button>
          }
        />
      ) : documents.data && documents.data.length > 0 ? (
        <div className="space-y-3">
          {documents.data.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Files className="size-7" />}
          title="No documents here yet"
          description="Add a letter and Klario will translate it, explain it and track its deadlines."
          action={
            <Button asChild>
              <Link to="/upload">Add document</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}

function FilterChip({
  to,
  active,
  label,
}: {
  to: DocumentsSearch;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      to="/documents"
      search={to}
      className={cn(
        "border px-3 py-1.5 text-xs transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-ink-soft hover:border-primary/40 hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
}
