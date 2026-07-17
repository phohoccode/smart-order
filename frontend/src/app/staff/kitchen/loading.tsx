import {
  LoadingRegion,
  PageHeaderSkeleton,
  TableSkeleton,
  ToolbarSkeleton,
} from "@/components/shared/loading-skeletons";

export default function KitchenLoading() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <ToolbarSkeleton controls={3} />
      <TableSkeleton columns={7} minWidth={900} rows={8} />
    </LoadingRegion>
  );
}
