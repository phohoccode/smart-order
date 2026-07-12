'use client';

import Link from 'next/link';
import { Percent, Save, Settings2 } from 'lucide-react';
import { useState } from 'react';
import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminFormLayout,
  AdminFormMain,
  AdminGrid,
  AdminSidebarCard,
} from '@/components/admin/layout';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import { buttonVariants } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { ActionResult } from '@/lib/api-error';
import type { Promotion } from './types';

type DiscountType = Promotion['discountType'];

const discountInputRules: Record<
  DiscountType,
  {
    max?: number;
    min: number;
    step: number;
  }
> = {
  FIXED_AMOUNT: {
    min: 1000,
    step: 1000,
  },
  PERCENT: {
    max: 100,
    min: 0,
    step: 1,
  },
};

function toInputDate(value?: string) {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
}

function FieldLabel({
  children,
  htmlFor,
}: {
  children: string;
  htmlFor: string;
}) {
  return (
    <label className="text-sm font-medium" htmlFor={htmlFor}>
      {children}
    </label>
  );
}

export function PromotionForm({
  promotion,
  action,
}: {
  promotion?: Promotion;
  action: (formData: FormData) => Promise<ActionResult | void>;
}) {
  const [discountType, setDiscountType] = useState<DiscountType>(
    promotion?.discountType ?? 'PERCENT',
  );
  const discountRules = discountInputRules[discountType];

  return (
    <ActionResultForm
      action={action}
      errorTitle="Không thể lưu khuyến mãi"
      refreshOnSuccess={false}
    >
      <AdminFormLayout>
        <AdminFormMain>
          <AdminCard
            description="Thiết lập mã, tên và cách tính giảm giá."
            icon={Percent}
            title="Thông tin khuyến mãi"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="code">Mã khuyến mãi</FieldLabel>
                <Input
                  defaultValue={promotion?.code ?? ''}
                  id="code"
                  name="code"
                  required
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="name">Tên</FieldLabel>
                <Input
                  defaultValue={promotion?.name ?? ''}
                  id="name"
                  name="name"
                  required
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="discountType">Loại giảm giá</FieldLabel>
                <select
                  className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
                  id="discountType"
                  name="discountType"
                  value={discountType}
                  onChange={(event) =>
                    setDiscountType(event.target.value as DiscountType)
                  }
                >
                  <option value="PERCENT">Phần trăm</option>
                  <option value="FIXED_AMOUNT">Số tiền cố định</option>
                </select>
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="discountValue">Giá trị giảm</FieldLabel>
                <Input
                  defaultValue={promotion?.discountValue ?? '0'}
                  id="discountValue"
                  max={discountRules.max}
                  min={discountRules.min}
                  name="discountValue"
                  required
                  step={discountRules.step}
                  type="number"
                />
              </AdminFieldGroup>
              <AdminFieldGroup className="md:col-span-2">
                <FieldLabel htmlFor="description">Mô tả</FieldLabel>
                <Textarea
                  defaultValue={promotion?.description ?? ''}
                  id="description"
                  name="description"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>

          <AdminCard
            description="Điều kiện áp dụng và thời gian hiệu lực của mã."
            title="Điều kiện áp dụng"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="minOrderValue">Đơn tối thiểu</FieldLabel>
                <Input
                  defaultValue={promotion?.minOrderValue ?? ''}
                  id="minOrderValue"
                  min="0"
                  name="minOrderValue"
                  step="1000"
                  type="number"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="usageLimit">Giới hạn lượt dùng</FieldLabel>
                <Input
                  defaultValue={promotion?.usageLimit ?? ''}
                  id="usageLimit"
                  min="1"
                  name="usageLimit"
                  type="number"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="startDate">Ngày bắt đầu</FieldLabel>
                <Input
                  defaultValue={toInputDate(promotion?.startDate)}
                  id="startDate"
                  name="startDate"
                  required
                  type="date"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="endDate">Ngày kết thúc</FieldLabel>
                <Input
                  defaultValue={toInputDate(promotion?.endDate)}
                  id="endDate"
                  name="endDate"
                  required
                  type="date"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>
        </AdminFormMain>

        <AdminSidebarCard>
          <AdminCard
            description="Trạng thái xuất bản và phạm vi khách hàng được áp dụng."
            icon={Settings2}
            title="Xuất bản"
          >
            <div className="space-y-3">
              <label className="flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm font-medium">
                <Checkbox
                  defaultChecked={promotion?.isActive ?? true}
                  name="isActive"
                />
                Đang bật
              </label>
              <label className="flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm font-medium">
                <Checkbox
                  defaultChecked={promotion?.vipOnly ?? false}
                  name="vipOnly"
                />
                Chỉ VIP
              </label>
            </div>
          </AdminCard>

          <AdminActionBar sticky>
              <Link
                className={buttonVariants({
                  className: 'w-full',
                  variant: 'outline',
                })}
                href="/admin/promotions"
              >
                Hủy
              </Link>
              <SubmitButton
                className="w-full"
                loadingText="Đang lưu..."
                type="submit"
              >
                <Save className="size-4" />
                Lưu khuyến mãi
              </SubmitButton>
          </AdminActionBar>
        </AdminSidebarCard>
      </AdminFormLayout>
    </ActionResultForm>
  );
}
