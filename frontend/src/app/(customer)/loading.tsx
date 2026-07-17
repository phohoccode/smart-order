import {
  LoadingRegion,
  PageHeaderSkeleton,
  ProductGridSkeleton,
  ToolbarSkeleton,
} from "@/components/shared/loading-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function CustomerLoading() {
  return (
    <LoadingRegion className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-64 max-w-full" />
      <PageHeaderSkeleton hasIcon={false} />
      <ToolbarSkeleton controls={3} />
      <ProductGridSkeleton />
    </LoadingRegion>
  );
}
