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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const mail_service_1 = require("../mail/mail.service");
const prisma_service_1 = require("../prisma/prisma.service");
const promotions_service_1 = require("../promotions/promotions.service");
const settings_service_1 = require("../settings/settings.service");
const orderInclude = {
    customer: { select: { id: true, name: true, email: true, phone: true } },
    staff: { select: { id: true, name: true, email: true, phone: true } },
    items: { include: { product: { include: { images: true } } } },
    histories: { orderBy: { createdAt: 'asc' } },
    payments: true,
};
let OrdersService = class OrdersService {
    prisma;
    promotionsService;
    mail;
    auditLogs;
    settingsService;
    constructor(prisma, promotionsService, mail, auditLogs, settingsService) {
        this.prisma = prisma;
        this.promotionsService = promotionsService;
        this.mail = mail;
        this.auditLogs = auditLogs;
        this.settingsService = settingsService;
    }
    async create(customerId, dto) {
        const settings = await this.settingsService.findAll();
        if (settings.storeStatus !== 'OPEN') {
            throw new common_1.BadRequestException('Cửa hàng hiện đang tạm ngừng nhận đơn.');
        }
        if (!settings.onlineOrderingEnabled) {
            throw new common_1.BadRequestException('Hệ thống hiện đang tạm ngừng nhận đơn online.');
        }
        if (!settings.deliveryEnabled) {
            throw new common_1.BadRequestException('Cửa hàng hiện đang tạm tắt giao hàng.');
        }
        const paymentMethod = dto.paymentMethod ?? client_1.PaymentMethod.CASH;
        if (paymentMethod === client_1.PaymentMethod.CASH && !settings.cashPaymentEnabled) {
            throw new common_1.BadRequestException('Phương thức thanh toán tiền mặt hiện đang tạm tắt.');
        }
        if (paymentMethod === client_1.PaymentMethod.QR && !settings.qrPaymentEnabled) {
            throw new common_1.BadRequestException('Phương thức thanh toán QR hiện đang tạm tắt.');
        }
        if (paymentMethod === client_1.PaymentMethod.PAYOS && !settings.payosPaymentEnabled) {
            throw new common_1.BadRequestException('PayOS hiện đang tạm tắt.');
        }
        const [customer, address, cart] = await Promise.all([
            this.prisma.user.findFirst({
                where: { id: customerId, role: client_1.UserRole.CUSTOMER, deletedAt: null },
            }),
            this.prisma.customerAddress.findFirst({
                where: { id: dto.deliveryAddressId, customerId, deletedAt: null },
                include: { deliveryZone: true },
            }),
            this.prisma.cart.findFirst({
                where: { customerId },
                include: { items: { include: { product: true } } },
            }),
        ]);
        if (!customer)
            throw new common_1.NotFoundException('Customer not found.');
        if (!address)
            throw new common_1.NotFoundException('Address not found.');
        if (!address.deliveryZone.isActive || address.deliveryZone.deletedAt) {
            throw new common_1.BadRequestException('Delivery zone is not active.');
        }
        if (!cart?.items.length)
            throw new common_1.BadRequestException('Cart is empty.');
        for (const item of cart.items) {
            if (item.product.deletedAt ||
                item.product.status !== client_1.ProductStatus.ACTIVE) {
                throw new common_1.BadRequestException(`${item.product.name} is not available.`);
            }
            if (item.quantity > item.product.stock) {
                throw new common_1.BadRequestException(`${item.product.name} exceeds stock.`);
            }
        }
        const subtotal = cart.items.reduce((total, item) => total + Number(item.product.price) * item.quantity, 0);
        if (subtotal < settings.minimumOrderValue) {
            throw new common_1.BadRequestException(`Giá trị đơn hàng tối thiểu là ${settings.minimumOrderValue.toLocaleString('vi-VN')} VND.`);
        }
        const zoneDeliveryFee = Number(address.deliveryZone.deliveryFee);
        const configuredDeliveryFee = zoneDeliveryFee > 0 ? zoneDeliveryFee : settings.defaultDeliveryFee;
        const deliveryFee = settings.freeDeliveryThreshold > 0 &&
            subtotal >= settings.freeDeliveryThreshold
            ? 0
            : configuredDeliveryFee;
        const baseTotal = subtotal + deliveryFee;
        const promotionResult = dto.promotionCode
            ? await this.promotionsService.validatePromotion(dto.promotionCode, baseTotal, customer.isVip)
            : null;
        const discountAmount = promotionResult?.discountAmount ?? 0;
        const total = Math.max(0, baseTotal - discountAmount);
        const orderCode = await this.generateOrderCode();
        const order = await this.prisma.$transaction(async (tx) => {
            const created = await tx.order.create({
                data: {
                    orderCode,
                    customerId,
                    deliveryAddressId: address.id,
                    customerName: customer.name,
                    customerPhone: customer.phone,
                    receiverName: address.receiverName,
                    receiverPhone: address.phone,
                    deliveryAddressText: address.addressLine,
                    deliveryZoneName: address.deliveryZone.name,
                    note: dto.note,
                    paymentMethod,
                    paymentStatus: client_1.PaymentStatus.UNPAID,
                    subtotalAmount: subtotal,
                    discountAmount,
                    deliveryFee,
                    totalAmount: total,
                    items: {
                        create: cart.items.map((item) => ({
                            productId: item.productId,
                            productName: item.product.name,
                            price: item.product.price,
                            quantity: item.quantity,
                        })),
                    },
                    histories: {
                        create: {
                            actorId: customerId,
                            action: 'ORDER_CREATED',
                            newStatus: client_1.OrderStatus.PENDING,
                            note: dto.note,
                        },
                    },
                },
            });
            if (promotionResult) {
                await tx.promotion.update({
                    where: { id: promotionResult.promotion.id },
                    data: { usedCount: { increment: 1 } },
                });
                await tx.promotionUsage.create({
                    data: {
                        promotionId: promotionResult.promotion.id,
                        orderId: created.id,
                        customerId,
                        discountAmount,
                    },
                });
            }
            for (const item of cart.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { decrement: item.quantity } },
                });
            }
            await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
            await tx.customerProfile.upsert({
                where: { userId: customerId },
                create: { userId: customerId },
                update: {},
            });
            return created;
        });
        const createdOrder = await this.findMyOne(customerId, order.id);
        await this.mail.sendOrderCreated(customer.email, createdOrder.orderCode, Number(createdOrder.totalAmount));
        return createdOrder;
    }
    findMy(customerId) {
        return this.prisma.order.findMany({
            where: { customerId },
            include: orderInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findMyOne(customerId, id) {
        const order = await this.prisma.order.findFirst({
            where: { id, customerId },
            include: orderInclude,
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found.');
        return order;
    }
    findAll(status) {
        return this.prisma.order.findMany({
            where: { status },
            include: orderInclude,
            orderBy: { createdAt: 'desc' },
            take: 200,
        });
    }
    async findOne(id) {
        const order = await this.prisma.order.findFirst({
            where: { id },
            include: orderInclude,
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found.');
        return order;
    }
    async updateStatus(id, actorId, dto) {
        const order = await this.findOne(id);
        if (order.status === client_1.OrderStatus.CANCELLED) {
            throw new common_1.BadRequestException('Cancelled order cannot be updated.');
        }
        await this.prisma.order.update({
            where: { id },
            data: {
                status: dto.status,
                histories: {
                    create: {
                        actorId,
                        action: 'STATUS_UPDATED',
                        oldStatus: order.status,
                        newStatus: dto.status,
                        note: dto.note,
                    },
                },
            },
        });
        const updatedOrder = await this.findOne(id);
        if (dto.status === client_1.OrderStatus.COMPLETED) {
            await this.mail.sendOrderCompleted(updatedOrder.customer?.email, updatedOrder.orderCode);
        }
        return updatedOrder;
    }
    async cancel(id, actorId, dto, customerId) {
        if (customerId) {
            const settings = await this.settingsService.findAll();
            if (!settings.customerCancelPendingEnabled) {
                throw new common_1.BadRequestException('Cửa hàng hiện không cho phép khách hàng tự huỷ đơn.');
            }
        }
        const order = customerId
            ? await this.findMyOne(customerId, id)
            : await this.findOne(id);
        if (order.status !== client_1.OrderStatus.PENDING &&
            order.status !== client_1.OrderStatus.CONFIRMED) {
            throw new common_1.BadRequestException('Order cannot be cancelled at this status.');
        }
        await this.prisma.$transaction(async (tx) => {
            await tx.order.update({
                where: { id },
                data: {
                    status: client_1.OrderStatus.CANCELLED,
                    cancelledAt: new Date(),
                    histories: {
                        create: {
                            actorId,
                            action: 'ORDER_CANCELLED',
                            oldStatus: order.status,
                            newStatus: client_1.OrderStatus.CANCELLED,
                            note: dto.reason,
                        },
                    },
                },
            });
            for (const item of order.items.filter((orderItem) => orderItem.status === client_1.OrderItemStatus.ACTIVE)) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { increment: item.quantity } },
                });
            }
        });
        const cancelledOrder = customerId
            ? await this.findMyOne(customerId, id)
            : await this.findOne(id);
        await this.mail.sendOrderCancelled(cancelledOrder.customer?.email, cancelledOrder.orderCode);
        return cancelledOrder;
    }
    async cancelItem(orderId, itemId, actorId, dto) {
        const order = await this.findOne(orderId);
        if (order.status === client_1.OrderStatus.CANCELLED ||
            order.status === client_1.OrderStatus.COMPLETED) {
            throw new common_1.BadRequestException('Cannot cancel item in this order status.');
        }
        const item = order.items.find((orderItem) => orderItem.id === itemId);
        if (!item)
            throw new common_1.NotFoundException('Order item not found.');
        if (item.status === client_1.OrderItemStatus.CANCELLED)
            throw new common_1.BadRequestException('Item is already cancelled.');
        const itemAmount = Number(item.price) * item.quantity;
        await this.prisma.$transaction([
            this.prisma.orderItem.update({
                where: { id: item.id },
                data: {
                    status: client_1.OrderItemStatus.CANCELLED,
                    cancelledAt: new Date(),
                    cancelReason: dto.reason,
                },
            }),
            this.prisma.product.update({
                where: { id: item.productId },
                data: { stock: { increment: item.quantity } },
            }),
            this.prisma.order.update({
                where: { id: order.id },
                data: {
                    subtotalAmount: { decrement: itemAmount },
                    totalAmount: { decrement: itemAmount },
                    histories: {
                        create: {
                            actorId,
                            action: 'ORDER_ITEM_CANCELLED',
                            note: dto.reason,
                        },
                    },
                },
            }),
        ]);
        await this.auditLogs.record({
            actorId,
            action: 'ORDER_ITEM_CANCELLED',
            entity: 'OrderItem',
            entityId: item.id,
            oldValue: {
                orderId: order.id,
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                status: item.status,
            },
            newValue: {
                orderId: order.id,
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                status: client_1.OrderItemStatus.CANCELLED,
                reason: dto.reason,
            },
        });
        return this.findOne(orderId);
    }
    async generateOrderCode() {
        const today = new Date();
        const stamp = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;
        const count = await this.prisma.order.count({
            where: {
                createdAt: {
                    gte: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
                },
            },
        });
        return `SO-${stamp}-${String(count + 1).padStart(4, '0')}`;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        promotions_service_1.PromotionsService,
        mail_service_1.MailService,
        audit_logs_service_1.AuditLogsService,
        settings_service_1.SettingsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map