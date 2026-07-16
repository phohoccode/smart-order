export type UserStatus = "ACTIVE" | "INACTIVE" | "LOCKED";

export type DeliveryZone = {
  id: string;
  name: string;
  description: string | null;
  deliveryFee: string | null;
  isActive: boolean;
  centerAddress: string | null;
  latitude: string | null;
  longitude: string | null;
  radiusKm: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedDeliveryZone = {
  items: DeliveryZone[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CustomerAddress = {
  id: string;
  customerId: string;
  receiverName: string;
  phone: string;
  addressLine: string;
  note: string | null;
  isDefault: boolean;
  deliveryZoneId: string;
  deliveryZone: DeliveryZone;
  isDeliveryZoneAvailable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedCustomerAddress = {
  items: CustomerAddress[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CustomerProfile = {
  id: string;
  userId: string;
  note: string | null;
  totalSpent: string;
  totalOrders: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: UserStatus;
  isVip: boolean;
  createdAt: string;
  updatedAt: string;
  customerProfile: CustomerProfile | null;
  addresses: CustomerAddress[];
  _count?: { orders: number };
};

export type PaginatedCustomer = {
  items: Customer[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CustomerOrder = {
  id: string;
  orderCode: string;
  status: string;
  paymentStatus: string;
  totalAmount: string;
  createdAt: string;
};
