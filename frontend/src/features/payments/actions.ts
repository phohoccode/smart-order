'use server';

import { revalidatePath } from 'next/cache';
import { createQrPayment, payCash } from './api';

export async function createQrPaymentAction(orderId: string) {
  await createQrPayment(orderId);
  revalidatePath(`/orders/${orderId}/payment`);
  revalidatePath(`/orders/${orderId}`);
}

export async function payCashAction(orderId: string, formData: FormData) {
  await payCash(orderId, Number(formData.get('cashReceived') ?? 0));
  revalidatePath(`/orders/${orderId}/payment`);
  revalidatePath(`/orders/${orderId}`);
  revalidatePath(`/staff/orders/${orderId}`);
  revalidatePath(`/admin/orders/${orderId}`);
}
