import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Camera, FileUp, ImageUp, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/klario/PageHeader";
import { UploadDropzone } from "@/components/klario/UploadDropzone";
import { ProcessingTimeline } from "@/components/klario/ProcessingTimeline";
import { PrivacyBadge } from "@/components/klario/PrivacyBadge";
import { DOCUMENTS } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type Mode = "photo" | "image" | "pdf";

export const Route = createFileRoute("/upload")({
  validateSearch: (search: Record<string, unknown>): { mode?: Mode } => {
    const mode = search["mode"];
    return mode === "photo" || mode === "image" || mode === "pdf" ? { mode } : {};
  },
  head: () => ({
    meta: [
      { title: "Add a document — Klario" },
      {
        name: "description",
        content:
          "Scan or upload a German letter. Klario extracts the text, protects sensitive data and explains what it means.",
      },
      { property: "og:title", content: "Add a document — Klario" },
      {
        property: "og:description",
        content: "Scan, upload and let Klario handle the German paperwork.",
      },
    ],
  }),
  component: UploadPage,
});

const STEPS = [
  { id: "upload", label: "Document uploaded" },
  { id: "ocr", label: "Text extracted" },
  { id: "privacy", label: "Sensitive information protected" },
  { id: "ai", label: "AI analysis" },
  { id: "translate", label: "Translation" },
  { id: "final", label: "Finalizing" },
];

const RESULT = DOCUMENTS[0]!;

function UploadPage() {
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selected, setSelected] = useState<Mode>(mode ?? "pdf");
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState<string>();

  useEffect(() => {
    if (step !== 2) return;
    if (progress >= STEPS.length) {
      const t = setTimeout(() => setStep(3), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setProgress((p) => p + 1), 850);
    return () => clearTimeout(t);
  }, [step, progress]);

  const start = (name: string) => {
    setFileName(name);
    setProgress(0);
    setStep(2);
    toast.success("Upload started", { description: name });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow={`Step ${step} of 3`}
        title={
          step === 1 ? "Add your document" : step === 2 ? "Processing document" : "Document ready"
        }
        description={
          step === 1
            ? "Klario reads German letters, protects your personal data and explains what you need to do."
            : step === 2
              ? "This usually takes less than a minute."
              : "Here is what Klario found in your document."
        }
      />

      {step === 1 ? (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <MethodButton
              icon={Camera}
              label="Take photo"
              hint="Use your camera"
              active={selected === "photo"}
              onClick={() => setSelected("photo")}
            />
            <MethodButton
              icon={ImageUp}
              label="Upload image"
              hint="JPG or PNG"
              active={selected === "image"}
              onClick={() => setSelected("image")}
            />
            <MethodButton
              icon={FileUp}
              label="Upload PDF"
              hint="Multi-page supported"
              active={selected === "pdf"}
              onClick={() => setSelected("pdf")}
            />
          </div>

          {selected === "photo" ? (
            <div className="flex flex-col items-center border border-dashed border-border bg-surface px-6 py-14 text-center">
              <Camera aria-hidden className="size-7 text-primary" />
              <p className="mt-4 font-serif text-lg text-ink">Scan with your camera</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Place the letter on a flat surface and keep all four corners visible.
              </p>
              <Button className="mt-6" onClick={() => start("scan-2026-08-12.jpg")}>
                Open camera
              </Button>
            </div>
          ) : (
            <UploadDropzone
              accept={selected === "pdf" ? "application/pdf" : "image/*"}
              hint={selected === "pdf" ? "PDF — up to 20 MB" : "JPG or PNG — up to 20 MB"}
              onFile={(file) => start(file.name)}
            />
          )}

          <PrivacyBadge label="Personal data is masked before any AI processing" />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="border border-border bg-card p-6 shadow-card sm:p-8">
          <p className="label-caps text-ink-soft">{fileName}</p>
          <div className="mt-6">
            <ProcessingTimeline steps={STEPS} currentIndex={progress} />
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-6">
          <div className="border border-border bg-card shadow-card">
            <div className="flex items-center gap-3 border-b border-border px-6 py-4">
              <CheckCircle2 aria-hidden className="size-5 text-success" />
              <p className="font-serif text-lg text-ink">Analysis complete</p>
            </div>
            <dl className="divide-y divide-border">
              <Row label="Detected category" value="Immigration" />
              <Row label="Sender" value={RESULT.sender} />
              <Row
                label="Deadline"
                value={RESULT.deadline ? formatDate(RESULT.deadline) : "None found"}
              />
              <Row label="Urgency" value="High — respond within 9 days" />
            </dl>
            <div className="border-t border-border p-6">
              <p className="text-sm leading-7 text-muted-foreground">{RESULT.insights.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/documents/$documentId" params={{ documentId: RESULT.id }}>
                View document
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setStep(1);
                setProgress(0);
              }}
            >
              Add another
            </Button>
            <Button variant="ghost" onClick={() => navigate({ to: "/" })}>
              Back to dashboard
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr]">
      <dt className="label-caps text-ink-soft">{label}</dt>
      <dd className="text-sm text-ink">{value}</dd>
    </div>
  );
}

function MethodButton({
  icon: Icon,
  label,
  hint,
  active,
  onClick,
}: {
  icon: typeof Camera;
  label: string;
  hint: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-col items-start border bg-card p-4 text-left transition-colors",
        active ? "border-primary bg-accent/40" : "border-border hover:border-primary/40",
      )}
    >
      <Icon aria-hidden className="size-5 text-primary" />
      <span className="mt-3 text-sm font-medium text-ink">{label}</span>
      <span className="mt-0.5 text-xs text-muted-foreground">{hint}</span>
    </button>
  );
}
