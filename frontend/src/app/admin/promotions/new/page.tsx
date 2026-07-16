import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { createPromotionAction } from "@/features/promotions/actions";
import { PromotionForm } from "@/features/promotions/promotion-form";

export default function NewPromotionPage() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo mã giảm giá."
        title="Khuyến mãi mới"
      />
      <PromotionForm action={createPromotionAction} />
    </AdminPage>
  );
}
