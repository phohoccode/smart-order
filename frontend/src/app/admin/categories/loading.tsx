import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function CategoriesLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-muted" />
        <div className="h-5 w-80 max-w-full animate-pulse rounded bg-muted" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <div className="h-6 w-36 animate-pulse rounded bg-muted" />
            <div className="h-4 w-64 animate-pulse rounded bg-muted" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-11 animate-pulse rounded-lg bg-muted" />
            <div className="h-11 animate-pulse rounded-lg bg-muted" />
            <div className="h-24 animate-pulse rounded-lg bg-muted" />
            <div className="h-11 animate-pulse rounded-lg bg-muted" />
          </CardContent>
        </Card>
        <div className="space-y-3">
          {[0, 1, 2].map((item) => (
            <Card key={item}>
              <CardContent className="space-y-4 p-4">
                <div className="h-6 w-48 animate-pulse rounded bg-muted" />
                <div className="grid gap-4 lg:grid-cols-[1fr_1fr_220px]">
                  <div className="h-11 animate-pulse rounded-lg bg-muted" />
                  <div className="h-11 animate-pulse rounded-lg bg-muted" />
                  <div className="h-11 animate-pulse rounded-lg bg-muted" />
                </div>
                <div className="h-24 animate-pulse rounded-lg bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
