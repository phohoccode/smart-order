import {
  DetailSkeleton,
  LoadingRegion,
  PageHeaderSkeleton,
} from "@/components/shared/loading-skeletons";

export default function PaymentLoading() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <DetailSkeleton sections={3} />
    </LoadingRegion>
  );
}
