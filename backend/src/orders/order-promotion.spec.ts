import { ConflictException } from '@nestjs/common';
import { claimPromotionUsage } from './order-promotion';

describe('claimPromotionUsage', () => {
  it('allows only one request to claim the last usage', async () => {
    let remaining = 1;
    const writer = {
      promotion: {
        updateMany: jest.fn().mockImplementation(() => {
          if (remaining === 0) return Promise.resolve({ count: 0 });
          remaining -= 1;
          return Promise.resolve({ count: 1 });
        }),
      },
    };

    const results = await Promise.allSettled(
      Array.from({ length: 10 }, () =>
        claimPromotionUsage(writer as never, {
          id: 'promotion-1',
          usageLimit: 1,
        }),
      ),
    );

    expect(
      results.filter((result) => result.status === 'fulfilled'),
    ).toHaveLength(1);
    const rejected = results.filter(
      (result): result is PromiseRejectedResult => result.status === 'rejected',
    );
    expect(rejected).toHaveLength(9);
    expect(
      rejected.every((result) => result.reason instanceof ConflictException),
    ).toBe(true);
  });

  it('does not add a limit predicate for unlimited promotions', async () => {
    const writer = {
      promotion: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
    };

    await claimPromotionUsage(writer as never, {
      id: 'promotion-1',
      usageLimit: null,
    });

    expect(writer.promotion.updateMany).toHaveBeenCalledWith({
      where: { id: 'promotion-1', isActive: true, deletedAt: null },
      data: { usedCount: { increment: 1 } },
    });
  });
});
