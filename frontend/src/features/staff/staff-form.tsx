import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import type { ActionResult } from '@/lib/api-error';
import type { StaffUser } from './types';

export function StaffForm({
  staff,
  action,
}: {
  staff?: StaffUser;
  action: (formData: FormData) => Promise<ActionResult | void>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thông tin nhân viên</CardTitle>
      </CardHeader>
      <CardContent>
        <ActionResultForm
          action={action}
          className="grid gap-5 lg:grid-cols-2"
          errorTitle="Không thể lưu nhân viên"
          refreshOnSuccess={false}
        >
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">Tên</label>
            <Input id="name" name="name" required defaultValue={staff?.name ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <Input id="email" name="email" type="email" defaultValue={staff?.email ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="phone">Số điện thoại</label>
            <Input id="phone" name="phone" defaultValue={staff?.phone ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">Mật khẩu</label>
            <Input
              id="password"
              minLength={6}
              name="password"
              required={!staff}
              type="password"
              placeholder={staff ? 'Để trống nếu muốn giữ mật khẩu hiện tại' : ''}
            />
          </div>
          <div className="flex items-center justify-end gap-2 lg:col-span-2">
            <Link className={buttonVariants({ variant: 'outline' })} href="/admin/staff">Hủy</Link>
            <SubmitButton loadingText="Đang lưu..." type="submit">Lưu nhân viên</SubmitButton>
          </div>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}


