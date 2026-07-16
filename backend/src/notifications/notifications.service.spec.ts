import { UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationPushService } from './notification-push.service';
import { NotificationsGateway } from './notifications.gateway';
import { NotificationsService } from './notifications.service';

const notification = {
  id: 'notification-1',
  userId: null,
  role: UserRole.STAFF,
  title: 'Đơn hàng mới',
  message: 'Có đơn hàng mới.',
  type: 'ORDER',
  linkUrl: '/staff/orders/order-1',
  readAt: null,
  createdAt: new Date('2026-07-15T00:00:00.000Z'),
};

function createService() {
  const prisma = {
    $transaction: jest.fn((operations: Array<Promise<unknown>>) =>
      Promise.all(operations),
    ),
    notification: {
      count: jest.fn(),
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
    },
    notificationReceipt: {
      findUniqueOrThrow: jest.fn(),
      updateMany: jest.fn(),
    },
    user: { findFirst: jest.fn(), findMany: jest.fn() },
  };
  const gateway = {
    emitCreated: jest.fn(),
    emitRead: jest.fn(),
    emitReadAll: jest.fn(),
  };
  const push = { sendNotification: jest.fn() };
  const service = new NotificationsService(
    prisma as unknown as PrismaService,
    gateway as unknown as NotificationsGateway,
    push as unknown as NotificationPushService,
  );
  return { gateway, prisma, service };
}

describe('NotificationsService recipient receipts', () => {
  it('fans a role notification out to active users when it is created', async () => {
    const { prisma, service } = createService();
    prisma.user.findMany.mockResolvedValue([
      { id: 'staff-1' },
      { id: 'staff-2' },
    ]);
    prisma.notification.create.mockResolvedValue(notification);

    await service.createRecord(prisma as never, {
      role: UserRole.STAFF,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      linkUrl: notification.linkUrl,
    });

    expect(prisma.notification.create).toHaveBeenCalledWith({
      data: {
        userId: undefined,
        role: UserRole.STAFF,
        title: notification.title,
        message: notification.message,
        type: notification.type,
        linkUrl: notification.linkUrl,
        receipts: {
          createMany: {
            data: [{ userId: 'staff-1' }, { userId: 'staff-2' }],
            skipDuplicates: true,
          },
        },
      },
    });
  });

  it('marks only the requesting user receipt as read', async () => {
    const { gateway, prisma, service } = createService();
    const readAt = new Date('2026-07-15T01:00:00.000Z');
    prisma.notification.findFirst.mockResolvedValue(notification);
    prisma.notificationReceipt.updateMany.mockResolvedValue({ count: 1 });
    prisma.notificationReceipt.findUniqueOrThrow.mockResolvedValue({ readAt });

    await expect(
      service.markRead(
        { userId: 'staff-1', role: UserRole.STAFF },
        notification.id,
      ),
    ).resolves.toEqual(expect.objectContaining({ readAt }));

    expect(prisma.notificationReceipt.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          notificationId: notification.id,
          userId: 'staff-1',
          readAt: null,
        },
      }),
    );
    expect(gateway.emitRead).toHaveBeenCalledWith(
      'staff-1',
      expect.objectContaining({ id: notification.id, readAt }),
    );
  });

  it('returns read state from the current user receipt', async () => {
    const { prisma, service } = createService();
    const readAt = new Date('2026-07-15T01:00:00.000Z');
    prisma.notification.findMany.mockResolvedValue([
      { ...notification, receipts: [{ readAt }] },
    ]);
    prisma.notification.count.mockResolvedValueOnce(1).mockResolvedValueOnce(0);

    const result = await service.findMine(
      { userId: 'staff-1', role: UserRole.STAFF },
      { page: 1, limit: 10 },
    );

    expect(result.items).toEqual([
      expect.objectContaining({ id: notification.id, readAt }),
    ]);
    expect(result.unread).toBe(0);
  });
});
