import { Check, Circle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineStep {
  id: string;
  label: string;
}

export function ProcessingTimeline({
  steps,
  currentIndex,
}: {
  steps: TimelineStep[];
  currentIndex: number;
}) {
  return (
    <ol className="space-y-0" aria-live="polite">
      {steps.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <li key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full border",
                  done && "border-success bg-success text-success-foreground",
                  active && "border-primary text-primary",
                  !done && !active && "border-border text-muted-foreground",
                )}
              >
                {done ? (
                  <Check className="size-3.5" aria-hidden />
                ) : active ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden />
                ) : (
                  <Circle className="size-2 fill-current" aria-hidden />
                )}
              </span>
              {i < steps.length - 1 ? (
                <span
                  className={cn("w-px flex-1", done ? "bg-success/50" : "bg-border")}
                  style={{ minHeight: 28 }}
                  aria-hidden
                />
              ) : null}
            </div>
            <div className="pb-6">
              <p
                className={cn(
                  "text-sm",
                  done && "text-ink",
                  active && "font-medium text-primary",
                  !done && !active && "text-muted-foreground",
                )}
              >
                {step.label}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
