'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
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

export async function createPromotionAction(formData: FormData) {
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

  revalidatePath('/admin/promotions');
  redirect('/admin/promotions');
}

export async function updatePromotionAction(id: string, formData: FormData) {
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

  revalidatePath('/admin/promotions');
  redirect('/admin/promotions');
}

export async function deletePromotionAction(id: string) {
  await deletePromotion(id);
  revalidatePath('/admin/promotions');
}
