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
