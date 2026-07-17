import {
  DashboardSkeleton,
  LoadingRegion,
  PageHeaderSkeleton,
} from "@/components/shared/loading-skeletons";

export default function RevenueLoading() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <DashboardSkeleton stats={3} />
    </LoadingRegion>
  );
}
