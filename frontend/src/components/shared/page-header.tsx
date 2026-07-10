import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export function PageHeader({
  title,
  description,
  actions,
  icon: Icon,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col gap-3 border-b pb-4 sm:pb-5 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        {Icon ? (
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <Icon className="size-5" />
          </span>
        ) : null}
        <div className="min-w-0 space-y-1">
          <h1 className="text-xl font-semibold tracking-normal text-foreground sm:text-2xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-3xl text-sm text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {actions ? (
        <div className="flex w-full shrink-0 items-center gap-2 [&>*]:flex-1 [&>*]:justify-center md:w-auto md:[&>*]:flex-none">
          {actions}
        </div>
      ) : null}
    </div>
  );
}
