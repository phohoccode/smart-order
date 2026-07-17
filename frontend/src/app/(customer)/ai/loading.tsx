import {
  LoadingRegion,
  PageHeaderSkeleton,
  ProductGridSkeleton,
} from "@/components/shared/loading-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function AiLoading() {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-56" />
      <PageHeaderSkeleton />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        <Skeleton className="h-[32rem] rounded-lg" />
        <ProductGridSkeleton
          cards={4}
          className="md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
        />
      </div>
    </LoadingRegion>
  );
}
