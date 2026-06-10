import Link from 'next/link';
import { Filter } from 'lucide-react';
import { EmptyState } from '@/components/shared/empty-state';
import { PageHeader } from '@/components/shared/page-header';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getAuditLogs } from '@/features/audit-logs/api';
import type { AuditLogQuery } from '@/features/audit-logs/types';
import { cn } from '@/lib/utils';

function compactJson(value: unknown) {
  if (value === null || value === undefined) return '-';
  const text = JSON.stringify(value);
  return text.length > 140 ? `${text.slice(0, 140)}...` : text;
}

function pageHref(query: AuditLogQuery, page: number) {
  const params = new URLSearchParams();
  if (query.entity) params.set('entity', query.entity);
  if (query.action) params.set('action', query.action);
  params.set('page', String(page));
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
    page: params.page ?? '1',
    limit: params.limit ?? '20',
  };
  const logs = await getAuditLogs(query);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem các thao tác quan trọng của admin và nhân viên được backend ghi lại."
        title="Nhật ký thao tác"
      />

      <form className="grid gap-3 rounded-lg border p-4 md:grid-cols-[220px_220px_auto]">
        <Input defaultValue={query.entity ?? ''} name="entity" placeholder="Đối tượng, ví dụ PRODUCT" />
        <Input defaultValue={query.action ?? ''} name="action" placeholder="Action, ví dụ PRODUCT_CREATED" />
        <SubmitButton loadingText="Đang lọc..." type="submit">
          <Filter className="mr-2 size-4" />
          Lọc
        </SubmitButton>
      </form>

      <Card>
        <CardContent className="p-0">
          {logs.items.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Người thực hiện</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Đối tượng</TableHead>
                  <TableHead>Trước</TableHead>
                  <TableHead>Sau</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.items.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-muted-foreground">
                      {new Date(log.createdAt).toLocaleString('vi-VN')}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{log.actor?.name ?? 'Hệ thống'}</div>
                        <div className="text-xs text-muted-foreground">{log.actor?.email ?? log.actorId ?? '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone="info">{log.action}</StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{log.entity}</div>
                        <div className="max-w-36 truncate text-xs text-muted-foreground">{log.entityId ?? '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-56 whitespace-normal font-mono text-xs text-muted-foreground">
                      {compactJson(log.oldValue)}
                    </TableCell>
                    <TableCell className="max-w-56 whitespace-normal font-mono text-xs text-muted-foreground">
                      {compactJson(log.newValue)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="p-6">
              <EmptyState
                title="Chưa có nhật ký thao tác"
                description="Các thao tác quan trọng sẽ hiển thị sau khi admin hoặc nhân viên thực hiện."
              />
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {logs.meta.page} of {Math.max(logs.meta.totalPages, 1)} - {logs.meta.total} logs
        </span>
        <div className="flex gap-2">
          <Link
            className={cn(
              buttonVariants({ size: 'sm', variant: 'outline' }),
              logs.meta.page <= 1 && 'pointer-events-none opacity-50',
            )}
            href={pageHref(query, Math.max(1, logs.meta.page - 1))}
          >
            Trước
          </Link>
          <Link
            className={cn(
              buttonVariants({ size: 'sm', variant: 'outline' }),
              logs.meta.page >= logs.meta.totalPages && 'pointer-events-none opacity-50',
            )}
            href={pageHref(query, logs.meta.page + 1)}
          >
            Tiếp
          </Link>
        </div>
      </div>
    </div>
  );
}



