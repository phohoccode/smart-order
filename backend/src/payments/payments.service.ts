import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { PayOS, PayOSError } from '@payos/node';
import type { PaymentLinkStatus } from '@payos/node';
import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Prisma,
  UserRole,
} from '@prisma/client';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser } from '../common/types/auth-user';
import { SettingsService } from '../settings/settings.service';
import { buildTransferContent } from '../settings/transfer-content';
import { OrdersGateway } from '../orders/orders.gateway';
import { CashPaymentDto } from './dto/cash-payment.dto';
import { PayosWebhookDto } from './dto/payos-webhook.dto';
import { PaymentsGateway } from './payments.gateway';
import { buildVietQrPayload } from './vietqr';

const paymentInclude = {
  order: true,
  logs: { orderBy: { createdAt: 'desc' as const } },
} satisfies Prisma.PaymentInclude;

const accessibleOrderInclude = {
  customer: { select: { id: true, name: true, email: true, phone: true } },
  items: true,
} satisfies Prisma.OrderInclude;

type AccessibleOrder = Prisma.OrderGetPayload<{
  include: typeof accessibleOrderInclude;
}>;

const MANUAL_QR_PROVIDER = 'MANUAL_QR';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    private readonly mail: MailService,
    private readonly settingsService: SettingsService,
    private readonly paymentsGateway: PaymentsGateway,
    private readonly ordersGateway: OrdersGateway,
  ) {}

  async createManualQrPayment(user: AuthUser, orderId: string) {
    const settings = await this.settingsService.findAll();
    const order = await this.findAccessibleOrder(user, orderId);
    this.assertPayableOrder(order);

    if (order.paymentMethod !== PaymentMethod.QR) {
      throw new BadRequestException(
        'Đơn hàng này không sử dụng chuyển khoản QR thủ công.',
      );
    }
    if (!settings.qrPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức chuyển khoản QR thủ công hiện đang tạm tắt.',
      );
    }

    const activePayment = await this.findActiveManualQrPayment(order.id);
    if (activePayment) return this.findPayment(activePayment.id);

    const manualQrConfig = this.getManualQrConfig(settings);
    const amount = Math.round(Number(order.totalAmount));
    if (amount <= 0) {
      throw new BadRequestException(
        'Payment amount must be greater than zero.',
      );
    }

    const providerRef = `${MANUAL_QR_PROVIDER}-${order.orderCode}-${Date.now()}`;
    const transferContent = buildTransferContent(
      settings.defaultTransferContent,
      {
        amount,
        orderCode: order.orderCode,
        providerRef,
      },
    );
    const qrCode = buildVietQrPayload({
      accountName: manualQrConfig.accountName,
      accountNumber: manualQrConfig.accountNumber,
      amount,
      bankCode: manualQrConfig.bankCode,
      transferContent,
    });
    const manualQrPayload = this.toJson({
      accountName: manualQrConfig.accountName,
      accountNumber: manualQrConfig.accountNumber,
      amount,
      bankCode: manualQrConfig.bankCode,
      transferContent,
    });
    const paymentSetup = await this.prisma.$transaction(async (tx) => {
      const claim = await tx.order.updateMany({
        where: {
          id: order.id,
          paymentMethod: PaymentMethod.QR,
          paymentStatus: {
            in: [
              PaymentStatus.UNPAID,
              PaymentStatus.FAILED,
              PaymentStatus.CANCELLED,
            ],
          },
          status: { not: OrderStatus.CANCELLED },
        },
        data: { paymentStatus: PaymentStatus.PENDING },
      });
      if (claim.count !== 1) {
        const existing = await tx.payment.findFirst({
          where: {
            orderId: order.id,
            provider: MANUAL_QR_PROVIDER,
            status: PaymentStatus.PENDING,
          },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });
        if (existing) return { created: false, paymentId: existing.id };
        throw new ConflictException(
          'Trạng thái thanh toán đã thay đổi. Vui lòng tải lại dữ liệu.',
        );
      }

      const payment = await tx.payment.create({
        data: {
          orderId: order.id,
          provider: MANUAL_QR_PROVIDER,
          method: PaymentMethod.QR,
          status: PaymentStatus.PENDING,
          amount: order.totalAmount,
          checkoutUrl: null,
          qrCode,
          qrCodeUrl: null,
          transactionId: randomUUID(),
          providerRef,
          providerResponse: manualQrPayload,
          providerRaw: manualQrPayload,
          logs: {
            create: {
              eventType: 'MANUAL_QR_CREATED',
              payload: manualQrPayload,
            },
          },
        },
      });
      return { created: true, paymentId: payment.id };
    });

    const result = await this.findPayment(paymentSetup.paymentId);
    if (paymentSetup.created) this.emitPaymentRealtime(result);
    return result;
  }

  async createPayosPayment(user: AuthUser, orderId: string) {
    const settings = await this.settingsService.findAll();
    const order = await this.findAccessibleOrder(user, orderId);
    if (order.paymentStatus === PaymentStatus.PAID) {
      throw new BadRequestException('Order is already paid.');
    }
    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Không thể thanh toán đơn hàng đã huỷ.');
    }

    if (order.paymentMethod !== PaymentMethod.PAYOS) {
      throw new BadRequestException('Đơn hàng này không sử dụng PayOS.');
    }

    if (!settings.payosPaymentEnabled) {
      throw new BadRequestException('PayOS hiện đang tạm tắt.');
    }

    await this.expirePendingPaymentLinks(order.id);
    const activePayment = await this.findActivePayosPayment(order.id);
    if (activePayment) return this.findPayment(activePayment.id);

    const setup = await this.prisma.$transaction(async (tx) => {
      const claim = await tx.order.updateMany({
        where: {
          id: order.id,
          paymentMethod: PaymentMethod.PAYOS,
          paymentStatus: {
            in: [
              PaymentStatus.UNPAID,
              PaymentStatus.FAILED,
              PaymentStatus.CANCELLED,
            ],
          },
          status: { not: OrderStatus.CANCELLED },
        },
        data: { paymentStatus: PaymentStatus.PENDING },
      });
      if (claim.count !== 1) {
        const existing = await tx.payment.findFirst({
          where: {
            orderId: order.id,
            provider: 'PAYOS',
            status: PaymentStatus.PENDING,
          },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });
        if (existing) return { owner: false, paymentId: existing.id };
        throw new ConflictException(
          'Trạng thái thanh toán đã thay đổi. Vui lòng tải lại dữ liệu.',
        );
      }

      const setupReference = `PAYOS-SETUP-${order.orderCode}-${randomUUID()}`;
      const payment = await tx.payment.create({
        data: {
          orderId: order.id,
          provider: 'PAYOS',
          method: PaymentMethod.PAYOS,
          status: PaymentStatus.PENDING,
          amount: order.totalAmount,
          transactionId: randomUUID(),
          providerRef: setupReference,
          logs: {
            create: {
              eventType: 'PAYOS_SETUP_STARTED',
              payload: this.toJson({ setupReference }),
            },
          },
        },
      });
      return { owner: true, paymentId: payment.id };
    });

    if (!setup.owner) {
      const existing = await this.findPayment(setup.paymentId);
      if (existing.checkoutUrl) return existing;
      throw new ConflictException(
        'Liên kết PayOS đang được thiết lập. Vui lòng thử lại sau.',
      );
    }

    let paymentLink: Awaited<
      ReturnType<PaymentsService['createPayosPaymentLink']>
    >;
    try {
      paymentLink = await this.createPayosPaymentLink(order);
    } catch (error) {
      await this.prisma.$transaction([
        this.prisma.payment.updateMany({
          where: { id: setup.paymentId, status: PaymentStatus.PENDING },
          data: { status: PaymentStatus.FAILED },
        }),
        this.prisma.order.updateMany({
          where: {
            id: order.id,
            paymentMethod: PaymentMethod.PAYOS,
            paymentStatus: PaymentStatus.PENDING,
          },
          data: { paymentStatus: PaymentStatus.FAILED },
        }),
        this.prisma.paymentLog.create({
          data: {
            paymentId: setup.paymentId,
            eventType: 'PAYOS_SETUP_FAILED',
          },
        }),
      ]);
      throw error;
    }

    const providerPaymentId = String(paymentLink.orderCode);
    const providerRef = `PAYOS-${order.orderCode}-${providerPaymentId}`;
    const expiredAt = paymentLink.expiredAt
      ? new Date(paymentLink.expiredAt * 1000)
      : this.getDefaultPayosExpiredAt();
    await this.prisma.$transaction(async (tx) => {
      const updated = await tx.payment.updateMany({
        where: { id: setup.paymentId, status: PaymentStatus.PENDING },
        data: {
          providerPaymentId,
          paymentLinkId: paymentLink.paymentLinkId,
          status: this.mapPayosStatus(paymentLink.status),
          checkoutUrl: paymentLink.checkoutUrl,
          qrCode: paymentLink.qrCode,
          qrCodeUrl: null,
          providerRef,
          expiredAt,
          providerResponse: this.toJson(paymentLink),
          providerRaw: this.toJson(paymentLink),
        },
      });
      if (updated.count !== 1) {
        throw new ConflictException(
          'Payment PayOS đã thay đổi trong lúc thiết lập.',
        );
      }

      await tx.paymentLog.create({
        data: {
          paymentId: setup.paymentId,
          eventType: 'PAYOS_LINK_CREATED',
          payload: this.toJson({
            providerPaymentId,
            paymentLinkId: paymentLink.paymentLinkId,
            checkoutUrl: paymentLink.checkoutUrl,
            expiredAt,
          }),
        },
      });
    });

    const result = await this.findPayment(setup.paymentId);
    this.emitPaymentRealtime(result);
    this.emitOrderRealtimeFromPayment(result);
    return result;
  }

  async findByOrder(user: AuthUser, orderId: string) {
    await this.expirePendingPaymentLinks(orderId);
    await this.findAccessibleOrder(user, orderId);
    const payments = await this.prisma.payment.findMany({
      where: { orderId },
      include: paymentInclude,
      orderBy: { createdAt: 'desc' },
    });

    return payments.map((payment) => this.normalizePaymentForResponse(payment));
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
      const existingPayment = await this.findPaidPayment(order.id);
      if (existingPayment) return this.findPayment(existingPayment.id);
      throw new ConflictException('Order is already paid.');
    }
    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Không thể thanh toán đơn hàng đã huỷ.');
    }
    if (order.paymentMethod !== PaymentMethod.CASH) {
      throw new ConflictException(
        'Đơn hàng không sử dụng phương thức thanh toán tiền mặt.',
      );
    }
    const total = Number(order.totalAmount);
    if (dto.cashReceived < total)
      throw new BadRequestException('Cash received is less than order total.');

    const changeAmount = dto.cashReceived - total;
    const transition = await this.prisma.$transaction(async (tx) => {
      const claimed = await tx.order.updateMany({
        where: {
          id: order.id,
          paymentMethod: PaymentMethod.CASH,
          paymentStatus: { not: PaymentStatus.PAID },
          status: { not: OrderStatus.CANCELLED },
          totalAmount: order.totalAmount,
          updatedAt: order.updatedAt,
        },
        data: {
          paymentStatus: PaymentStatus.PAID,
          cashReceived: dto.cashReceived,
          changeAmount,
        },
      });
      if (claimed.count !== 1) {
        const existing = await tx.payment.findFirst({
          where: { orderId: order.id, status: PaymentStatus.PAID },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });
        if (existing) return { paymentId: existing.id, transitioned: false };
        throw new ConflictException(
          'Đơn hàng đã thay đổi. Vui lòng tải lại dữ liệu.',
        );
      }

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

      return { paymentId: created.id, transitioned: true };
    });

    const result = await this.findPayment(transition.paymentId);
    if (transition.transitioned) {
      await this.notifyPaymentSuccess(order.id, total);
      this.emitPaymentRealtime(result);
      this.emitOrderRealtimeFromPayment(result);
    }
    return result;
  }

  async confirmManualPayment(user: AuthUser, paymentId: string) {
    if (user.role !== UserRole.ADMIN && user.role !== UserRole.STAFF) {
      throw new ForbiddenException('Only staff can confirm manual payment.');
    }

    const payment = await this.prisma.payment.findFirst({
      where: { id: paymentId, provider: MANUAL_QR_PROVIDER },
      include: { order: true },
    });
    if (!payment) throw new NotFoundException('Manual QR payment not found.');
    if (payment.method !== PaymentMethod.QR) {
      throw new BadRequestException('Payment is not manual QR.');
    }
    if (payment.status === PaymentStatus.PAID) {
      return this.findPayment(payment.id);
    }
    if (payment.status !== PaymentStatus.PENDING) {
      throw new BadRequestException(
        'Only pending manual QR payment can be confirmed.',
      );
    }
    if (payment.order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException(
        'Cannot confirm payment for cancelled order.',
      );
    }

    const transitioned = await this.prisma.$transaction(async (tx) => {
      const orderClaim = await tx.order.updateMany({
        where: {
          id: payment.orderId,
          paymentMethod: PaymentMethod.QR,
          paymentStatus: { not: PaymentStatus.PAID },
          status: { not: OrderStatus.CANCELLED },
        },
        data: { paymentStatus: PaymentStatus.PAID },
      });
      if (orderClaim.count !== 1) {
        const currentPayment = await tx.payment.findUnique({
          where: { id: payment.id },
          select: { status: true },
        });
        if (currentPayment?.status === PaymentStatus.PAID) return false;
        throw new ConflictException(
          'Trạng thái đơn hàng đã thay đổi. Vui lòng tải lại dữ liệu.',
        );
      }

      const paymentClaim = await tx.payment.updateMany({
        where: { id: payment.id, status: PaymentStatus.PENDING },
        data: { status: PaymentStatus.PAID, paidAt: new Date() },
      });
      if (paymentClaim.count !== 1) {
        throw new ConflictException(
          'Trạng thái thanh toán đã thay đổi. Vui lòng tải lại dữ liệu.',
        );
      }
      await tx.paymentLog.create({
        data: {
          paymentId: payment.id,
          eventType: 'MANUAL_QR_CONFIRMED',
          payload: this.toJson({ actorId: user.id }),
        },
      });
      return true;
    });

    const result = await this.findPayment(payment.id);
    if (transitioned) {
      await this.notifyPaymentSuccess(payment.orderId, Number(payment.amount));
      this.emitPaymentRealtime(result);
      this.emitOrderRealtimeFromPayment(result);
    }
    return result;
  }

  async handlePayosWebhook(dto: PayosWebhookDto) {
    const payos = this.createPayosClient();
    let webhookData: Awaited<ReturnType<PayOS['webhooks']['verify']>>;

    try {
      webhookData = await payos.webhooks.verify(dto);
    } catch {
      throw new ForbiddenException('Webhook PayOS xác minh thất bại.');
    }

    const payment = await this.prisma.payment.findFirst({
      where: {
        provider: 'PAYOS',
        OR: [
          { paymentLinkId: webhookData.paymentLinkId },
          { providerPaymentId: String(webhookData.orderCode) },
        ],
      },
      include: { order: true },
    });

    // PayOS sends a verified sample payload when confirming webhook URL.
    if (!payment) {
      return { success: true, message: 'Webhook verified.' };
    }

    if (Number(payment.amount) !== Number(webhookData.amount)) {
      throw new BadRequestException('Payment amount does not match.');
    }

    if (webhookData.reference) {
      const existingReference = await this.prisma.payment.findFirst({
        where: {
          transactionId: webhookData.reference,
          id: { not: payment.id },
        },
        select: { id: true },
      });

      if (existingReference) {
        throw new BadRequestException(
          'Payment reference has already been used.',
        );
      }
    }

    if (payment.status === PaymentStatus.PAID) {
      return this.findPayment(payment.id);
    }

    const nextStatus =
      dto.success && dto.code === '00' && webhookData.code === '00'
        ? PaymentStatus.PAID
        : PaymentStatus.FAILED;
    if (
      nextStatus === PaymentStatus.PAID &&
      payment.order.status === OrderStatus.CANCELLED
    ) {
      await this.prisma.paymentLog.create({
        data: {
          paymentId: payment.id,
          eventType: 'PAYOS_WEBHOOK_IGNORED_CANCELLED_ORDER',
          payload: this.sanitizeWebhookPayload(dto),
        },
      });
      return this.findPayment(payment.id);
    }

    const transitioned = await this.prisma.$transaction(async (tx) => {
      if (nextStatus === PaymentStatus.PAID) {
        const orderClaim = await tx.order.updateMany({
          where: {
            id: payment.orderId,
            paymentMethod: PaymentMethod.PAYOS,
            paymentStatus: { not: PaymentStatus.PAID },
            status: { not: OrderStatus.CANCELLED },
          },
          data: { paymentStatus: PaymentStatus.PAID },
        });
        if (orderClaim.count !== 1) {
          const [currentOrder, currentPayment] = await Promise.all([
            tx.order.findUnique({
              where: { id: payment.orderId },
              select: { paymentStatus: true, status: true },
            }),
            tx.payment.findUnique({
              where: { id: payment.id },
              select: { status: true },
            }),
          ]);
          if (currentPayment?.status === PaymentStatus.PAID) return false;

          await tx.paymentLog.create({
            data: {
              paymentId: payment.id,
              eventType:
                currentOrder?.status === OrderStatus.CANCELLED
                  ? 'PAYOS_WEBHOOK_IGNORED_CANCELLED_ORDER'
                  : 'PAYOS_WEBHOOK_REQUIRES_RECONCILIATION',
              payload: this.sanitizeWebhookPayload(dto),
            },
          });
          return false;
        }
      }

      const paymentClaim = await tx.payment.updateMany({
        where: {
          id: payment.id,
          status:
            nextStatus === PaymentStatus.PAID
              ? { not: PaymentStatus.PAID }
              : { notIn: [PaymentStatus.PAID, PaymentStatus.FAILED] },
        },
        data: {
          status: nextStatus,
          transactionId: webhookData.reference || payment.transactionId,
          paidAt:
            nextStatus === PaymentStatus.PAID ? new Date() : payment.paidAt,
          providerResponse: this.toJson(webhookData),
          providerRaw: this.sanitizeWebhookPayload(dto),
        },
      });
      if (paymentClaim.count !== 1) return false;

      if (nextStatus !== PaymentStatus.PAID) {
        await tx.order.updateMany({
          where: {
            id: payment.orderId,
            paymentMethod: PaymentMethod.PAYOS,
            paymentStatus: { not: PaymentStatus.PAID },
            status: { not: OrderStatus.CANCELLED },
          },
          data: { paymentStatus: nextStatus },
        });
      }
      await tx.paymentLog.create({
        data: {
          paymentId: payment.id,
          eventType: `PAYOS_WEBHOOK_${nextStatus}`,
          payload: this.sanitizeWebhookPayload(dto),
        },
      });
      return true;
    });

    if (transitioned && nextStatus === PaymentStatus.PAID) {
      await this.notifyPaymentSuccess(payment.orderId, Number(payment.amount));
    }

    const result = await this.findPayment(payment.id);
    if (transitioned) {
      this.emitPaymentRealtime(result);
      this.emitOrderRealtimeFromPayment(result);
    }
    return result;
  }

  emitPaymentRealtime(payment: {
    amount: Prisma.Decimal | number | string;
    id: string;
    method: PaymentMethod;
    order?: {
      customerId: string | null;
      paymentStatus: PaymentStatus;
      status: OrderStatus;
    };
    orderId: string;
    paidAt: Date | string | null;
    status: PaymentStatus;
  }) {
    const payload = {
      amount: Number(payment.amount),
      customerId: payment.order?.customerId,
      method: payment.method,
      orderId: payment.orderId,
      orderStatus: payment.order?.status ?? OrderStatus.PENDING,
      paidAt: payment.paidAt ? new Date(payment.paidAt).toISOString() : null,
      paymentId: payment.id,
      paymentStatus: payment.status,
    };

    this.paymentsGateway.emitPaymentUpdated(payload);
    if (payment.status === PaymentStatus.PAID) {
      this.paymentsGateway.emitPaymentPaid(payload);
    }
  }

  private emitOrderRealtimeFromPayment(payment: {
    order?: {
      customerId: string | null;
      id: string;
      paymentStatus: PaymentStatus;
      status: OrderStatus;
      updatedAt: Date | string;
    };
  }) {
    if (!payment.order) return;
    this.ordersGateway.emitUpdated(payment.order);
  }

  private async createPayosPaymentLink(order: AccessibleOrder) {
    const payos = this.createPayosClient();
    const payosOrderCode = await this.generatePayosOrderCode();
    const amount = Math.round(Number(order.totalAmount));
    if (amount <= 0) {
      throw new BadRequestException(
        'Payment amount must be greater than zero.',
      );
    }

    const expiredAt = this.getDefaultPayosExpiredAt();

    try {
      // PayOS requires a numeric orderCode, so SmartOrder keeps its own
      // string orderCode and stores this provider code in providerPaymentId.
      return await payos.paymentRequests.create({
        orderCode: payosOrderCode,
        amount,
        description: this.buildPayosDescription(order.orderCode),
        items: [
          {
            name: `SmartOrder ${order.orderCode}`,
            quantity: 1,
            price: amount,
          },
        ],
        returnUrl: this.buildPayosRedirectUrl(
          'PAYOS_RETURN_URL',
          '/payment/success',
          order.id,
        ),
        cancelUrl: this.buildPayosRedirectUrl(
          'PAYOS_CANCEL_URL',
          '/payment/cancel',
          order.id,
        ),
        buyerName: order.customerName ?? order.customer?.name ?? undefined,
        buyerEmail: order.customer?.email ?? undefined,
        buyerPhone: order.customerPhone ?? order.customer?.phone ?? undefined,
        expiredAt: Math.floor(expiredAt.getTime() / 1000),
      });
    } catch (error) {
      const message =
        error instanceof PayOSError
          ? error.message
          : 'PayOS tạm thời không khả dụng.';
      throw new BadRequestException(
        `Không tạo được liên kết thanh toán PayOS. ${message}`,
      );
    }
  }

  private createPayosClient() {
    return new PayOS({
      clientId: this.getRequiredPayosConfig('PAYOS_CLIENT_ID'),
      apiKey: this.getRequiredPayosConfig('PAYOS_API_KEY'),
      checksumKey: this.getRequiredPayosConfig('PAYOS_CHECKSUM_KEY'),
      baseURL: this.getOptionalConfig('PAYOS_BASE_URL'),
      timeout: 30_000,
      maxRetries: 2,
      logLevel: this.getOptionalConfig('PAYOS_LOG') ? undefined : 'warn',
    });
  }

  private getRequiredPayosConfig(key: string) {
    const value = this.getOptionalConfig(key);
    if (!value) {
      throw new BadRequestException(`Thiếu cấu hình ${key}.`);
    }
    return value;
  }

  private getOptionalConfig(key: string) {
    const value = this.config.get<string>(key)?.trim();
    if (!value || value === '""') return undefined;
    return value;
  }

  private buildPayosRedirectUrl(
    envKey: 'PAYOS_RETURN_URL' | 'PAYOS_CANCEL_URL',
    fallbackPath: string,
    orderId: string,
  ) {
    const publicBase = this.getPublicFrontendUrl();
    const configuredUrl = this.getOptionalConfig(envKey);
    const url = new URL(configuredUrl ?? fallbackPath, publicBase);
    url.searchParams.set('orderId', orderId);
    return url.toString();
  }

  private getPublicFrontendUrl() {
    const frontendUrl =
      this.config.get<string>('FRONTEND_URL') ?? 'http://localhost:3000';
    return frontendUrl.split(',')[0]?.trim() || 'http://localhost:3000';
  }

  private getDefaultPayosExpiredAt() {
    const minutes = Math.max(
      1,
      Number(this.config.get<string>('PAYOS_PAYMENT_EXPIRES_IN_MINUTES')) || 15,
    );
    return new Date(Date.now() + minutes * 60_000);
  }

  private buildPayosDescription(orderCode: string) {
    const suffix = orderCode.replace(/[^a-zA-Z0-9]/g, '').slice(-18);
    return `SO ${suffix}`.slice(0, 25);
  }

  private normalizePaymentForResponse<
    T extends {
      provider: string | null;
      qrCodeUrl: string | null;
      providerResponse?: Prisma.JsonValue | null;
      providerRaw?: Prisma.JsonValue | null;
    },
  >(payment: T): T & { manualQr?: unknown } {
    if (payment.provider === MANUAL_QR_PROVIDER) {
      return {
        ...payment,
        qrCodeUrl: null,
        manualQr: this.resolveManualQrDetails(payment),
      };
    }

    if (payment.provider !== 'PAYOS') return payment;

    return {
      ...payment,
      qrCodeUrl: null,
    };
  }

  private resolveManualQrDetails(payment: {
    providerResponse?: Prisma.JsonValue | null;
    providerRaw?: Prisma.JsonValue | null;
  }) {
    const source = this.isRecord(payment.providerResponse)
      ? payment.providerResponse
      : this.isRecord(payment.providerRaw)
        ? payment.providerRaw
        : null;
    if (!source) return null;

    return {
      accountName:
        typeof source.accountName === 'string' ? source.accountName : null,
      accountNumber:
        typeof source.accountNumber === 'string' ? source.accountNumber : '',
      amount:
        typeof source.amount === 'number'
          ? source.amount
          : Number(source.amount ?? 0),
      bankCode: typeof source.bankCode === 'string' ? source.bankCode : '',
      transferContent:
        typeof source.transferContent === 'string'
          ? source.transferContent
          : '',
    };
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private mapPayosStatus(status: PaymentLinkStatus) {
    if (status === 'PAID') return PaymentStatus.PAID;
    if (status === 'FAILED') return PaymentStatus.FAILED;
    if (status === 'CANCELLED' || status === 'EXPIRED') {
      return PaymentStatus.CANCELLED;
    }
    return PaymentStatus.PENDING;
  }

  private async generatePayosOrderCode() {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const candidate = Date.now() + attempt;
      const exists = await this.prisma.payment.findUnique({
        where: { providerPaymentId: String(candidate) },
        select: { id: true },
      });
      if (!exists) return candidate;
    }

    throw new BadRequestException('Không tạo được mã thanh toán PayOS.');
  }

  private assertPayableOrder(order: AccessibleOrder) {
    if (order.paymentStatus === PaymentStatus.PAID) {
      throw new BadRequestException('Order is already paid.');
    }
    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Không thể thanh toán đơn hàng đã huỷ.');
    }
  }

  private getManualQrConfig(settings: {
    manualQrAccountName?: string | null;
    manualQrAccountNumber?: string | null;
    manualQrBankCode?: string | null;
  }) {
    const bankCode = settings.manualQrBankCode?.trim();
    const accountNumber = settings.manualQrAccountNumber?.trim();
    const accountName = settings.manualQrAccountName?.trim() || null;

    if (!bankCode || !accountNumber) {
      throw new BadRequestException(
        'Chưa cấu hình đủ thông tin ngân hàng cho chuyển khoản QR thủ công.',
      );
    }

    return { accountName, accountNumber, bankCode };
  }

  private async findActiveManualQrPayment(orderId: string) {
    return this.prisma.payment.findFirst({
      where: {
        orderId,
        provider: MANUAL_QR_PROVIDER,
        status: PaymentStatus.PENDING,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  private findPaidPayment(orderId: string) {
    return this.prisma.payment.findFirst({
      where: { orderId, status: PaymentStatus.PAID },
      orderBy: { createdAt: 'desc' },
      select: { id: true },
    });
  }

  private async findActivePayosPayment(orderId: string) {
    return this.prisma.payment.findFirst({
      where: {
        orderId,
        provider: 'PAYOS',
        status: PaymentStatus.PENDING,
        checkoutUrl: { not: null },
        OR: [{ expiredAt: null }, { expiredAt: { gt: new Date() } }],
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  private async expirePendingPaymentLinks(orderId: string) {
    const where = {
      orderId,
      provider: 'PAYOS',
      status: PaymentStatus.PENDING,
      expiredAt: { lt: new Date() },
    } satisfies Prisma.PaymentWhereInput;
    const expiredPayments = await this.prisma.payment.findMany({
      where,
      select: { id: true },
    });
    if (!expiredPayments.length) return;

    await this.prisma.$transaction([
      this.prisma.payment.updateMany({
        where,
        data: { status: PaymentStatus.CANCELLED },
      }),
      this.prisma.paymentLog.createMany({
        data: expiredPayments.map((payment) => ({
          paymentId: payment.id,
          eventType: 'PAYOS_LINK_EXPIRED',
          payload: this.toJson({ expiredAt: new Date() }),
        })),
      }),
    ]);
  }

  private async findAccessibleOrder(user: AuthUser, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId },
      include: accessibleOrderInclude,
    });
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

  private async findPayment(id: string) {
    const payment = await this.prisma.payment.findUniqueOrThrow({
      where: { id },
      include: paymentInclude,
    });

    return this.normalizePaymentForResponse(payment);
  }

  private toJson(value: unknown) {
    return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
  }

  private sanitizeWebhookPayload(dto: PayosWebhookDto) {
    const safePayload: Partial<PayosWebhookDto> = { ...dto };
    delete safePayload.signature;
    return this.toJson(safePayload);
  }
}
