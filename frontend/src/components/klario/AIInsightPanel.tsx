import { useState } from "react";
import { Info, ShieldCheck, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { KlarioDocument } from "@/lib/types";

export function AIInsightPanel({ document }: { document: KlarioDocument }) {
  const { insights, protectedFields } = document;
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <section className="border border-border bg-card p-6 shadow-card">
          <h3 className="font-serif text-lg text-ink">What is this?</h3>
          <p className="mt-2 leading-7 text-muted-foreground">{insights.summary}</p>
        </section>

        <section className="border border-border bg-card shadow-card">
          <h3 className="border-b border-border px-6 py-4 font-serif text-lg text-ink">
            Important information
          </h3>
          <dl className="divide-y divide-border">
            {insights.important.map((item) => (
              <div key={item.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="label-caps text-ink-soft">{item.label}</dt>
                <dd className="text-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border border-border bg-card p-6 shadow-card">
          <h3 className="font-serif text-lg text-ink">Your next steps</h3>
          <ol className="mt-4 space-y-3">
            {insights.nextSteps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-ink">
                <span className="flex size-6 shrink-0 items-center justify-center border border-border bg-surface-strong text-xs text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="flex items-start gap-2 border border-border bg-surface p-4 text-xs text-muted-foreground">
          <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          AI-generated explanation. Always verify important information against the original
          document.
        </p>
      </div>

      <aside className="h-fit border border-primary/25 bg-primary/5 p-6">
        <h3 className="flex items-center gap-2 font-serif text-base text-primary">
          <ShieldCheck aria-hidden className="size-4" />
          Privacy protection
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Sensitive information was protected before AI processing.
        </p>
        <dl className="mt-5 space-y-3">
          {protectedFields.map((f) => (
            <div key={f.label} className="flex items-center justify-between gap-4 text-sm">
              <dt className="text-ink-soft">{f.label}</dt>
              <dd className="font-mono tracking-tight text-ink">{f.masked}</dd>
            </div>
          ))}
        </dl>
        <Button variant="outline" className="mt-6 w-full" onClick={() => setOpen(true)}>
          <Eye aria-hidden className="size-4" />
          View protected information
        </Button>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="rounded-md">
            <DialogHeader>
              <DialogTitle className="font-serif">Protected information</DialogTitle>
              <DialogDescription>
                Revealing protected fields requires re-authentication. Connect Klario to your
                account to unlock this document's masked values.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 border border-border bg-surface p-4">
              {protectedFields.map((f) => (
                <div key={f.label} className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">{f.label}</span>
                  <span className="font-mono text-ink">{f.masked}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Klario never sends these values to AI models.
            </p>
          </DialogContent>
        </Dialog>
      </aside>
    </div>
  );
}
