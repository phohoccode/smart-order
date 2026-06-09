'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cancelOrder, cancelOrderItem, createOrder, updateOrderStatus } from './api';
import type { OrderStatus } from './types';

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

export async function createOrderAction(formData: FormData) {
  const order = await createOrder({
    deliveryAddressId: formData.get('deliveryAddressId')?.toString() ?? '',
    note: optionalString(formData.get('note')),
    paymentMethod: formData.get('paymentMethod')?.toString() || 'CASH',
    promotionCode: optionalString(formData.get('promotionCode')),
  });

  revalidatePath('/cart');
  revalidatePath('/orders');
  redirect(`/orders/${order.id}`);
}

export async function cancelOrderAction(id: string, formData?: FormData) {
  await cancelOrder(id, optionalString(formData?.get('reason') ?? null));
  revalidatePath('/orders');
  revalidatePath(`/orders/${id}`);
  revalidatePath('/admin/orders');
  revalidatePath('/staff/orders');
}

export async function updateOrderStatusAction(id: string, formData: FormData) {
  await updateOrderStatus(
    id,
    formData.get('status')?.toString() as OrderStatus,
    optionalString(formData.get('note')),
  );
  revalidatePath('/admin/orders');
  revalidatePath('/staff/orders');
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath(`/staff/orders/${id}`);
}

export async function cancelOrderItemAction(orderId: string, itemId: string, formData: FormData) {
  await cancelOrderItem(orderId, itemId, formData.get('reason')?.toString() ?? 'Cancelled by staff');
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath(`/staff/orders/${orderId}`);
}
