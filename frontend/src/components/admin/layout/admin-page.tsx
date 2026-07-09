import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AdminPage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("space-y-6", className)}>{children}</div>;
}

export function AdminPageHeader({
  actions,
  description,
  icon,
  title,
}: {
  actions?: ReactNode;
  description?: string;
  icon?: LucideIcon;
  title: string;
}) {
  return (
    <PageHeader
      actions={actions}
      description={description}
      icon={icon}
      title={title}
    />
  );
}

export function AdminPageContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("space-y-6", className)}>{children}</div>;
}

export function AdminCard({
  children,
  className,
  description,
  icon: Icon,
  title,
}: {
  children?: ReactNode;
  className?: string;
  description?: ReactNode;
  icon?: LucideIcon;
  title?: ReactNode;
}) {
  return (
    <Card className={cn("rounded-lg", className)}>
      {title || description ? (
        <CardHeader className="border-b px-6 py-5">
          <div className="flex items-start gap-3">
            {Icon ? (
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-5" />
              </span>
            ) : null}
            <div className="min-w-0 space-y-1">
              {title ? <CardTitle>{title}</CardTitle> : null}
              {description ? (
                <CardDescription>{description}</CardDescription>
              ) : null}
            </div>
          </div>
        </CardHeader>
      ) : null}
      {children ? <CardContent className="p-6">{children}</CardContent> : null}
    </Card>
  );
}

export function AdminFormLayout({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px] items-start", className)}>
      {children}
    </div>
  );
}

export function AdminFormMain({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("grid gap-6", className)}>{children}</div>;
}

export function AdminSidebarCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside className={cn("grid h-fit gap-6 xl:sticky xl:top-24", className)}>
      {children}
    </aside>
  );
}

export function AdminActionBar({
  children,
  className,
  note,
}: {
  children: ReactNode;
  className?: string;
  note?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end",
        note && "sm:justify-between",
        className,
      )}
    >
      {note ? <div className="text-xs text-muted-foreground">{note}</div> : null}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {children}
      </div>
    </div>
  );
}

export function AdminToolbar({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5", className)}>
      {children}
    </div>
  );
}

export function AdminGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("grid gap-4 md:grid-cols-2", className)}>{children}</div>;
}

export function AdminFieldGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("space-y-2", className)}>{children}</div>;
}

export function AdminSectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("text-base font-medium leading-snug", className)}>{children}</div>;
}

export function AdminDescription({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>;
}

export function AdminDivider({ className }: { className?: string }) {
  return <div className={cn("h-px bg-border", className)} />;
}
