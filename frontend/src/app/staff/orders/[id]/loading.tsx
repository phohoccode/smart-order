import {
  DetailSkeleton,
  LoadingRegion,
  PageHeaderSkeleton,
} from "@/components/shared/loading-skeletons";

export default function OrderDetailLoading() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <DetailSkeleton sections={5} />
    </LoadingRegion>
  );
}
