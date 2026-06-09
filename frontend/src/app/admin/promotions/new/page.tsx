import { PageHeader } from '@/components/shared/page-header';
import { createPromotionAction } from '@/features/promotions/actions';
import { PromotionForm } from '@/features/promotions/promotion-form';

export default function NewPromotionPage() {
  return <div className="space-y-6"><PageHeader description="Create a discount code." title="New promotion" /><PromotionForm action={createPromotionAction} /></div>;
}