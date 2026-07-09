import Link from "next/link";
import { Bell } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { getMyNotifications } from "@/features/notifications/api";
import {
  MarkAllNotificationsReadButton,
  MarkNotificationReadButton,
} from "@/features/notifications/notification-actions";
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
  const notifications = await getMyNotifications(page, limit);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Thông báo" }]}
      />
      <PageHeader
        actions={
          notifications.unread ? <MarkAllNotificationsReadButton /> : null
        }
        description={`${notifications.unread} thông báo chưa đọc.`}
        icon={Bell}
        title="Thông báo"
      />
      <div className="space-y-3">
        {notifications.items.map((notification) => (
          <article
            className="rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5"
            key={notification.id}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{notification.title}</h2>
                  <StatusBadge tone={notification.readAt ? "neutral" : "info"}>
                    {notification.readAt ? "Đã đọc" : "Mới"}
                  </StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {notification.message}
                </p>
                <div className="text-xs text-muted-foreground">
                  {new Date(notification.createdAt).toLocaleString("vi-VN")}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                {notification.linkUrl ? (
                  <Link
                    className="inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium"
                    href={notification.linkUrl}
                  >
                    Xem
                  </Link>
                ) : null}
                {!notification.readAt ? (
                  <MarkNotificationReadButton id={notification.id} />
                ) : null}
              </div>
            </div>
          </article>
        ))}
        {!notifications.items.length ? (
          <div className="rounded-lg border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
            Chưa có thông báo.
          </div>
        ) : null}
      </div>
      <CustomerPagination
        itemLabel="thông báo"
        limit={notifications.meta.limit}
        limitOptions={[10, 20, 50]}
        page={notifications.meta.page}
        total={notifications.meta.total}
        totalPages={notifications.meta.totalPages}
      />
    </div>
  );
}
