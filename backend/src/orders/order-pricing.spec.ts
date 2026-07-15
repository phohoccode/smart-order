import { DiscountType } from '@prisma/client';
import { recalculateOrderTotals } from './order-pricing';

describe('recalculateOrderTotals', () => {
  const items = [
    { price: 30_000, quantity: 2 },
    { price: 20_000, quantity: 1 },
  ];

  it('calculates an order without promotion', () => {
    expect(
      recalculateOrderTotals({
        activeItems: items,
        baseDeliveryFee: 15_000,
        freeDeliveryThreshold: 0,
        promotion: null,
      }),
    ).toEqual({
      subtotalAmount: 80_000,
      discountAmount: 0,
      deliveryFee: 15_000,
      totalAmount: 95_000,
    });
  });

  it('recalculates a percentage promotion', () => {
    expect(
      recalculateOrderTotals({
        activeItems: items,
        baseDeliveryFee: 10_000,
        freeDeliveryThreshold: 0,
        promotion: {
          discountType: DiscountType.PERCENT,
          discountValue: 50,
          minOrderValue: null,
        },
      }),
    ).toEqual({
      subtotalAmount: 80_000,
      discountAmount: 45_000,
      deliveryFee: 10_000,
      totalAmount: 45_000,
    });
  });

  it('caps a fixed discount at the subtotal', () => {
    expect(
      recalculateOrderTotals({
        activeItems: [{ price: 20_000, quantity: 1 }],
        baseDeliveryFee: 0,
        freeDeliveryThreshold: 0,
        promotion: {
          discountType: DiscountType.FIXED_AMOUNT,
          discountValue: 50_000,
          minOrderValue: null,
        },
      }),
    ).toEqual({
      subtotalAmount: 20_000,
      discountAmount: 20_000,
      deliveryFee: 0,
      totalAmount: 0,
    });
  });

  it('removes a promotion below its minimum order value', () => {
    expect(
      recalculateOrderTotals({
        activeItems: [{ price: 40_000, quantity: 1 }],
        baseDeliveryFee: 10_000,
        freeDeliveryThreshold: 0,
        promotion: {
          discountType: DiscountType.FIXED_AMOUNT,
          discountValue: 10_000,
          minOrderValue: 60_000,
        },
      }),
    ).toEqual({
      subtotalAmount: 40_000,
      discountAmount: 0,
      deliveryFee: 10_000,
      totalAmount: 50_000,
    });
  });

  it('reapplies delivery fee below the free-delivery threshold', () => {
    expect(
      recalculateOrderTotals({
        activeItems: [{ price: 40_000, quantity: 1 }],
        baseDeliveryFee: 12_000,
        freeDeliveryThreshold: 50_000,
        promotion: null,
      }),
    ).toEqual({
      subtotalAmount: 40_000,
      discountAmount: 0,
      deliveryFee: 12_000,
      totalAmount: 52_000,
    });
  });

  it('never returns a negative total', () => {
    const result = recalculateOrderTotals({
      activeItems: [],
      baseDeliveryFee: 0,
      freeDeliveryThreshold: 0,
      promotion: {
        discountType: DiscountType.FIXED_AMOUNT,
        discountValue: 100_000,
        minOrderValue: null,
      },
    });

    expect(result.totalAmount).toBe(0);
    expect(result.subtotalAmount - result.discountAmount + result.deliveryFee).toBe(
      result.totalAmount,
    );
  });
});
