import { Settings } from "lucide-react";
import {
  AdminPage,
  AdminPageHeader,
} from "@/components/admin/layout";
import { LoadingRegion } from "@/components/shared/loading-skeletons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <AdminPage>
      <AdminPageHeader
        actions={<Badge variant="secondary">Quản trị hệ thống</Badge>}
        description="Quản lý thông tin cửa hàng, đơn hàng, giao hàng, thanh toán và cấu hình hệ thống."
        icon={Settings}
        title="Cài đặt"
      />
      <LoadingRegion className="space-y-4">
        <div className="overflow-x-auto rounded-xl border bg-card p-1.5 shadow-sm shadow-stone-950/5">
          <div className="flex w-max min-w-full gap-1">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton className="h-10 min-w-36 flex-1" key={index} />
            ))}
          </div>
        </div>
        <Card>
          <CardHeader className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-96 max-w-full" />
          </CardHeader>
          <CardContent className="grid gap-5 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="space-y-2" key={index}>
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-11 w-full" />
              </div>
            ))}
            <div className="space-y-2 lg:col-span-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-28 w-full" />
            </div>
          </CardContent>
        </Card>
      </LoadingRegion>
    </AdminPage>
  );
}
