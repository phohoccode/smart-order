import type { Order, PaymentMethod, PaymentStatus } from '@/features/orders/types';

export type PaymentRealtimePayload = {
  amount: number;
  method: PaymentMethod;
  orderId: string;
  orderStatus: Order["status"];
  paidAt: string | null;
  paymentId: string;
  paymentStatus: PaymentStatus;
};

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
  providerPaymentId: string | null;
  paymentLinkId: string | null;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: string;
  qrCodeUrl: string | null;
  qrCode: string | null;
  checkoutUrl: string | null;
  transactionId: string | null;
  providerRef: string | null;
  providerResponse: unknown;
  providerRaw: unknown;
  expiredAt: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  manualQr?: {
    accountName: string | null;
    accountNumber: string;
    amount: number;
    bankCode: string;
    transferContent: string;
  } | null;
  order?: Order;
  logs?: PaymentLog[];
};
