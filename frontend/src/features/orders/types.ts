export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'DELIVERING' | 'COMPLETED' | 'CANCELLED';
export type PaymentMethod = 'CASH' | 'QR' | 'PAYOS';
export type PaymentStatus = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
export type OrderItemStatus = 'ACTIVE' | 'CANCELLED';

export type OrderRealtimePayload = {
  orderId: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  updatedAt: string;
};

export type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  price: string;
  quantity: number;
  status: OrderItemStatus;
  cancelReason: string | null;
};

export type OrderHistory = {
  id: string;
  action: string;
  oldStatus: string | null;
  newStatus: string | null;
  note: string | null;
  createdAt: string;
};

export type OrderReview = {
  id: string;
  productId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
};

export type Order = {
  id: string;
  orderCode: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod | null;
  paymentStatus: PaymentStatus;
  customerName: string | null;
  customerPhone: string | null;
  receiverName: string | null;
  receiverPhone: string | null;
  deliveryAddressText: string | null;
  deliveryZoneName: string | null;
  note: string | null;
  subtotalAmount: string;
  deliveryFee: string;
  totalAmount: string;
  createdAt: string;
  items: OrderItem[];
  histories: OrderHistory[];
  reviews?: OrderReview[];
  customer?: { id: string; name: string; email: string | null; phone: string | null } | null;
};

export type PaginatedOrders = {
  items: Order[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
