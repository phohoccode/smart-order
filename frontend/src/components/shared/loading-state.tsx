import { Loader2 } from "lucide-react";

export function LoadingState({ label = "Đang tải..." }: { label?: string }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-40 items-center justify-center gap-2 rounded-lg border border-dashed text-sm text-muted-foreground"
      role="status"
    >
      <Loader2
        aria-hidden="true"
        className="size-4 animate-spin motion-reduce:animate-none"
      />
      <span>{label}</span>
    </div>
  );
}
