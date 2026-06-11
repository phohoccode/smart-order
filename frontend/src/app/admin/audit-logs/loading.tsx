import { ClipboardList } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent } from '@/components/ui/card';

export default function Loading() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem các thao tác quan trọng của admin và nhân viên được backend ghi lại."
        icon={ClipboardList}
        title="Nhật ký thao tác"
      />

      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm shadow-stone-950/5 lg:flex-row">
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-64" />
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-64" />
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-32" />
      </div>

      <Card>
        <CardContent className="space-y-3 p-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              className="h-14 animate-pulse rounded-lg bg-muted"
              key={index}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
