import Link from "next/link";
import { Edit, Plus, TicketPercent, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { deletePromotionAction } from "@/features/promotions/actions";
import { getPaginatedPromotions } from "@/features/promotions/api";

export default async function AdminPromotionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 10) || 10;
  const promotions = await getPaginatedPromotions({ limit, page });
  return (
    <div className="space-y-6">
      <PageHeader
        icon={TicketPercent}
        actions={
          <Link className={buttonVariants()} href="/admin/promotions/new">
            <Plus className="size-4" />
            Khuyến mãi mới
          </Link>
        }
        description="Tạo và quản lý mã giảm giá, ưu đãi VIP, giới hạn sử dụng và thời gian hiệu lực."
        title="Khuyến mãi"
      />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Giảm giá</th>
              <th className="px-4 py-3">Lượt dùng</th>
              <th className="px-4 py-3">Hiệu lực</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {promotions.items.map((promotion) => (
              <tr className="border-t" key={promotion.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{promotion.code}</div>
                  <div className="text-xs text-muted-foreground">
                    {promotion.name}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {promotion.discountType === "PERCENT"
                    ? `${Number(promotion.discountValue)}%`
                    : `${Number(promotion.discountValue).toLocaleString()} VND`}
                </td>
                <td className="px-4 py-3">
                  {promotion.usedCount}/
                  {promotion.usageLimit ?? "không giới hạn"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(promotion.startDate).toLocaleDateString()} -{" "}
                  {new Date(promotion.endDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <StatusBadge
                      tone={promotion.isActive ? "success" : "neutral"}
                    >
                      {promotion.isActive ? "Đang bật" : "Đang tắt"}
                    </StatusBadge>
                    {promotion.vipOnly ? (
                      <StatusBadge tone="warning">VIP</StatusBadge>
                    ) : null}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      className={buttonVariants({
                        size: "sm",
                        variant: "outline",
                      })}
                      href={`/admin/promotions/${promotion.id}/edit`}
                    >
                      <Edit className="size-4" />
                      Sửa
                    </Link>
                    <ConfirmDeleteDialog
                      action={deletePromotionAction.bind(null, promotion.id)}
                      description="Bạn có chắc chắn muốn xoá khuyến mãi này không? Hành động này có thể ảnh hưởng đến dữ liệu liên quan."
                      loadingText="Đang xoá..."
                      trigger={
                        <Button size="sm" type="button" variant="outline">
                          <Trash2 className="size-4" />
                          Xoá
                        </Button>
                      }
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!promotions.items.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={6}
                >
                  Chưa có khuyến mãi.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <AdminPagination
        itemLabel="khuyến mãi"
        limit={promotions.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={promotions.meta.page}
        total={promotions.meta.total}
        totalPages={promotions.meta.totalPages}
      />
    </div>
  );
}
