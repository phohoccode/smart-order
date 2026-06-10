'use server';

import { redirect } from 'next/navigation';
import { createPosOrder } from './api';

export async function createPosOrderAction(formData: FormData) {
  const paymentMethod = formData.get('paymentMethod')?.toString() ?? 'CASH';
  const order = await createPosOrder({
    items: JSON.parse(formData.get('itemsJson')?.toString() || '[]') as Array<{ productId: string; quantity: number }>,
    orderType: formData.get('orderType')?.toString() || 'DINE_IN',
    paymentMethod,
    cashReceived: formData.get('cashReceived') ? Number(formData.get('cashReceived')) : undefined,
    customerName: formData.get('customerName')?.toString() || undefined,
    customerPhone: formData.get('customerPhone')?.toString() || undefined,
    note: formData.get('note')?.toString() || undefined,
  });

  if (paymentMethod === 'QR' || paymentMethod === 'PAYOS') {
    redirect(`/staff/orders/${order.id}/payment`);
  }

  redirect(`/staff/orders/${order.id}`);
}
