import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { searchApi } from "@/services/api";
import { CATEGORY_ICON } from "@/lib/format";
import { cn } from "@/lib/utils";

const EXAMPLES = ["residence permit", "TK", "deadline", "documents from university"];

export function SearchBar({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const { data, isFetching } = useQuery({
    queryKey: ["search", query],
    queryFn: () => searchApi.search(query),
    enabled: open,
  });

  const go = (to: () => void) => {
    setOpen(false);
    to();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex w-full items-center gap-2 border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40",
          className,
        )}
      >
        <Search aria-hidden className="size-4" />
        <span className="flex-1 text-left">Search documents, senders, deadlines…</span>
        <kbd className="hidden rounded-sm border border-border px-1.5 py-0.5 text-[10px] text-ink-soft sm:inline">
          ⌘K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search your documents…" value={query} onValueChange={setQuery} />
        <CommandList>
          {!query ? (
            <CommandGroup heading="Try searching for">
              {EXAMPLES.map((ex) => (
                <CommandItem key={ex} value={ex} onSelect={() => setQuery(ex)}>
                  {ex}
                </CommandItem>
              ))}
            </CommandGroup>
          ) : isFetching ? (
            <div className="px-4 py-6 text-sm text-muted-foreground">Searching…</div>
          ) : !data ||
            (data.documents.length === 0 &&
              data.actions.length === 0 &&
              data.categories.length === 0) ? (
            <CommandEmpty>No results for “{query}”.</CommandEmpty>
          ) : (
            <>
              {data.documents.length > 0 && (
                <CommandGroup heading="Documents">
                  {data.documents.map((doc) => {
                    const Icon = CATEGORY_ICON[doc.category];
                    return (
                      <CommandItem
                        key={doc.id}
                        value={`${doc.title} ${doc.sender}`}
                        onSelect={() =>
                          go(() =>
                            navigate({
                              to: "/documents/$documentId",
                              params: { documentId: doc.id },
                            }),
                          )
                        }
                      >
                        <Icon aria-hidden className="size-4 text-primary" />
                        <span className="truncate">{doc.title}</span>
                        <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                          {doc.sender}
                        </span>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              )}
              {data.actions.length > 0 && (
                <CommandGroup heading="Actions">
                  {data.actions.map((a) => (
                    <CommandItem
                      key={a.id}
                      value={a.title}
                      onSelect={() => go(() => navigate({ to: "/actions" }))}
                    >
                      {a.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {data.categories.length > 0 && (
                <CommandGroup heading="Categories">
                  {data.categories.map((c) => (
                    <CommandItem
                      key={c.id}
                      value={c.label}
                      onSelect={() =>
                        go(() => navigate({ to: "/documents", search: { category: c.id } }))
                      }
                    >
                      {c.label}
                      <span className="ml-auto text-xs text-muted-foreground">
                        {c.count} documents
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
