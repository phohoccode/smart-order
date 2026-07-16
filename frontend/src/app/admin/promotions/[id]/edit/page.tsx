import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { updatePromotionAction } from "@/features/promotions/actions";
import { getPromotion } from "@/features/promotions/api";
import { PromotionForm } from "@/features/promotions/promotion-form";

export default async function EditPromotionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const promotion = await getPromotion(id);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Cập nhật quy tắc khuyến mãi."
        title="Sửa khuyến mãi"
      />
      <PromotionForm
        action={updatePromotionAction.bind(null, id)}
        promotion={promotion}
      />
    </AdminPage>
  );
}
