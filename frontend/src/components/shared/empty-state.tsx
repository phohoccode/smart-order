import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export function EmptyState({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-card px-6 py-10 text-center shadow-sm shadow-stone-950/5">
      <div className="flex size-10 items-center justify-center rounded-full bg-accent">
        <Inbox className="size-5 text-primary" />
      </div>
      <div className="space-y-1">
        <h2 className="text-base font-medium">{title}</h2>
        {description ? (
          <p className="max-w-md text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="pt-1">{actions}</div> : null}
    </div>
  );
}
