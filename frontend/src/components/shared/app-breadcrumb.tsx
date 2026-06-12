import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AppBreadcrumbItem = {
  label: string;
  href?: string;
};

export function AppBreadcrumb({
  className,
  items,
}: {
  className?: string;
  items: AppBreadcrumbItem[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex min-w-0 items-center gap-1 text-sm text-muted-foreground',
        className,
      )}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li className="flex min-w-0 items-center gap-1" key={`${item.label}-${index}`}>
              {index > 0 ? <ChevronRight className="size-4 shrink-0" /> : null}
              {item.href && !isLast ? (
                <Link
                  className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-primary"
                  href={item.href}
                >
                  {index === 0 ? <Home className="size-3.5 shrink-0" /> : null}
                  <span className="truncate">{item.label}</span>
                </Link>
              ) : (
                <span className="max-w-[220px] truncate font-medium text-foreground sm:max-w-md">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
