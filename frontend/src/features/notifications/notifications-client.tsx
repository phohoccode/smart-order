"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import {
  LoadingRegion,
  NotificationListSkeleton,
} from "@/components/shared/loading-skeletons";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  formatNotificationMessage,
  formatNotificationTitle,
} from "@/constants/labels";
import { useNotificationPush } from "./notification-push-provider";
import { useNotificationSocket } from "./notification-socket-provider";

export function NotificationsClient({
  limit,
  page,
}: {
  limit: number;
  page: number;
}) {
  const {
    items,
    isLoading,
    loadNotifications,
    markAllRead,
    markRead,
    meta,
    unread,
  } = useNotificationSocket();
  const push = useNotificationPush();

  useEffect(() => {
    void loadNotifications(page, limit);
  }, [limit, loadNotifications, page]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Thông báo" }]}
      />
      <PageHeader
        actions={
          unread ? (
            <Button
              onClick={() => void markAllRead()}
              type="button"
              variant="outline"
            >
              <CheckCheck className="size-4" />
              Đánh dấu đã đọc
            </Button>
          ) : null
        }
        description={`${unread} thông báo chưa đọc.`}
        icon={Bell}
        title="Thông báo"
      />
      <section className="rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-semibold">Cài đặt thông báo</h2>
            <p className="text-sm text-muted-foreground">
              {getPushStatusText({
                hasCheckedStatus: push.hasCheckedStatus,
                isConfigured: push.isConfigured,
                isLoading: push.isLoading,
                isSubscribed: push.isSubscribed,
                isSupported: push.isSupported,
                permission: push.permission,
                statusError: push.statusError,
              })}
            </p>
          </div>
          {push.isSubscribed ? (
            <Button
              disabled={push.isLoading}
              onClick={() => void push.disablePush()}
              type="button"
              variant="outline"
            >
              Tắt thông báo đẩy
            </Button>
          ) : (
            <Button
              disabled={
                push.isLoading ||
                !push.hasCheckedStatus ||
                !push.isSupported ||
                !push.isConfigured ||
                push.permission === "denied"
              }
              onClick={() => void push.enablePush()}
              type="button"
            >
              Bật thông báo đẩy
            </Button>
          )}
        </div>
      </section>
      <div className="space-y-3">
        {isLoading && !items.length ? (
          <LoadingRegion label="Đang tải thông báo...">
            <NotificationListSkeleton />
          </LoadingRegion>
        ) : null}

        {items.map((notification) => (
          <article
            className="rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5"
            key={notification.id}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">
                    {formatNotificationTitle(notification.title)}
                  </h2>
                  <StatusBadge tone={notification.readAt ? "neutral" : "info"}>
                    {notification.readAt ? "Đã đọc" : "Mới"}
                  </StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatNotificationMessage(notification.message)}
                </p>
                <div className="text-xs text-muted-foreground">
                  {new Date(notification.createdAt).toLocaleString("vi-VN")}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                {notification.linkUrl ? (
                  <Link
                    className="inline-flex h-11 items-center rounded-md border px-3 text-sm font-medium lg:h-9"
                    href={notification.linkUrl}
                  >
                    Xem
                  </Link>
                ) : null}
                {!notification.readAt ? (
                  <Button
                    onClick={() => void markRead(notification.id)}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    Đã đọc
                  </Button>
                ) : null}
              </div>
            </div>
          </article>
        ))}

        {!isLoading && !items.length ? (
          <div className="rounded-lg border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
            Chưa có thông báo.
          </div>
        ) : null}
      </div>
      <CustomerPagination
        itemLabel="thông báo"
        limit={meta.limit}
        limitOptions={[10, 20, 50]}
        page={meta.page}
        total={meta.total}
        totalPages={meta.totalPages}
      />
    </div>
  );
}

function getPushStatusText({
  hasCheckedStatus,
  isConfigured,
  isLoading,
  isSubscribed,
  isSupported,
  permission,
  statusError,
}: {
  hasCheckedStatus: boolean;
  isConfigured: boolean;
  isLoading: boolean;
  isSubscribed: boolean;
  isSupported: boolean;
  permission: "default" | "denied" | "granted" | "unsupported";
  statusError: string | null;
}) {
  if (!hasCheckedStatus || isLoading) {
    return "Đang kiểm tra cấu hình Web Push.";
  }
  if (statusError) return "Không thể kiểm tra cấu hình Web Push.";
  if (!isSupported) return "Trình duyệt hiện không hỗ trợ Web Push.";
  if (!isConfigured) return "Hệ thống chưa cấu hình VAPID cho Web Push.";
  if (permission === "denied") {
    return "Thông báo đang bị chặn trong trình duyệt. Hãy bật lại trong cài đặt trình duyệt.";
  }
  if (isSubscribed) return "Đã bật Push Notification cho thiết bị này.";
  return "Chưa bật Push Notification cho thiết bị này.";
}
