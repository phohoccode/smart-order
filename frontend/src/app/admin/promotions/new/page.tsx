import { PageHeader } from '@/components/shared/page-header';
import { createPromotionAction } from '@/features/promotions/actions';
import { PromotionForm } from '@/features/promotions/promotion-form';

export default function NewPromotionPage() {
  return <div className="space-y-6"><PageHeader description="Tạo mã giảm giá." title="Khuyến mãi mới" /><PromotionForm action={createPromotionAction} /></div>;
}
