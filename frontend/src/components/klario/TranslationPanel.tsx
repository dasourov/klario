import { Languages } from "lucide-react";
import type { KlarioDocument } from "@/lib/types";

export function TranslationPanel({ document }: { document: KlarioDocument }) {
  return (
    <div className="border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <p className="label-caps flex items-center gap-2 text-ink-soft">
          <Languages aria-hidden className="size-3.5" />
          German → English
        </p>
        <p className="text-xs text-muted-foreground">Machine translation</p>
      </div>
      <div className="grid gap-0 md:grid-cols-2">
        <div className="border-b border-border p-6 md:border-b-0 md:border-r">
          <p className="label-caps mb-4 text-ink-soft">Original</p>
          <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
            {document.originalText}
          </p>
        </div>
        <div className="p-6">
          <p className="label-caps mb-4 text-primary">English</p>
          <p className="whitespace-pre-line font-serif text-[0.95rem] leading-7 text-ink">
            {document.translatedText}
          </p>
        </div>
      </div>
    </div>
  );
}
