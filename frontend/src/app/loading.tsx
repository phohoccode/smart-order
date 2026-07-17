import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-[50vh] items-center justify-center px-4 py-12 text-sm text-muted-foreground"
      role="status"
    >
      <Loader2
        aria-hidden="true"
        className="mr-2 size-4 animate-spin text-primary motion-reduce:animate-none"
      />
      Đang tải dữ liệu...
    </div>
  );
}
