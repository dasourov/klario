import { Link } from "@tanstack/react-router";
import { CATEGORY_ICON } from "@/lib/format";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = CATEGORY_ICON[category.id];
  return (
    <Link
      to="/documents"
      search={{ category: category.id }}
      className="group flex h-full flex-col border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40 hover:bg-surface"
    >
      <span
        aria-hidden
        className="flex size-10 items-center justify-center border border-border bg-surface-strong text-primary"
      >
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 font-serif text-lg text-ink group-hover:text-primary">
        {category.label}
      </h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{category.description}</p>
      <p className="mt-4 border-t border-border pt-3 text-xs text-ink-soft">
        {category.count} {category.count === 1 ? "document" : "documents"}
      </p>
    </Link>
  );
}
