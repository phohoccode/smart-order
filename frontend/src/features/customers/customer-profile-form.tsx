import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { ActionResult } from '@/lib/api-error';
import type { Customer } from './types';

export function CustomerProfileForm({
  customer,
  action,
  submitLabel = 'Lưu hồ sơ',
}: {
  customer: Customer;
  action: (formData: FormData) => Promise<ActionResult | void>;
  submitLabel?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thông tin hồ sơ</CardTitle>
      </CardHeader>
      <CardContent>
        <ActionResultForm
          action={action}
          className="grid gap-5 lg:grid-cols-2"
          errorTitle="Không thể lưu hồ sơ"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">Tên</label>
            <Input id="name" name="name" required defaultValue={customer.name} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <Input id="email" name="email" type="email" defaultValue={customer.email ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="phone">Số điện thoại</label>
            <Input id="phone" name="phone" defaultValue={customer.phone ?? ''} />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className="text-sm font-medium" htmlFor="note">Ghi chú</label>
            <Textarea id="note" name="note" defaultValue={customer.customerProfile?.note ?? ''} />
          </div>
          <div className="flex justify-end lg:col-span-2">
            <SubmitButton loadingText="Đang lưu..." type="submit">{submitLabel}</SubmitButton>
          </div>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}
