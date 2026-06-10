import type { Order, PaymentMethod, PaymentStatus } from '@/features/orders/types';

export type PaymentLog = {
  id: string;
  eventType: string;
  payload: unknown;
  createdAt: string;
};

export type Payment = {
  id: string;
  orderId: string;
  provider: string | null;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: string;
  qrCodeUrl: string | null;
  checkoutUrl: string | null;
  transactionId: string | null;
  providerRef: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  order?: Order;
  logs?: PaymentLog[];
};
