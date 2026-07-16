import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Notification, Prisma, UserRole } from '@prisma/client';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { SubscribePushDto } from './dto/push-subscription.dto';
import { QueryNotificationsDto } from './dto/query-notifications.dto';
import { NotificationPushService } from './notification-push.service';
import { NotificationsGateway } from './notifications.gateway';
import { normalizeNotificationLinkUrl } from './notification-link';

type NotificationRecipient = {
  role: UserRole;
  userId: string;
};

type NotificationWriter = Pick<
  Prisma.TransactionClient,
  'notification' | 'user'
>;

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsGateway: NotificationsGateway,
    private readonly notificationPushService: NotificationPushService,
  ) {}

  async findMine(
    recipient: NotificationRecipient,
    query: QueryNotificationsDto = {},
  ) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });
    const where: Prisma.NotificationWhereInput = {
      receipts: {
        some: {
          userId: recipient.userId,
          readAt: query.unread === 'true' ? null : undefined,
        },
      },
    };

    const [items, total, unread] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        where,
        include: {
          receipts: { where: { userId: recipient.userId }, take: 1 },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.notification.count({ where }),
      this.prisma.notification.count({
        where: {
          receipts: { some: { userId: recipient.userId, readAt: null } },
        },
      }),
    ]);

    return {
      items: items.map((item) => this.toRecipientItem(item)),
      unread,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findAll(query: QueryNotificationsDto = {}) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });
    const search = query.search?.trim();
    const where: Prisma.NotificationWhereInput = {
      role: query.role,
      readAt: query.unread === 'true' ? null : undefined,
      OR: search
        ? [
            { title: { contains: search } },
            { message: { contains: search } },
            { type: { contains: search } },
          ]
        : undefined,
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.notification.count({ where }),
    ]);

    return { items, meta: buildPaginationMeta({ page, limit }, total) };
  }

  async create(dto: CreateNotificationDto) {
    if (!dto.userId && !dto.role) {
      throw new BadRequestException(
        'Cần chọn người nhận hoặc vai trò nhận thông báo.',
      );
    }
    if (dto.userId && dto.role) {
      throw new BadRequestException(
        'Chỉ chọn một trong hai: người nhận hoặc vai trò.',
      );
    }

    const notification = await this.createRecord(this.prisma, dto);
    this.notificationsGateway.emitCreated(notification);
    void this.notificationPushService.sendNotification(notification);
    return notification;
  }

  emitCreated(notification: Notification) {
    this.notificationsGateway.emitCreated(notification);
    void this.notificationPushService.sendNotification(notification);
  }

  async createRecord(writer: NotificationWriter, dto: CreateNotificationDto) {
    const recipientIds = await this.resolveRecipientIds(writer, dto);

    return writer.notification.create({
      data: {
        userId: dto.userId,
        role: dto.role,
        title: dto.title,
        message: dto.message,
        type: dto.type ?? 'INFO',
        linkUrl: dto.linkUrl
          ? normalizeNotificationLinkUrl(dto.linkUrl)
          : undefined,
        receipts: {
          createMany: {
            data: recipientIds.map((userId) => ({ userId })),
            skipDuplicates: true,
          },
        },
      },
    });
  }

  getPushStatus(userId: string, endpoint?: string) {
    return this.notificationPushService.getStatus(userId, endpoint);
  }

  subscribePush(userId: string, dto: SubscribePushDto, userAgent?: string) {
    return this.notificationPushService.subscribe(userId, dto, userAgent);
  }

  unsubscribePush(userId: string, endpoint: string) {
    return this.notificationPushService.unsubscribe(userId, endpoint);
  }

  async markRead(recipient: NotificationRecipient, id: string) {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id,
        receipts: { some: { userId: recipient.userId } },
      },
    });
    if (!notification) throw new NotFoundException('Thông báo không tồn tại.');

    await this.prisma.notificationReceipt.updateMany({
      where: { notificationId: id, userId: recipient.userId, readAt: null },
      data: { readAt: new Date() },
    });
    const receipt = await this.prisma.notificationReceipt.findUniqueOrThrow({
      where: {
        notificationId_userId: { notificationId: id, userId: recipient.userId },
      },
    });
    const updated = { ...notification, readAt: receipt.readAt };
    this.notificationsGateway.emitRead(recipient.userId, updated);
    return updated;
  }

  async markAllRead(recipient: NotificationRecipient) {
    const result = await this.prisma.notificationReceipt.updateMany({
      where: {
        userId: recipient.userId,
        readAt: null,
      },
      data: { readAt: new Date() },
    });

    const payload = {
      role: recipient.role,
      userId: recipient.userId,
      updated: result.count,
    };
    this.notificationsGateway.emitReadAll(payload);
    return { updated: result.count };
  }

  private async resolveRecipientIds(
    writer: NotificationWriter,
    dto: CreateNotificationDto,
  ) {
    if (dto.userId) {
      const user = await writer.user.findFirst({
        where: { id: dto.userId, deletedAt: null, status: 'ACTIVE' },
        select: { id: true },
      });
      if (!user) throw new NotFoundException('Người nhận không tồn tại.');
      return [user.id];
    }

    const users = await writer.user.findMany({
      where: { role: dto.role, deletedAt: null, status: 'ACTIVE' },
      select: { id: true },
    });
    return users.map((user) => user.id);
  }

  private toRecipientItem<
    T extends Notification & { receipts: Array<{ readAt: Date | null }> },
  >(notification: T) {
    const { receipts, ...item } = notification;
    return { ...item, readAt: receipts[0]?.readAt ?? null };
  }
}
