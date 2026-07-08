import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import type { ActionResult } from '@/lib/api-error';
import { Textarea } from '@/components/ui/textarea';
import type { Promotion } from './types';

function toInputDate(value?: string) {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
}

export function PromotionForm({ promotion, action }: { promotion?: Promotion; action: (formData: FormData) => Promise<ActionResult | void> }) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Thông tin khuyến mãi</CardTitle></CardHeader>
      <CardContent>
        <ActionResultForm
          action={action}
          className="grid gap-5 lg:grid-cols-2"
          errorTitle="Không thể lưu khuyến mãi"
          refreshOnSuccess={false}
        >
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="code">Mã khuyến mãi</label><Input id="code" name="code" required defaultValue={promotion?.code ?? ''} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="name">Tên</label><Input id="name" name="name" required defaultValue={promotion?.name ?? ''} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="discountType">Loại giảm giá</label><select className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm" defaultValue={promotion?.discountType ?? 'PERCENT'} id="discountType" name="discountType"><option value="PERCENT">Phần trăm</option><option value="FIXED_AMOUNT">Số tiền cố định</option></select></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="discountValue">Giá trị giảm</label><Input id="discountValue" min="0" name="discountValue" required step="1000" type="number" defaultValue={promotion?.discountValue ?? '0'} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="minOrderValue">Đơn tối thiểu</label><Input id="minOrderValue" min="0" name="minOrderValue" step="1000" type="number" defaultValue={promotion?.minOrderValue ?? ''} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="usageLimit">Giới hạn lượt dùng</label><Input id="usageLimit" min="1" name="usageLimit" type="number" defaultValue={promotion?.usageLimit ?? ''} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="startDate">Ngày bắt đầu</label><Input id="startDate" name="startDate" required type="date" defaultValue={toInputDate(promotion?.startDate)} /></div>
          <div className="space-y-2"><label className="text-sm font-medium" htmlFor="endDate">Ngày kết thúc</label><Input id="endDate" name="endDate" required type="date" defaultValue={toInputDate(promotion?.endDate)} /></div>
          <div className="space-y-2 lg:col-span-2"><label className="text-sm font-medium" htmlFor="description">Mô tả</label><Textarea id="description" name="description" defaultValue={promotion?.description ?? ''} /></div>
          <label className="flex items-center gap-2 text-sm font-medium"><Checkbox name="isActive" defaultChecked={promotion?.isActive ?? true} />Đang bật</label>
          <label className="flex items-center gap-2 text-sm font-medium"><Checkbox name="vipOnly" defaultChecked={promotion?.vipOnly ?? false} />Chỉ VIP</label>
          <div className="flex items-center justify-end gap-2 lg:col-span-2"><Link className={buttonVariants({ variant: 'outline' })} href="/admin/promotions">Hủy</Link><SubmitButton loadingText="Đang lưu..." type="submit">Lưu khuyến mãi</SubmitButton></div>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}

