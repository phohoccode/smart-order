import {
  LoadingRegion,
  NotificationListSkeleton,
  PageHeaderSkeleton,
} from "@/components/shared/loading-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function NotificationsLoading() {
  return (
    <LoadingRegion className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <Skeleton className="h-4 w-56" />
      <PageHeaderSkeleton hasAction />
      <Skeleton className="h-28 w-full rounded-lg" />
      <NotificationListSkeleton />
    </LoadingRegion>
  );
}
