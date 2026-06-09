import { PageHeader } from '@/components/shared/page-header';
import { updatePromotionAction } from '@/features/promotions/actions';
import { getPromotion } from '@/features/promotions/api';
import { PromotionForm } from '@/features/promotions/promotion-form';

export default async function EditPromotionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const promotion = await getPromotion(id);
  return <div className="space-y-6"><PageHeader description="Update promotion rules." title="Edit promotion" /><PromotionForm promotion={promotion} action={updatePromotionAction.bind(null, id)} /></div>;
}