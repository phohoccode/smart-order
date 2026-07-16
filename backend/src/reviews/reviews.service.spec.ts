import { BadRequestException, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ReviewsService } from './reviews.service';

describe('ReviewsService', () => {
  const prisma = {
    orderItem: { findFirst: jest.fn() },
    product: { findFirst: jest.fn() },
    review: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  };
  const service = new ReviewsService(prisma as unknown as PrismaService);
  const dto = {
    orderId: 'order-1',
    orderItemId: 'order-item-1',
    rating: 5,
    comment: '  Rất ngon  ',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    prisma.orderItem.findFirst.mockResolvedValue({ productId: 'product-1' });
    prisma.product.findFirst.mockResolvedValue({ id: 'product-1' });
    prisma.review.findUnique.mockResolvedValue(null);
    prisma.review.create.mockResolvedValue({
      id: 'review-1',
      productId: 'product-1',
      rating: 5,
      comment: 'Rất ngon',
    });
  });

  it('creates a review from the owned completed order item', async () => {
    await expect(service.create('customer-1', dto)).resolves.toMatchObject({
      id: 'review-1',
      productId: 'product-1',
    });

    expect(prisma.orderItem.findFirst).toHaveBeenCalledWith({
      where: {
        id: 'order-item-1',
        orderId: 'order-1',
        status: 'ACTIVE',
        order: {
          customerId: 'customer-1',
          status: 'COMPLETED',
        },
      },
      select: { productId: true },
    });
    expect(prisma.review.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          customerId: 'customer-1',
          orderId: 'order-1',
          productId: 'product-1',
          rating: 5,
          comment: 'Rất ngon',
        },
      }),
    );
  });

  it('rejects an item outside the customer completed order', async () => {
    prisma.orderItem.findFirst.mockResolvedValue(null);

    await expect(service.create('customer-1', dto)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(prisma.review.create).not.toHaveBeenCalled();
  });

  it('rejects a review that already exists for the order product', async () => {
    prisma.review.findUnique.mockResolvedValue({ id: 'review-existing' });

    await expect(service.create('customer-1', dto)).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(prisma.review.create).not.toHaveBeenCalled();
  });

  it('maps a concurrent unique constraint failure to conflict', async () => {
    prisma.review.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Duplicate review', {
        code: 'P2002',
        clientVersion: 'test',
      }),
    );

    await expect(service.create('customer-1', dto)).rejects.toBeInstanceOf(
      ConflictException,
    );
  });
});
