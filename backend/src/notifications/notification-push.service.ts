import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Notification, Prisma, UserStatus } from '@prisma/client';
import webpush, { type PushSubscription, type WebPushError } from 'web-push';
import { PrismaService } from '../prisma/prisma.service';
import { SubscribePushDto } from './dto/push-subscription.dto';
import { normalizeNotificationLinkUrl } from './notification-link';

type PushPayload = {
  badge: string;
  body: string;
  data: {
    notificationId: string;
    type: string;
  };
  icon: string;
  tag: string;
  title: string;
  url: string;
};

@Injectable()
export class NotificationPushService implements OnModuleInit {
  private readonly logger = new Logger(NotificationPushService.name);
  private readonly publicKey?: string;
  private readonly privateKey?: string;
  private readonly subject: string;
  private enabled = false;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.publicKey = this.normalizeConfig(
      this.configService.get<string>('VAPID_PUBLIC_KEY'),
    );
    this.privateKey = this.normalizeConfig(
      this.configService.get<string>('VAPID_PRIVATE_KEY'),
    );
    this.subject = this.getVapidSubject();
  }

  onModuleInit() {
    if (!this.publicKey || !this.privateKey) {
      this.logger.warn(
        'Web Push is disabled because VAPID_PUBLIC_KEY or VAPID_PRIVATE_KEY is missing.',
      );
      return;
    }

    try {
      webpush.setVapidDetails(this.subject, this.publicKey, this.privateKey);
      this.enabled = true;
    } catch (error) {
      this.logger.warn(
        `Web Push is disabled because VAPID configuration is invalid: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
      );
    }
  }

  getStatus(userId: string, endpoint?: string) {
    return this.prisma.pushSubscription
      .count({
        where: {
          userId,
          endpoint: endpoint?.trim() || undefined,
        },
      })
      .then((count) => ({
        configured: this.isConfigured(),
        enabled: count > 0,
        isConfigured: this.isConfigured(),
        publicKey: this.isConfigured() ? (this.publicKey ?? null) : null,
        subscriptions: count,
      }));
  }

  async subscribe(userId: string, dto: SubscribePushDto, userAgent?: string) {
    if (!this.isConfigured()) {
      return {
        configured: false,
        enabled: false,
        isConfigured: false,
        publicKey: null,
      };
    }

    const expirationTime =
      typeof dto.expirationTime === 'number'
        ? new Date(dto.expirationTime)
        : null;

    await this.prisma.pushSubscription.upsert({
      where: { endpoint: dto.endpoint },
      create: {
        userId,
        endpoint: dto.endpoint,
        p256dh: dto.keys.p256dh,
        auth: dto.keys.auth,
        browser: dto.browser,
        deviceName: dto.deviceName,
        expirationTime,
        lastUsedAt: new Date(),
        userAgent: userAgent ? userAgent.slice(0, 512) : undefined,
      },
      update: {
        userId,
        p256dh: dto.keys.p256dh,
        auth: dto.keys.auth,
        browser: dto.browser,
        deviceName: dto.deviceName,
        expirationTime,
        lastUsedAt: new Date(),
        userAgent: userAgent ? userAgent.slice(0, 512) : undefined,
      },
    });

    return this.getStatus(userId, dto.endpoint);
  }

  async unsubscribe(userId: string, endpoint: string) {
    await this.prisma.pushSubscription.deleteMany({
      where: { userId, endpoint },
    });

    return { enabled: false };
  }

  async sendNotification(notification: Notification) {
    if (!this.isConfigured()) return;

    try {
      const where = this.getSubscriptionWhere(notification);
      if (!where) return;

      const subscriptions = await this.prisma.pushSubscription.findMany({
        where,
        select: {
          auth: true,
          endpoint: true,
          id: true,
          p256dh: true,
        },
      });
      if (!subscriptions.length) return;

      const payload = JSON.stringify(this.toPushPayload(notification));
      const results = await Promise.allSettled(
        subscriptions.map((subscription) =>
          webpush.sendNotification(
            this.toWebPushSubscription(subscription),
            payload,
          ),
        ),
      );

      const staleIds = subscriptions
        .filter((_, index) => this.isGonePushError(results[index]))
        .map((subscription) => subscription.id);

      if (staleIds.length) {
        await this.prisma.pushSubscription.deleteMany({
          where: { id: { in: staleIds } },
        });
        this.logger.debug(
          `Removed ${staleIds.length} stale push subscriptions.`,
        );
      }
    } catch (error) {
      this.logger.warn(
        `Failed to send web push notification ${notification.id}: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
      );
    }
  }

  private isConfigured() {
    return this.enabled;
  }

  private getSubscriptionWhere(
    notification: Notification,
  ): Prisma.PushSubscriptionWhereInput | null {
    if (notification.userId) {
      return {
        userId: notification.userId,
        user: { deletedAt: null, status: UserStatus.ACTIVE },
      };
    }

    if (notification.role) {
      return {
        user: {
          deletedAt: null,
          role: notification.role,
          status: UserStatus.ACTIVE,
        },
      };
    }

    return null;
  }

  private toPushPayload(notification: Notification): PushPayload {
    return {
      badge: '/web-app-manifest-192x192.png',
      body: notification.message,
      data: {
        notificationId: notification.id,
        type: notification.type,
      },
      icon: '/web-app-manifest-192x192.png',
      tag: notification.linkUrl ?? notification.id,
      title: notification.title,
      url: normalizeNotificationLinkUrl(notification.linkUrl),
    };
  }

  private toWebPushSubscription(subscription: {
    auth: string;
    endpoint: string;
    p256dh: string;
  }): PushSubscription {
    return {
      endpoint: subscription.endpoint,
      keys: {
        auth: subscription.auth,
        p256dh: subscription.p256dh,
      },
    };
  }

  private isGonePushError(result: PromiseSettledResult<unknown>) {
    if (result.status !== 'rejected') return false;
    const error = result.reason as Partial<WebPushError>;
    return error.statusCode === 404 || error.statusCode === 410;
  }

  private normalizeConfig(value?: string | null) {
    return value?.trim().replace(/^["']|["']$/g, '') || undefined;
  }

  private getVapidSubject() {
    const subject = this.normalizeConfig(
      this.configService.get<string>('VAPID_SUBJECT'),
    );
    if (subject) return subject;

    const smtpFrom = this.normalizeConfig(
      this.configService.get<string>('SMTP_FROM'),
    );
    const email = smtpFrom?.match(/<([^>]+)>/)?.[1] ?? smtpFrom;
    return email ? `mailto:${email}` : 'mailto:no-reply@smartorder.local';
  }
}
