import { ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

type PromotionClaim = {
  id: string;
  usageLimit: number | null;
};

type PromotionWriter = Pick<Prisma.TransactionClient, 'promotion'>;

export async function claimPromotionUsage(
  writer: PromotionWriter,
  promotion: PromotionClaim,
) {
  const claim = await writer.promotion.updateMany({
    where: {
      id: promotion.id,
      isActive: true,
      deletedAt: null,
      ...(promotion.usageLimit === null
        ? {}
        : { usedCount: { lt: promotion.usageLimit } }),
    },
    data: { usedCount: { increment: 1 } },
  });

  if (claim.count !== 1) {
    throw new ConflictException(
      'Mã khuyến mãi đã hết lượt sử dụng hoặc vừa thay đổi.',
    );
  }
}
