import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, randomUUID } from 'node:crypto';
import { PaymentMethod, PaymentStatus, Prisma, UserRole } from '@prisma/client';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser } from '../common/types/auth-user';
import { SettingsService } from '../settings/settings.service';
import { buildTransferContent } from '../settings/transfer-content';
import { CashPaymentDto } from './dto/cash-payment.dto';
import { CreateQrPaymentDto } from './dto/create-qr-payment.dto';
import { PayosWebhookDto } from './dto/payos-webhook.dto';

const paymentInclude = {
  order: true,
  logs: { orderBy: { createdAt: 'desc' as const } },
} satisfies Prisma.PaymentInclude;

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    private readonly mail: MailService,
    private readonly settingsService: SettingsService,
  ) {}

  async createQrPayment(user: AuthUser, dto: CreateQrPaymentDto) {
    const settings = await this.settingsService.findAll();
    if (!settings.qrPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức thanh toán QR hiện đang tạm tắt.',
      );
    }
    const order = await this.findAccessibleOrder(user, dto.orderId);
    if (order.paymentStatus === PaymentStatus.PAID)
      throw new BadRequestException('Order is already paid.');

    const usesPayos = order.paymentMethod === PaymentMethod.PAYOS;
    if (usesPayos && !settings.payosPaymentEnabled) {
      throw new BadRequestException('PayOS hiện đang tạm tắt.');
    }

    const provider = usesPayos ? 'PAYOS' : 'QR';
    const providerRef = `${provider}-${order.orderCode}-${Date.now()}`;
    const transactionId = randomUUID();
    const publicBase =
      this.config.get<string>('FRONTEND_URL') ?? 'http://localhost:3000';
    const returnUrl =
      this.config.get<string>('PAYMENT_RETURN_URL') ??
      `${publicBase}/orders/${order.id}/payment`;
    const cancelUrl =
      this.config.get<string>('PAYMENT_CANCEL_URL') ?? `${publicBase}/checkout`;
    const checkoutUrl = `${returnUrl}?providerRef=${encodeURIComponent(providerRef)}&cancelUrl=${encodeURIComponent(cancelUrl)}`;
    const qrPayload = buildTransferContent(settings.defaultTransferContent, {
      amount: String(order.totalAmount),
      orderCode: order.orderCode,
      providerRef,
    });
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrPayload)}`;

    const payment = await this.prisma.$transaction(async (tx) => {
      const created = await tx.payment.create({
        data: {
          orderId: order.id,
          provider,
          method: usesPayos ? PaymentMethod.PAYOS : PaymentMethod.QR,
          status: PaymentStatus.PENDING,
          amount: order.totalAmount,
          checkoutUrl,
          qrCodeUrl,
          transactionId,
          providerRef,
          logs: {
            create: {
              eventType: 'QR_CREATED',
              payload: { providerRef, checkoutUrl, qrCodeUrl, qrPayload },
            },
          },
        },
      });

      await tx.order.update({
        where: { id: order.id },
        data: {
          paymentMethod: usesPayos ? PaymentMethod.PAYOS : PaymentMethod.QR,
          paymentStatus: PaymentStatus.PENDING,
        },
      });

      return created;
    });

    return this.findPayment(payment.id);
  }

  async findByOrder(user: AuthUser, orderId: string) {
    await this.findAccessibleOrder(user, orderId);
    return this.prisma.payment.findMany({
      where: { orderId },
      include: paymentInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async payCash(user: AuthUser, dto: CashPaymentDto) {
    const settings = await this.settingsService.findAll();
    if (!settings.cashPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức thanh toán tiền mặt hiện đang tạm tắt.',
      );
    }
    if (user.role !== UserRole.ADMIN && user.role !== UserRole.STAFF)
      throw new ForbiddenException('Only staff can confirm cash payment.');
    const order = await this.findAccessibleOrder(user, dto.orderId);
    if (order.paymentStatus === PaymentStatus.PAID) {
      throw new BadRequestException('Order is already paid.');
    }
    const total = Number(order.totalAmount);
    if (dto.cashReceived < total)
      throw new BadRequestException('Cash received is less than order total.');

    const changeAmount = dto.cashReceived - total;
    const payment = await this.prisma.$transaction(async (tx) => {
      const created = await tx.payment.create({
        data: {
          orderId: order.id,
          provider: 'CASH',
          method: PaymentMethod.CASH,
          status: PaymentStatus.PAID,
          amount: order.totalAmount,
          paidAt: new Date(),
          logs: {
            create: {
              eventType: 'CASH_PAID',
              payload: { cashReceived: dto.cashReceived, changeAmount },
            },
          },
        },
      });

      await tx.order.update({
        where: { id: order.id },
        data: {
          paymentMethod: PaymentMethod.CASH,
          paymentStatus: PaymentStatus.PAID,
          cashReceived: dto.cashReceived,
          changeAmount,
        },
      });

      return created;
    });

    await this.notifyPaymentSuccess(payment.orderId, total);
    return this.findPayment(payment.id);
  }

  async handlePayosWebhook(dto: PayosWebhookDto) {
    this.verifyChecksum(dto);
    const payment = await this.prisma.payment.findFirst({
      where: { providerRef: dto.providerRef },
      include: { order: true },
    });
    if (!payment) throw new NotFoundException('Payment not found.');
    if (payment.provider !== 'PAYOS') {
      throw new BadRequestException('Payment provider does not match webhook.');
    }
    if (
      dto.amount !== undefined &&
      Number(payment.amount) !== Number(dto.amount)
    ) {
      throw new BadRequestException('Payment amount does not match.');
    }
    if (payment.status === PaymentStatus.PAID) {
      if (dto.status !== 'PAID') {
        throw new BadRequestException('Paid payment cannot be reverted.');
      }
      return this.findPayment(payment.id);
    }

    const nextStatus =
      dto.status === 'PAID'
        ? PaymentStatus.PAID
        : dto.status === 'FAILED'
          ? PaymentStatus.FAILED
          : PaymentStatus.CANCELLED;

    const updated = await this.prisma.$transaction(async (tx) => {
      const currentPayment = await tx.payment.findUnique({
        where: { id: payment.id },
      });
      if (!currentPayment) throw new NotFoundException('Payment not found.');
      if (currentPayment.status === PaymentStatus.PAID) {
        return currentPayment;
      }

      const result = await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: nextStatus,
          transactionId: dto.transactionId ?? payment.transactionId,
          paidAt:
            nextStatus === PaymentStatus.PAID ? new Date() : payment.paidAt,
          logs: {
            create: {
              eventType: `PAYOS_${dto.status}`,
              payload: dto as unknown as Prisma.InputJsonObject,
            },
          },
        },
      });

      if (payment.order.paymentStatus !== PaymentStatus.PAID) {
        await tx.order.update({
          where: { id: payment.orderId },
          data: { paymentStatus: nextStatus },
        });
      }

      return result;
    });

    if (nextStatus === PaymentStatus.PAID) {
      await this.notifyPaymentSuccess(payment.orderId, Number(payment.amount));
    }

    return this.findPayment(updated.id);
  }

  private async findAccessibleOrder(user: AuthUser, orderId: string) {
    const order = await this.prisma.order.findFirst({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found.');
    if (user.role === UserRole.CUSTOMER && order.customerId !== user.id)
      throw new ForbiddenException('Cannot access this order.');
    return order;
  }

  private async notifyPaymentSuccess(orderId: string, amount: number) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { customer: { select: { email: true } } },
    });
    if (!order) return;
    await this.mail.sendPaymentSuccess(
      order.customer?.email,
      order.orderCode,
      amount,
    );
  }

  private findPayment(id: string) {
    return this.prisma.payment.findUniqueOrThrow({
      where: { id },
      include: paymentInclude,
    });
  }

  private verifyChecksum(dto: PayosWebhookDto) {
    const key = this.config.get<string>('PAYOS_CHECKSUM_KEY');
    if (!key || key === '""') {
      throw new ForbiddenException('PayOS checksum key is not configured.');
    }
    const payload = `${dto.providerRef}|${dto.transactionId ?? ''}|${dto.status}|${dto.amount ?? ''}`;
    const expected = createHmac('sha256', key).update(payload).digest('hex');
    if (dto.checksum !== expected)
      throw new ForbiddenException('Invalid PayOS checksum.');
  }
}
