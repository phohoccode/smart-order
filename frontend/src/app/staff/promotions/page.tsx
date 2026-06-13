import { TicketPercent } from "lucide-react";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { discountTypeLabel, getLabel } from "@/constants/labels";
import { getPromotions } from "@/features/promotions/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

export default async function StaffPromotionsPage() {
  if (!(await hasStaffPermission("promotions:manage"))) {
    return <ForbiddenState />;
  }

  const promotions = await getPromotions();

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh các chương trình khuyến mãi đang cấu hình."
        icon={TicketPercent}
        title="Khuyến mãi"
      />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Mã</th>
                  <th className="px-4 py-3 font-medium">Tên</th>
                  <th className="px-4 py-3 font-medium">Loại giảm</th>
                  <th className="px-4 py-3 font-medium">Đã dùng</th>
                  <th className="px-4 py-3 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {promotions.slice(0, 10).map((promotion) => (
                  <tr className="border-t" key={promotion.id}>
                    <td className="px-4 py-3 font-medium">{promotion.code}</td>
                    <td className="px-4 py-3">{promotion.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {getLabel(discountTypeLabel, promotion.discountType)}
                    </td>
                    <td className="px-4 py-3">{promotion.usedCount}</td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={promotion.isActive ? "success" : "neutral"}>
                        {promotion.isActive ? "Đang bật" : "Đã tắt"}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
                {!promotions.length ? (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>
                      Chưa có khuyến mãi.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
