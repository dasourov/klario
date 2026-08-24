import { PrivacyBadge } from "./PrivacyBadge";
import type { KlarioDocument } from "@/lib/types";

export function DocumentViewer({ document }: { document: KlarioDocument }) {
  return (
    <div className="border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <p className="label-caps text-ink-soft">Original · German · {document.pages} pages</p>
        <PrivacyBadge label="Stored encrypted" />
      </div>
      <div className="bg-surface p-4 sm:p-8">
        <article className="mx-auto max-w-2xl border border-border bg-card p-6 shadow-raised sm:p-10">
          <p className="label-caps text-ink-soft">{document.sender}</p>
          <div className="mt-6 whitespace-pre-line font-serif text-[0.95rem] leading-7 text-ink">
            {document.originalText}
          </div>
        </article>
      </div>
    </div>
  );
}
