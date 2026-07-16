import { NotificationsClient } from "@/features/notifications/notifications-client";
import { requireCustomerSession } from "@/lib/server-route-guards";

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireCustomerSession("/notifications");
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 10) || 10;

  return <NotificationsClient limit={limit} page={page} />;
}
