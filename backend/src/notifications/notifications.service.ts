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

type NotificationRecipient = {
  role: UserRole;
  userId: string;
};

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
      OR: [{ userId: recipient.userId }, { role: recipient.role }],
      readAt: query.unread === 'true' ? null : undefined,
    };

    const [items, total, unread] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.notification.count({ where }),
      this.prisma.notification.count({
        where: {
          OR: [{ userId: recipient.userId }, { role: recipient.role }],
          readAt: null,
        },
      }),
    ]);

    return {
      items,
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

    if (dto.userId) {
      const user = await this.prisma.user.findFirst({
        where: { id: dto.userId, deletedAt: null },
      });
      if (!user) throw new NotFoundException('Người nhận không tồn tại.');
    }

    const notification = await this.prisma.notification.create({
      data: {
        userId: dto.userId,
        role: dto.role,
        title: dto.title,
        message: dto.message,
        type: dto.type ?? 'INFO',
        linkUrl: dto.linkUrl,
      },
    });
    this.notificationsGateway.emitCreated(notification);
    void this.notificationPushService.sendNotification(notification);
    return notification;
  }

  emitCreated(notification: Notification) {
    this.notificationsGateway.emitCreated(notification);
    void this.notificationPushService.sendNotification(notification);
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
        OR: [{ userId: recipient.userId }, { role: recipient.role }],
      },
    });
    if (!notification) throw new NotFoundException('Thông báo không tồn tại.');

    const updated = await this.prisma.notification.update({
      where: { id },
      data: { readAt: notification.readAt ?? new Date() },
    });
    this.notificationsGateway.emitRead(updated);
    return updated;
  }

  async markAllRead(recipient: NotificationRecipient) {
    const result = await this.prisma.notification.updateMany({
      where: {
        OR: [{ userId: recipient.userId }, { role: recipient.role }],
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
}
