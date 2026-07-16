import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-12 text-sm text-muted-foreground">
      <Loader2 className="mr-2 size-4 animate-spin text-primary" />
      Đang tải dữ liệu...
    </div>
  );
}