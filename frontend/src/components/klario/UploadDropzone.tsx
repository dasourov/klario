import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function UploadDropzone({
  accept = "application/pdf,image/*",
  onFile,
  hint = "PDF, JPG or PNG — up to 20 MB",
}: {
  accept?: string;
  onFile: (file: File) => void;
  hint?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) onFile(file);
      }}
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-border bg-surface px-6 py-12 text-center transition-colors",
        dragging && "border-primary bg-accent/40",
      )}
    >
      <span
        aria-hidden
        className="flex size-11 items-center justify-center border border-border bg-card text-primary"
      >
        <Upload className="size-5" />
      </span>
      <p className="mt-4 font-serif text-lg text-ink">Drop your document here</p>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      <Button className="mt-6" variant="outline" onClick={() => inputRef.current?.click()}>
        Choose a file
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        aria-label="Choose a document to upload"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
        }}
      />
    </div>
  );
}
