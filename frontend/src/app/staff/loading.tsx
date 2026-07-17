import {
  LoadingRegion,
  PageHeaderSkeleton,
  TableSkeleton,
  ToolbarSkeleton,
} from "@/components/shared/loading-skeletons";

export default function StaffLoading() {
  return (
    <LoadingRegion className="space-y-6">
      <PageHeaderSkeleton />
      <ToolbarSkeleton controls={3} />
      <TableSkeleton columns={5} rows={8} />
    </LoadingRegion>
  );
}
