export type DiscountType = 'PERCENT' | 'FIXED_AMOUNT';

export type Promotion = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  discountType: DiscountType;
  discountValue: string;
  minOrderValue: string | null;
  usageLimit: number | null;
  usedCount: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  vipOnly: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AvailablePromotion = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  discountType: DiscountType;
  discountValue: number;
  minOrderAmount: number | null;
  expiresAt: string;
};

export type AvailablePromotionsResponse = {
  items: AvailablePromotion[];
};

export type PaginatedPromotion = {
  items: Promotion[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type AppliedPromotion = {
  promotion: Promotion;
  discountAmount: number;
  finalAmount: number;
};
