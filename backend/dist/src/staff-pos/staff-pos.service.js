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
exports.StaffPosService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let StaffPosService = class StaffPosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findProducts(query) {
        const where = {
            deletedAt: null,
            status: client_1.ProductStatus.ACTIVE,
            category: { isActive: true, deletedAt: null },
            categoryId: query.categoryId || undefined,
            OR: query.search
                ? [
                    { name: { contains: query.search } },
                    { slug: { contains: query.search } },
                    { description: { contains: query.search } },
                ]
                : undefined,
        };
        const [categories, products] = await this.prisma.$transaction([
            this.prisma.category.findMany({
                where: { isActive: true, deletedAt: null },
                orderBy: { name: 'asc' },
            }),
            this.prisma.product.findMany({
                where,
                include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
                orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
                take: 200,
            }),
        ]);
        return { categories, products };
    }
    async createOrder(staffId, dto) {
        if (!dto.items.length)
            throw new common_1.BadRequestException('POS cart is empty.');
        if (dto.orderType === client_1.OrderType.DELIVERY)
            throw new common_1.BadRequestException('POS only supports dine-in or pickup orders.');
        const productIds = dto.items.map((item) => item.productId);
        const products = await this.prisma.product.findMany({
            where: {
                id: { in: productIds },
                deletedAt: null,
                status: client_1.ProductStatus.ACTIVE,
            },
        });
        const productById = new Map(products.map((product) => [product.id, product]));
        for (const item of dto.items) {
            const product = productById.get(item.productId);
            if (!product)
                throw new common_1.BadRequestException('One or more products are not available.');
            if (item.quantity > product.stock)
                throw new common_1.BadRequestException(`${product.name} exceeds stock.`);
        }
        const subtotal = dto.items.reduce((total, item) => {
            const product = productById.get(item.productId);
            return total + Number(product.price) * item.quantity;
        }, 0);
        const orderCode = await this.generateOrderCode();
        const orderType = dto.orderType ?? client_1.OrderType.DINE_IN;
        const paymentStatus = dto.paymentMethod === client_1.PaymentMethod.CASH
            ? client_1.PaymentStatus.PAID
            : client_1.PaymentStatus.PENDING;
        if (dto.paymentMethod === client_1.PaymentMethod.CASH &&
            (dto.cashReceived ?? 0) < subtotal) {
            throw new common_1.BadRequestException('Cash received is less than order total.');
        }
        const order = await this.prisma.$transaction(async (tx) => {
            const created = await tx.order.create({
                data: {
                    orderCode,
                    orderType,
                    staffId,
                    customerName: dto.customerName,
                    customerPhone: dto.customerPhone,
                    note: dto.note,
                    paymentMethod: dto.paymentMethod,
                    paymentStatus,
                    subtotalAmount: subtotal,
                    deliveryFee: 0,
                    totalAmount: subtotal,
                    cashReceived: dto.paymentMethod === client_1.PaymentMethod.CASH
                        ? dto.cashReceived
                        : undefined,
                    changeAmount: dto.paymentMethod === client_1.PaymentMethod.CASH
                        ? (dto.cashReceived ?? 0) - subtotal
                        : undefined,
                    items: {
                        create: dto.items.map((item) => {
                            const product = productById.get(item.productId);
                            return {
                                productId: product.id,
                                productName: product.name,
                                price: product.price,
                                quantity: item.quantity,
                            };
                        }),
                    },
                    histories: {
                        create: {
                            actorId: staffId,
                            action: 'POS_ORDER_CREATED',
                            newStatus: client_1.OrderStatus.PENDING,
                            note: dto.note,
                        },
                    },
                },
            });
            for (const item of dto.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { decrement: item.quantity } },
                });
            }
            if (dto.paymentMethod === client_1.PaymentMethod.CASH) {
                await tx.payment.create({
                    data: {
                        orderId: created.id,
                        provider: 'CASH',
                        method: client_1.PaymentMethod.CASH,
                        status: client_1.PaymentStatus.PAID,
                        amount: subtotal,
                        paidAt: new Date(),
                        logs: {
                            create: {
                                eventType: 'POS_CASH_PAID',
                                payload: {
                                    cashReceived: dto.cashReceived,
                                    changeAmount: (dto.cashReceived ?? 0) - subtotal,
                                },
                            },
                        },
                    },
                });
            }
            if (dto.paymentMethod === client_1.PaymentMethod.QR ||
                dto.paymentMethod === client_1.PaymentMethod.PAYOS) {
                const providerRef = `POS-${orderCode}-${Date.now()}`;
                const qrPayload = `${orderCode}|${subtotal}|${providerRef}`;
                await tx.payment.create({
                    data: {
                        orderId: created.id,
                        provider: 'PAYOS',
                        method: client_1.PaymentMethod.QR,
                        status: client_1.PaymentStatus.PENDING,
                        amount: subtotal,
                        transactionId: (0, node_crypto_1.randomUUID)(),
                        providerRef,
                        checkoutUrl: `/staff/orders/${created.id}/payment?providerRef=${providerRef}`,
                        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrPayload)}`,
                        logs: {
                            create: { eventType: 'POS_QR_CREATED', payload: { providerRef } },
                        },
                    },
                });
            }
            return created;
        });
        return this.prisma.order.findUniqueOrThrow({
            where: { id: order.id },
            include: { items: true, payments: true, histories: true },
        });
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
exports.StaffPosService = StaffPosService;
exports.StaffPosService = StaffPosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StaffPosService);
//# sourceMappingURL=staff-pos.service.js.map