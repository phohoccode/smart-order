"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const node_crypto_1 = require("node:crypto");
const client_1 = require("@prisma/client");
const mail_service_1 = require("../mail/mail.service");
const prisma_service_1 = require("../prisma/prisma.service");
const settings_service_1 = require("../settings/settings.service");
const paymentInclude = {
    order: true,
    logs: { orderBy: { createdAt: 'desc' } },
};
let PaymentsService = class PaymentsService {
    prisma;
    config;
    mail;
    settingsService;
    constructor(prisma, config, mail, settingsService) {
        this.prisma = prisma;
        this.config = config;
        this.mail = mail;
        this.settingsService = settingsService;
    }
    async createQrPayment(user, dto) {
        const settings = await this.settingsService.findAll();
        if (!settings.qrPaymentEnabled) {
            throw new common_1.BadRequestException('Phương thức thanh toán QR hiện đang tạm tắt.');
        }
        const order = await this.findAccessibleOrder(user, dto.orderId);
        if (order.paymentStatus === client_1.PaymentStatus.PAID)
            throw new common_1.BadRequestException('Order is already paid.');
        const providerRef = `PAYOS-${order.orderCode}-${Date.now()}`;
        const transactionId = (0, node_crypto_1.randomUUID)();
        const publicBase = this.config.get('FRONTEND_URL') ?? 'http://localhost:3000';
        const returnUrl = this.config.get('PAYMENT_RETURN_URL') ??
            `${publicBase}/orders/${order.id}/payment`;
        const cancelUrl = this.config.get('PAYMENT_CANCEL_URL') ?? `${publicBase}/checkout`;
        const checkoutUrl = `${returnUrl}?providerRef=${encodeURIComponent(providerRef)}&cancelUrl=${encodeURIComponent(cancelUrl)}`;
        const qrPayload = `${order.orderCode}|${String(order.totalAmount)}|${providerRef}`;
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrPayload)}`;
        const payment = await this.prisma.$transaction(async (tx) => {
            const created = await tx.payment.create({
                data: {
                    orderId: order.id,
                    provider: 'PAYOS',
                    method: client_1.PaymentMethod.QR,
                    status: client_1.PaymentStatus.PENDING,
                    amount: order.totalAmount,
                    checkoutUrl,
                    qrCodeUrl,
                    transactionId,
                    providerRef,
                    logs: {
                        create: {
                            eventType: 'QR_CREATED',
                            payload: { providerRef, checkoutUrl, qrCodeUrl },
                        },
                    },
                },
            });
            await tx.order.update({
                where: { id: order.id },
                data: {
                    paymentMethod: client_1.PaymentMethod.QR,
                    paymentStatus: client_1.PaymentStatus.PENDING,
                },
            });
            return created;
        });
        return this.findPayment(payment.id);
    }
    async findByOrder(user, orderId) {
        await this.findAccessibleOrder(user, orderId);
        return this.prisma.payment.findMany({
            where: { orderId },
            include: paymentInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    async payCash(user, dto) {
        const settings = await this.settingsService.findAll();
        if (!settings.cashPaymentEnabled) {
            throw new common_1.BadRequestException('Phương thức thanh toán tiền mặt hiện đang tạm tắt.');
        }
        if (user.role !== client_1.UserRole.ADMIN && user.role !== client_1.UserRole.STAFF)
            throw new common_1.ForbiddenException('Only staff can confirm cash payment.');
        const order = await this.findAccessibleOrder(user, dto.orderId);
        const total = Number(order.totalAmount);
        if (dto.cashReceived < total)
            throw new common_1.BadRequestException('Cash received is less than order total.');
        const changeAmount = dto.cashReceived - total;
        const payment = await this.prisma.$transaction(async (tx) => {
            const created = await tx.payment.create({
                data: {
                    orderId: order.id,
                    provider: 'CASH',
                    method: client_1.PaymentMethod.CASH,
                    status: client_1.PaymentStatus.PAID,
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
                    paymentMethod: client_1.PaymentMethod.CASH,
                    paymentStatus: client_1.PaymentStatus.PAID,
                    cashReceived: dto.cashReceived,
                    changeAmount,
                },
            });
            return created;
        });
        await this.notifyPaymentSuccess(payment.orderId, total);
        return this.findPayment(payment.id);
    }
    async handlePayosWebhook(dto) {
        this.verifyChecksum(dto);
        const payment = await this.prisma.payment.findFirst({
            where: { providerRef: dto.providerRef },
            include: { order: true },
        });
        if (!payment)
            throw new common_1.NotFoundException('Payment not found.');
        const nextStatus = dto.status === 'PAID'
            ? client_1.PaymentStatus.PAID
            : dto.status === 'FAILED'
                ? client_1.PaymentStatus.FAILED
                : client_1.PaymentStatus.CANCELLED;
        const updated = await this.prisma.$transaction(async (tx) => {
            const result = await tx.payment.update({
                where: { id: payment.id },
                data: {
                    status: nextStatus,
                    transactionId: dto.transactionId ?? payment.transactionId,
                    paidAt: nextStatus === client_1.PaymentStatus.PAID ? new Date() : payment.paidAt,
                    logs: {
                        create: {
                            eventType: `PAYOS_${dto.status}`,
                            payload: dto,
                        },
                    },
                },
            });
            await tx.order.update({
                where: { id: payment.orderId },
                data: { paymentStatus: nextStatus },
            });
            return result;
        });
        if (nextStatus === client_1.PaymentStatus.PAID &&
            payment.status !== client_1.PaymentStatus.PAID) {
            await this.notifyPaymentSuccess(payment.orderId, Number(payment.amount));
        }
        return this.findPayment(updated.id);
    }
    async findAccessibleOrder(user, orderId) {
        const order = await this.prisma.order.findFirst({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found.');
        if (user.role === client_1.UserRole.CUSTOMER && order.customerId !== user.id)
            throw new common_1.ForbiddenException('Cannot access this order.');
        return order;
    }
    async notifyPaymentSuccess(orderId, amount) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { customer: { select: { email: true } } },
        });
        if (!order)
            return;
        await this.mail.sendPaymentSuccess(order.customer?.email, order.orderCode, amount);
    }
    findPayment(id) {
        return this.prisma.payment.findUniqueOrThrow({
            where: { id },
            include: paymentInclude,
        });
    }
    verifyChecksum(dto) {
        const key = this.config.get('PAYOS_CHECKSUM_KEY');
        if (!key || key === '""')
            return;
        const payload = `${dto.providerRef}|${dto.transactionId ?? ''}|${dto.status}|${dto.amount ?? ''}`;
        const expected = (0, node_crypto_1.createHmac)('sha256', key).update(payload).digest('hex');
        if (dto.checksum !== expected)
            throw new common_1.ForbiddenException('Invalid PayOS checksum.');
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService,
        mail_service_1.MailService,
        settings_service_1.SettingsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map