import Link from "next/link";
import { AlertCircle, ClipboardList, Eye } from "lucide-react";
import {
  AdminCard,
  AdminPage,
  AdminPageHeader,
} from "@/components/admin/layout";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AuditLogFilter } from "@/features/audit-logs/audit-log-filter";
import { getAuditLogs } from "@/features/audit-logs/api";
import type { AuditLogQuery } from "@/features/audit-logs/types";
import { cn } from "@/lib/utils";

const actionLabels: Record<string, string> = {
  PRODUCT_CREATED: "Tạo sản phẩm",
  PRODUCT_UPDATED: "Cập nhật sản phẩm",
  PRODUCT_DELETED: "Xóa sản phẩm",
  CATEGORY_CREATED: "Tạo danh mục",
  CATEGORY_UPDATED: "Cập nhật danh mục",
  CATEGORY_DELETED: "Xóa danh mục",
  STAFF_CREATED: "Tạo nhân viên",
  STAFF_UPDATED: "Cập nhật nhân viên",
  STAFF_STATUS_UPDATED: "Cập nhật trạng thái nhân viên",
  STAFF_PERMISSIONS_UPDATED: "Cập nhật quyền nhân viên",
  CUSTOMER_UPDATED: "Cập nhật khách hàng",
  ORDER_UPDATED: "Cập nhật đơn hàng",
  PROMOTION_CREATED: "Tạo khuyến mãi",
  PROMOTION_UPDATED: "Cập nhật khuyến mãi",
  PROMOTION_DELETED: "Xóa khuyến mãi",
};

function formatJson(value: unknown) {
  if (value === null || value === undefined) return "-";

  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function previewJson(value: unknown) {
  const text = formatJson(value);
  return text.length > 520 ? `${text.slice(0, 520)}\n...` : text;
}

function actionLabel(action: string) {
  return actionLabels[action] ?? action.replaceAll("_", " ");
}

function JsonBlock({ value }: { value: unknown }) {
  const text = previewJson(value);

  return (
    <pre className="max-h-28 overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted p-3 font-mono text-xs leading-relaxed text-muted-foreground">
      {text}
    </pre>
  );
}

function AuditLogDetailDialog({
  after,
  before,
  changedFields,
  ipAddress,
  userAgent,
}: {
  after: unknown;
  before: unknown;
  changedFields: string[] | null;
  ipAddress: string | null;
  userAgent: string | null;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            className="mt-2 h-8 px-2 text-xs"
            type="button"
            variant="outline"
          />
        }
      >
        <Eye className="size-3.5" />
        Xem
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-hidden sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Chi tiết thay đổi</DialogTitle>
          <DialogDescription>
            Dữ liệu được định dạng JSON để dễ kiểm tra nội dung trước và sau
            thao tác.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 rounded-lg border bg-muted/30 p-3 text-xs sm:grid-cols-2">
          <div>
            <span className="font-medium">IP:</span> {ipAddress ?? "-"}
          </div>
          <div className="min-w-0 truncate" title={userAgent ?? undefined}>
            <span className="font-medium">User-Agent:</span>{" "}
            {userAgent ?? "-"}
          </div>
          <div className="sm:col-span-2">
            <span className="font-medium">Trường đã đổi:</span>{" "}
            {changedFields?.length ? changedFields.join(", ") : "-"}
          </div>
        </div>
        <div className="grid min-h-0 gap-4 md:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <div className="text-sm font-medium">Trước</div>
            <pre className="max-h-[55vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed">
              {formatJson(before)}
            </pre>
          </div>
          <div className="min-w-0 space-y-2">
            <div className="text-sm font-medium">Sau</div>
            <pre className="max-h-[55vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed">
              {formatJson(after)}
            </pre>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function pageHref(query: AuditLogQuery, page: number) {
  const params = new URLSearchParams();
  if (query.entity) params.set("entity", query.entity);
  if (query.action) params.set("action", query.action);
  if (query.limit) params.set("limit", query.limit);
  params.set("page", String(page));
  return `/admin/audit-logs?${params.toString()}`;
}

export default async function AdminAuditLogsPage({
  searchParams,
}: {
  searchParams: Promise<AuditLogQuery>;
}) {
  const params = await searchParams;
  const query: AuditLogQuery = {
    entity: params.entity,
    action: params.action,
    page: params.page ?? "1",
    limit: params.limit ?? "20",
  };
  const hasFilter = Boolean(query.entity || query.action);

  let logs = null;
  let errorMessage: string | null = null;

  try {
    logs = await getAuditLogs(query);
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Không thể tải nhật ký thao tác.";
  }

  return (
    <AdminPage>
      <AdminPageHeader
        description="Xem các thao tác quan trọng của admin và nhân viên được backend ghi lại."
        icon={ClipboardList}
        title="Nhật ký thao tác"
      />

      <AuditLogFilter
        initialAction={query.action ?? ""}
        initialEntity={query.entity ?? ""}
      />

      {errorMessage ? (
        <AdminCard>
            <div className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-sm">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div>
                <div className="font-medium text-destructive">
                  Không thể tải nhật ký thao tác
                </div>
                <div className="mt-1 text-muted-foreground">{errorMessage}</div>
              </div>
            </div>
        </AdminCard>
      ) : null}

      {!errorMessage && logs ? (
        <Card>
          <CardContent className="p-0">
            {logs.items.length ? (
              <Table className="min-w-[1320px] table-fixed">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[160px]">Thời gian</TableHead>
                    <TableHead className="w-[220px]">Người thực hiện</TableHead>
                    <TableHead className="w-[220px]">Hành động</TableHead>
                    <TableHead className="w-[180px]">Đối tượng</TableHead>
                    <TableHead className="w-[280px]">Trước</TableHead>
                    <TableHead className="w-[280px]">Sau</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.items.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="w-[160px] whitespace-normal text-muted-foreground">
                        {new Date(log.createdAt).toLocaleString("vi-VN")}
                      </TableCell>
                      <TableCell className="w-[220px] whitespace-normal">
                        <div className="min-w-0 space-y-1">
                          <div className="truncate font-medium">
                            {log.actor?.name ?? "Hệ thống"}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {log.actor?.email ?? log.actorId ?? "-"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="w-[220px] whitespace-normal">
                        <div className="max-w-[200px]">
                          <StatusBadge tone="info">
                            <span className="truncate">
                              {actionLabel(log.action)}
                            </span>
                          </StatusBadge>
                        </div>
                        <div className="mt-1 truncate font-mono text-[11px] text-muted-foreground">
                          {log.action}
                        </div>
                      </TableCell>
                      <TableCell className="w-[180px] whitespace-normal">
                        <div className="space-y-1">
                          <div className="truncate font-medium">
                            {log.entity}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {log.entityId ?? "-"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="w-[280px] whitespace-normal align-top">
                        <JsonBlock value={log.oldValue} />
                        <AuditLogDetailDialog
                          after={log.newValue}
                          before={log.oldValue}
                          changedFields={log.changedFields}
                          ipAddress={log.ipAddress}
                          userAgent={log.userAgent}
                        />
                      </TableCell>
                      <TableCell className="w-[280px] whitespace-normal align-top">
                        <JsonBlock value={log.newValue} />
                        <AuditLogDetailDialog
                          after={log.newValue}
                          before={log.oldValue}
                          changedFields={log.changedFields}
                          ipAddress={log.ipAddress}
                          userAgent={log.userAgent}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-6">
                <EmptyState
                  title={
                    hasFilter
                      ? "Chưa có nhật ký phù hợp"
                      : "Chưa có dữ liệu"
                  }
                  description={
                    hasFilter
                      ? "Không tìm thấy nhật ký thao tác khớp với bộ lọc hiện tại."
                      : "Các thao tác quan trọng sẽ hiển thị sau khi admin hoặc nhân viên thực hiện."
                  }
                />
              </div>
            )}
          </CardContent>
        </Card>
      ) : null}

      {!errorMessage && logs ? (
        <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            Trang {logs.meta.page} / {Math.max(logs.meta.totalPages, 1)} -{" "}
            {logs.meta.total} nhật ký
          </span>
          <div className="flex gap-2">
            <Link
              className={cn(
                buttonVariants({ size: "sm", variant: "outline" }),
                logs.meta.page <= 1 && "pointer-events-none opacity-50",
              )}
              href={pageHref(query, Math.max(1, logs.meta.page - 1))}
            >
              Trước
            </Link>
            <Link
              className={cn(
                buttonVariants({ size: "sm", variant: "outline" }),
                logs.meta.page >= logs.meta.totalPages &&
                  "pointer-events-none opacity-50",
              )}
              href={pageHref(query, logs.meta.page + 1)}
            >
              Tiếp
            </Link>
          </div>
        </div>
      ) : null}
    </AdminPage>
  );
}
