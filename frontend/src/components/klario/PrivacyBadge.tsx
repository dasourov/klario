import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function PrivacyBadge({
  className,
  label = "Sensitive data protected",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-primary/25 bg-primary/6 px-2 py-0.5 text-xs font-medium text-primary",
        className,
      )}
    >
      <ShieldCheck aria-hidden className="size-3.5" />
      {label}
    </span>
  );
}
