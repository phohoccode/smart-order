import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function LoadingRegion({
  children,
  className,
  label = "Đang tải dữ liệu...",
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={className}
      role="status"
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

export function PageHeaderSkeleton({
  hasAction = false,
  hasIcon = true,
}: {
  hasAction?: boolean;
  hasIcon?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 border-b pb-4 sm:pb-5 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        {hasIcon ? <Skeleton className="size-10 shrink-0 rounded-lg" /> : null}
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-7 w-44 max-w-full" />
          <Skeleton className="h-4 w-[min(36rem,80vw)] max-w-full" />
        </div>
      </div>
      {hasAction ? <Skeleton className="h-12 w-full md:h-10 md:w-36" /> : null}
    </div>
  );
}

export function ToolbarSkeleton({ controls = 3 }: { controls?: number }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5 md:flex-row">
      {Array.from({ length: controls }).map((_, index) => (
        <Skeleton
          className={cn(
            "h-11 w-full",
            index === 0 ? "md:min-w-56 md:flex-1" : "md:w-44 md:flex-none",
          )}
          key={index}
        />
      ))}
    </div>
  );
}

export function TableSkeleton({
  columns = 5,
  minWidth = 720,
  rows = 8,
  showPagination = true,
  tallRows = false,
}: {
  columns?: number;
  minWidth?: number;
  rows?: number;
  showPagination?: boolean;
  tallRows?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth }}>
            <thead className="bg-muted/60 text-left">
              <tr>
                {Array.from({ length: columns }).map((_, index) => (
                  <th className="px-4 py-3" key={index}>
                    <Skeleton className={cn("h-4", index === 0 ? "w-28" : "w-20")} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }).map((_, rowIndex) => (
                <tr className="border-t" key={rowIndex}>
                  {Array.from({ length: columns }).map((_, columnIndex) => (
                    <td className="px-4 py-3" key={columnIndex}>
                      <Skeleton
                        className={cn(
                          tallRows ? "h-24" : "h-5",
                          columnIndex === 0
                            ? "w-32"
                            : columnIndex === columns - 1
                              ? "ml-auto w-20"
                              : "w-20",
                        )}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showPagination ? (
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <Skeleton className="h-4 w-56 max-w-full" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-stone-950/5">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({
  cards = 8,
  className,
}: {
  cards?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {Array.from({ length: cards }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function FormSkeleton({
  fields = 6,
  fieldsPerSection,
  sections = 1,
  sidebarCards = 2,
}: {
  fields?: number;
  fieldsPerSection?: number[];
  sections?: number;
  sidebarCards?: number;
}) {
  return (
    <div className="grid items-start gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="grid gap-4 sm:gap-6">
        {Array.from({ length: fieldsPerSection?.length ?? sections }).map((_, sectionIndex) => {
          const sectionFields = fieldsPerSection?.[sectionIndex] ?? fields;

          return (
          <Card className="rounded-lg" key={sectionIndex}>
            <CardHeader className="border-b px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-start gap-3">
                <Skeleton className="size-10 shrink-0 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-72 max-w-full" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 p-4 md:grid-cols-2 sm:p-6">
              {Array.from({ length: sectionFields }).map((_, index) => (
                <div
                  className={cn(
                    "space-y-2",
                    index === sectionFields - 1 &&
                      sectionFields % 2 === 1 &&
                      "md:col-span-2",
                  )}
                  key={index}
                >
                  <Skeleton className="h-4 w-28" />
                  <Skeleton
                    className={cn(
                      "w-full",
                      index === sectionFields - 1 && sectionFields % 2 === 1
                        ? "h-28"
                        : "h-11",
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
          );
        })}
      </div>
      <aside className="grid h-fit gap-4 sm:gap-6 xl:sticky xl:top-24">
        {Array.from({ length: sidebarCards }).map((_, index) => (
          <Card className="rounded-lg" key={index}>
            <CardHeader className="border-b px-4 py-4 sm:px-6 sm:py-5">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-full" />
            </CardHeader>
            <CardContent className="space-y-3 p-4 sm:p-6">
              <Skeleton className={cn("w-full", index === 0 ? "h-20" : "h-11")} />
              {index === sidebarCards - 1 ? <Skeleton className="h-11 w-full" /> : null}
            </CardContent>
          </Card>
        ))}
      </aside>
    </div>
  );
}

export function NotificationListSkeleton({ items = 4 }: { items?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: items }).map((_, index) => (
        <article className="rounded-lg border bg-card p-4" key={index}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-44" />
                <Skeleton className="h-6 w-12 rounded-full" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-36" />
            </div>
            <Skeleton className="h-11 w-full sm:h-9 sm:w-24" />
          </div>
        </article>
      ))}
    </div>
  );
}

export function AuthFormSkeleton({
  className,
  fields = 2,
}: {
  className?: string;
  fields?: number;
}) {
  return (
    <LoadingRegion
      className={cn(
        "grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-orange-950/10 lg:grid-cols-[1fr_480px]",
        className,
      )}
      label="Đang tải biểu mẫu tài khoản..."
    >
      <div className="hidden bg-accent/60 p-8 lg:block">
        <Skeleton className="h-8 w-40" />
        <div className="mt-16 space-y-3">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
      <div className="space-y-5 p-4 sm:p-8">
        <Skeleton className="h-8 w-32" />
        {Array.from({ length: fields }).map((_, index) => (
          <Skeleton className="h-10 w-full" key={index} />
        ))}
        <Skeleton className="h-11 w-full" />
      </div>
    </LoadingRegion>
  );
}

export function DetailSkeleton({ sections = 4 }: { sections?: number }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {Array.from({ length: sections }).map((_, index) => (
        <Card className={cn("rounded-lg", index >= 2 && "lg:col-span-2")} key={index}>
          <CardHeader className="border-b">
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
            <Skeleton className="h-5 w-2/3" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function DashboardSkeleton({ stats = 4 }: { stats?: number }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: stats }).map((_, index) => (
          <Card key={index}>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-4 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index}>
            <CardHeader>
              <Skeleton className="h-5 w-44" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-72 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CustomerListPageSkeleton({
  cards = false,
  columns = 6,
  hasToolbar = false,
}: {
  cards?: boolean;
  columns?: number;
  hasToolbar?: boolean;
}) {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-64 max-w-full" />
      <PageHeaderSkeleton />
      {hasToolbar ? <ToolbarSkeleton controls={4} /> : null}
      {cards ? <ProductGridSkeleton /> : <TableSkeleton columns={columns} rows={8} />}
    </LoadingRegion>
  );
}

export function CustomerDetailPageSkeleton({
  sections = 5,
}: {
  sections?: number;
}) {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-72 max-w-full" />
      <PageHeaderSkeleton />
      <DetailSkeleton sections={sections} />
    </LoadingRegion>
  );
}

export function CartPageSkeleton() {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-56" />
      <PageHeaderSkeleton hasAction />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              className="grid gap-4 rounded-lg border p-4 md:grid-cols-[112px_1fr_auto]"
              key={index}
            >
              <Skeleton className="aspect-square w-full rounded-md md:w-28" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-24" />
              </div>
              <div className="space-y-3 md:text-right">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-10 w-32" />
              </div>
            </div>
          ))}
        </div>
        <Card className="h-fit">
          <CardContent className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="flex justify-between gap-4" key={index}>
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
            <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>
    </LoadingRegion>
  );
}

export function CheckoutPageSkeleton() {
  return (
    <LoadingRegion className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-72 max-w-full" />
      <PageHeaderSkeleton />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {["h-40", "h-36", "h-28"].map((height) => (
            <Card key={height}>
              <CardContent className="space-y-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className={cn("w-full", height)} />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="h-fit">
          <CardContent className="space-y-4">
            <Skeleton className="h-11 w-full" />
            {Array.from({ length: 5 }).map((_, index) => (
              <div className="flex justify-between gap-4" key={index}>
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>
    </LoadingRegion>
  );
}

export function PosPageSkeleton() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="space-y-4">
          <ToolbarSkeleton controls={3} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, index) => (
              <Skeleton className="h-32 rounded-lg border" key={index} />
            ))}
          </div>
        </section>
        <Card className="h-fit">
          <CardContent className="space-y-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>
    </LoadingRegion>
  );
}
