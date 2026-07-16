import Link from 'next/link';
import { Save, UserRound } from 'lucide-react';
import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminGrid,
} from '@/components/admin/layout';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { ActionResult } from '@/lib/api-error';
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from '@/lib/password-policy';
import type { StaffUser } from './types';

export function StaffForm({
  staff,
  action,
}: {
  staff?: StaffUser;
  action: (formData: FormData) => Promise<ActionResult | void>;
}) {
  return (
    <AdminCard
      description="Thông tin liên hệ và đăng nhập của nhân viên."
      icon={UserRound}
      title="Thông tin nhân viên"
    >
      <ActionResultForm
        action={action}
        className="space-y-6"
        errorTitle="Không thể lưu nhân viên"
        refreshOnSuccess={false}
      >
        <AdminGrid>
          <AdminFieldGroup>
            <label className="text-sm font-medium" htmlFor="name">
              Tên
            </label>
            <Input
              defaultValue={staff?.name ?? ''}
              id="name"
              name="name"
              required
            />
          </AdminFieldGroup>
          <AdminFieldGroup>
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              defaultValue={staff?.email ?? ''}
              id="email"
              name="email"
              type="email"
            />
          </AdminFieldGroup>
          <AdminFieldGroup>
            <label className="text-sm font-medium" htmlFor="phone">
              Số điện thoại
            </label>
            <Input
              defaultValue={staff?.phone ?? ''}
              id="phone"
              name="phone"
            />
          </AdminFieldGroup>
          <AdminFieldGroup>
            <label className="text-sm font-medium" htmlFor="password">
              Mật khẩu
            </label>
            <Input
              id="password"
              maxLength={PASSWORD_MAX_LENGTH}
              minLength={PASSWORD_MIN_LENGTH}
              name="password"
              placeholder={
                staff ? 'Để trống nếu muốn giữ mật khẩu hiện tại' : ''
              }
              required={!staff}
              type="password"
            />
          </AdminFieldGroup>
        </AdminGrid>
        <AdminActionBar>
          <Link
            className={buttonVariants({ variant: 'outline' })}
            href="/admin/staff"
          >
            Hủy
          </Link>
          <SubmitButton loadingText="Đang lưu..." type="submit">
            <Save className="size-4" />
            Lưu nhân viên
          </SubmitButton>
        </AdminActionBar>
      </ActionResultForm>
    </AdminCard>
  );
}
