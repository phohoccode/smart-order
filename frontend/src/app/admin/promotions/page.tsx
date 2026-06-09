import Link from 'next/link';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { deletePromotionAction } from '@/features/promotions/actions';
import { getPromotions } from '@/features/promotions/api';

export default async function AdminPromotionsPage() {
  const promotions = await getPromotions();
  return (
    <div className="space-y-6">
      <PageHeader actions={<Link className={buttonVariants()} href="/admin/promotions/new"><Plus className="size-4" />New promotion</Link>} description="Create and manage discount codes, VIP-only offers, limits, and validity windows." title="Promotions" />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left"><tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Discount</th><th className="px-4 py-3">Usage</th><th className="px-4 py-3">Validity</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
          <tbody>
            {promotions.map((promotion) => (
              <tr className="border-t" key={promotion.id}>
                <td className="px-4 py-3"><div className="font-medium">{promotion.code}</div><div className="text-xs text-muted-foreground">{promotion.name}</div></td>
                <td className="px-4 py-3">{promotion.discountType === 'PERCENT' ? `${Number(promotion.discountValue)}%` : `${Number(promotion.discountValue).toLocaleString()} VND`}</td>
                <td className="px-4 py-3">{promotion.usedCount}/{promotion.usageLimit ?? 'unlimited'}</td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(promotion.startDate).toLocaleDateString()} - {new Date(promotion.endDate).toLocaleDateString()}</td>
                <td className="px-4 py-3"><div className="flex gap-2"><StatusBadge tone={promotion.isActive ? 'success' : 'neutral'}>{promotion.isActive ? 'Active' : 'Inactive'}</StatusBadge>{promotion.vipOnly ? <StatusBadge tone="warning">VIP</StatusBadge> : null}</div></td>
                <td className="px-4 py-3"><div className="flex justify-end gap-2"><Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/admin/promotions/${promotion.id}/edit`}><Edit className="size-4" />Edit</Link><form action={deletePromotionAction.bind(null, promotion.id)}><Button size="sm" type="submit" variant="outline"><Trash2 className="size-4" />Delete</Button></form></div></td>
              </tr>
            ))}
            {!promotions.length ? <tr><td className="px-4 py-10 text-center text-muted-foreground" colSpan={6}>No promotions found.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}