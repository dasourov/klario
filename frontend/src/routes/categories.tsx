import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/klario/PageHeader";
import { CategoryCard } from "@/components/klario/CategoryCard";
import { categoriesApi } from "@/services/api";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — Klario" },
      {
        name: "description",
        content:
          "Immigration, insurance, housing, tax and more — Klario files every German letter automatically.",
      },
      { property: "og:title", content: "Categories — Klario" },
      {
        property: "og:description",
        content: "Browse your documents by the authority or life area they belong to.",
      },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => categoriesApi.list(),
  });

  return (
    <div>
      <PageHeader
        eyebrow="Filed automatically"
        title="Categories"
        description="Klario recognises the sender and the purpose of every letter, and files it for you."
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-44 rounded-none" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      )}
    </div>
  );
}
