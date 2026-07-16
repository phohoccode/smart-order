'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import type { ActionResult } from '@/lib/api-error';
import { toActionError } from '@/lib/api-error';
import { checkbox, optionalNumber, optionalString } from '@/lib/form-data';
import { createPromotion, deletePromotion, updatePromotion } from './api';

const promotionDiscountSchema = z.discriminatedUnion('discountType', [
  z.object({
    discountType: z.literal('PERCENT'),
    discountValue: z
      .number()
      .int('Giá trị phần trăm phải là số nguyên.')
      .min(0, 'Giá trị phần trăm không được âm.')
      .max(100, 'Giá trị phần trăm tối đa là 100.'),
  }),
  z.object({
    discountType: z.literal('FIXED_AMOUNT'),
    discountValue: z
      .number()
      .min(1000, 'Giá trị giảm theo số tiền phải tối thiểu 1.000 VND.')
      .refine(
        (value) => value % 1000 === 0,
        'Giá trị giảm theo số tiền phải là bội số của 1.000 VND.',
      ),
  }),
]);

function discountValidationError(message: string): ActionResult {
  return {
    success: false,
    code: 'VALIDATION_ERROR',
    error: message,
    message,
    statusCode: 400,
  };
}

function validatePromotionDiscount(data: {
  discountType: string;
  discountValue: number;
}) {
  const result = promotionDiscountSchema.safeParse(data);
  if (result.success) return null;

  return discountValidationError(
    result.error.issues[0]?.message ?? 'Giá trị giảm không hợp lệ.',
  );
}

export async function createPromotionAction(formData: FormData): Promise<ActionResult | never> {
  const payload = {
    code: formData.get('code')?.toString() ?? '',
    name: formData.get('name')?.toString() ?? '',
    description: optionalString(formData.get('description')),
    discountType: formData.get('discountType')?.toString() ?? 'PERCENT',
    discountValue: Number(formData.get('discountValue') ?? 0),
    minOrderValue: optionalNumber(formData.get('minOrderValue')),
    usageLimit: optionalNumber(formData.get('usageLimit')),
    startDate: formData.get('startDate')?.toString() ?? '',
    endDate: formData.get('endDate')?.toString() ?? '',
    isActive: checkbox(formData.get('isActive')),
    vipOnly: checkbox(formData.get('vipOnly')),
  };
  const validationError = validatePromotionDiscount(payload);
  if (validationError) return validationError;

  try {
    await createPromotion(payload);
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/promotions');
  redirect('/admin/promotions');
}

export async function updatePromotionAction(id: string, formData: FormData): Promise<ActionResult | never> {
  const payload = {
    code: formData.get('code')?.toString() ?? '',
    name: formData.get('name')?.toString() ?? '',
    description: optionalString(formData.get('description')),
    discountType: formData.get('discountType')?.toString() ?? 'PERCENT',
    discountValue: Number(formData.get('discountValue') ?? 0),
    minOrderValue: optionalNumber(formData.get('minOrderValue')),
    usageLimit: optionalNumber(formData.get('usageLimit')),
    startDate: formData.get('startDate')?.toString() ?? '',
    endDate: formData.get('endDate')?.toString() ?? '',
    isActive: checkbox(formData.get('isActive')),
    vipOnly: checkbox(formData.get('vipOnly')),
  };
  const validationError = validatePromotionDiscount(payload);
  if (validationError) return validationError;

  try {
    await updatePromotion(id, payload);
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/promotions');
  redirect('/admin/promotions');
}

export async function deletePromotionAction(id: string): Promise<ActionResult> {
  try {
    await deletePromotion(id);
    revalidatePath('/admin/promotions');
    return { success: true, message: 'Đã xoá khuyến mãi.' };
  } catch (error) {
    return toActionError(error);
  }
}
