import { LoadingRegion } from "@/components/shared/loading-skeletons";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailLoading() {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-8">
      <Skeleton className="h-4 w-72 max-w-full" />
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
        <div className="space-y-3">
          <Skeleton className="aspect-[4/3] w-full rounded-xl" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton className="aspect-[4/3] rounded-lg" key={index} />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex gap-2">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-28 rounded-full" />
              </div>
              <Skeleton className="h-9 w-3/4" />
              <Skeleton className="h-10 w-40" />
              <Skeleton className="h-4 w-44" />
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="space-y-2" key={index}>
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4">
              <Skeleton className="h-5 w-32" />
              <div className="flex items-center gap-3">
                <Skeleton className="h-11 w-28" />
                <Skeleton className="h-11 flex-1" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <section className="space-y-4">
        <Skeleton className="h-6 w-36" />
        <div className="grid gap-3 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <Card key={index}>
              <CardContent className="space-y-3">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </LoadingRegion>
  );
}
