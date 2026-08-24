import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { SendHorizontal, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PrivacyBadge } from "@/components/klario/PrivacyBadge";
import { assistantApi } from "@/services/api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Klario Assistant — Ask about your documents" },
      {
        name: "description",
        content:
          "Ask plain-English questions about your German letters and get answers grounded in your own documents.",
      },
      { property: "og:title", content: "Klario Assistant" },
      {
        property: "og:description",
        content: "Ask questions about your documents and German bureaucratic terms.",
      },
    ],
  }),
  component: AssistantPage,
});

const PROMPTS = [
  "What does my latest letter from the Ausländerbehörde mean?",
  "What documents do I need for my residence permit?",
  "Which documents require action this week?",
  "Explain this German legal term in simple English.",
];

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const ask = useMutation({
    mutationFn: (question: string) => assistantApi.ask(question),
    onSuccess: (res) =>
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "assistant", content: res.answer, sources: res.sources },
      ]),
    onError: () =>
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Something went wrong. Please try asking again.",
        },
      ]),
  });

  const send = (question: string) => {
    const q = question.trim();
    if (!q || ask.isPending) return;
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", content: q }]);
    setInput("");
    ask.mutate(q);
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col">
      <header className="border-b border-border pb-6">
        <h1 className="font-serif text-3xl text-ink">Klario Assistant</h1>
        <p className="mt-2 text-muted-foreground">Ask questions about your documents.</p>
        <PrivacyBadge className="mt-4" label="Personal data is masked before processing" />
      </header>

      <div className="flex-1 space-y-4 py-8">
        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="label-caps text-ink-soft">Example questions</p>
            {PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => send(p)}
                className="block w-full border border-border bg-card p-4 text-left text-sm text-ink transition-colors hover:border-primary/40 hover:bg-surface"
              >
                {p}
              </button>
            ))}
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "border p-4 text-sm leading-7",
                m.role === "user"
                  ? "ml-auto max-w-[85%] border-border bg-surface-strong text-ink"
                  : "max-w-[92%] border-border bg-card text-ink shadow-card",
              )}
            >
              <p className="label-caps mb-2 text-ink-soft">
                {m.role === "user" ? "You" : "Klario"}
              </p>
              <p className="whitespace-pre-line">{m.content}</p>
              {m.sources?.length ? (
                <ul className="mt-4 space-y-1 border-t border-border pt-3">
                  {m.sources.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <FileText aria-hidden className="size-3.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))
        )}

        {ask.isPending ? (
          <div className="max-w-[92%] border border-border bg-card p-4 shadow-card">
            <p className="label-caps mb-2 text-ink-soft">Klario</p>
            <p className="text-sm text-muted-foreground">Reading your documents…</p>
          </div>
        ) : null}
      </div>

      <form
        className="sticky bottom-20 border border-border bg-card p-3 shadow-raised lg:bottom-4"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="assistant-input" className="sr-only">
          Ask a question about your documents
        </label>
        <Textarea
          id="assistant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={2}
          placeholder="Ask about a letter, a deadline or a German term…"
          className="resize-none border-0 shadow-none focus-visible:ring-0"
        />
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Answers reference your stored documents. Always verify official information.
          </p>
          <Button type="submit" size="sm" disabled={!input.trim() || ask.isPending}>
            <SendHorizontal aria-hidden className="size-4" />
            Ask
          </Button>
        </div>
      </form>
    </div>
  );
}
