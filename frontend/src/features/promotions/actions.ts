'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ActionResult } from '@/lib/api-error';
import { toActionError } from '@/lib/api-error';
import { createPromotion, deletePromotion, updatePromotion } from './api';

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

function checkbox(value: FormDataEntryValue | null) {
  return value === 'on';
}

function optionalNumber(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : undefined;
}

export async function createPromotionAction(formData: FormData): Promise<ActionResult | never> {
  try {
    await createPromotion({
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
    });
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/promotions');
  redirect('/admin/promotions');
}

export async function updatePromotionAction(id: string, formData: FormData): Promise<ActionResult | never> {
  try {
    await updatePromotion(id, {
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
    });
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
