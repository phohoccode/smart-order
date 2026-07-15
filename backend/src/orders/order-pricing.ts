import { DiscountType } from '@prisma/client';

export type OrderPricingItem = {
  price: number;
  quantity: number;
};

export type OrderPromotionSnapshot = {
  discountType: DiscountType;
  discountValue: number;
  minOrderValue: number | null;
};

export type RecalculateOrderTotalsInput = {
  activeItems: OrderPricingItem[];
  baseDeliveryFee: number;
  freeDeliveryThreshold: number;
  promotion: OrderPromotionSnapshot | null;
};

export type OrderTotals = {
  deliveryFee: number;
  discountAmount: number;
  subtotalAmount: number;
  totalAmount: number;
};

export function recalculateOrderTotals({
  activeItems,
  baseDeliveryFee,
  freeDeliveryThreshold,
  promotion,
}: RecalculateOrderTotalsInput): OrderTotals {
  const subtotalAmount = activeItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const deliveryFee =
    freeDeliveryThreshold > 0 && subtotalAmount >= freeDeliveryThreshold
      ? 0
      : Math.max(0, baseDeliveryFee);
  const promotionBaseAmount = subtotalAmount + deliveryFee;
  const promotionEligible =
    promotion !== null &&
    (promotion.minOrderValue === null ||
      promotionBaseAmount >= promotion.minOrderValue);
  const discountAmount = promotionEligible
    ? promotion.discountType === DiscountType.PERCENT
      ? Math.min(
          promotionBaseAmount,
          Math.round((promotionBaseAmount * promotion.discountValue) / 100),
        )
      : Math.min(promotionBaseAmount, promotion.discountValue)
    : 0;
  const totalAmount = Math.max(
    0,
    subtotalAmount - discountAmount + deliveryFee,
  );

  return {
    deliveryFee,
    discountAmount,
    subtotalAmount,
    totalAmount,
  };
}
