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
exports.CartsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const cartInclude = {
    items: {
        include: {
            product: {
                include: {
                    category: true,
                    images: { orderBy: { sortOrder: 'asc' } },
                },
            },
        },
        orderBy: { createdAt: 'desc' },
    },
};
let CartsService = class CartsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(owner) {
        const cart = await this.getOrCreateCart(owner);
        return this.formatCart(cart);
    }
    async addItem(owner, dto) {
        const cart = await this.getOrCreateCart(owner);
        const product = await this.getOrderableProduct(dto.productId);
        const currentItem = cart.items.find((item) => item.productId === product.id);
        const nextQuantity = (currentItem?.quantity ?? 0) + dto.quantity;
        this.ensureStock(product.stock, nextQuantity);
        if (currentItem) {
            await this.prisma.cartItem.update({
                where: { id: currentItem.id },
                data: { quantity: nextQuantity, price: product.price },
            });
        }
        else {
            await this.prisma.cartItem.create({
                data: {
                    cartId: cart.id,
                    productId: product.id,
                    quantity: dto.quantity,
                    price: product.price,
                },
            });
        }
        return this.getCart(owner);
    }
    async updateItem(owner, itemId, dto) {
        const cart = await this.getOrCreateCart(owner);
        const item = cart.items.find((cartItem) => cartItem.id === itemId);
        if (!item) {
            throw new common_1.NotFoundException('Cart item not found.');
        }
        const product = await this.getOrderableProduct(item.productId);
        this.ensureStock(product.stock, dto.quantity);
        await this.prisma.cartItem.update({
            where: { id: item.id },
            data: { quantity: dto.quantity, price: product.price },
        });
        return this.getCart(owner);
    }
    async removeItem(owner, itemId) {
        const cart = await this.getOrCreateCart(owner);
        const item = cart.items.find((cartItem) => cartItem.id === itemId);
        if (!item) {
            throw new common_1.NotFoundException('Cart item not found.');
        }
        await this.prisma.cartItem.delete({ where: { id: item.id } });
        return this.getCart(owner);
    }
    async clear(owner) {
        const cart = await this.getOrCreateCart(owner);
        await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
        return this.getCart(owner);
    }
    async getOrCreateCart(owner) {
        if (!owner.customerId && !owner.sessionId) {
            throw new common_1.BadRequestException('Cart session is required.');
        }
        if (owner.customerId) {
            const userCart = await this.prisma.cart.findFirst({
                where: { customerId: owner.customerId },
                include: cartInclude,
            });
            const cart = userCart ??
                (await this.prisma.cart.create({
                    data: { customerId: owner.customerId },
                    include: cartInclude,
                }));
            if (owner.sessionId) {
                await this.mergeSessionCart(owner.sessionId, cart.id);
            }
            return this.prisma.cart.findUniqueOrThrow({
                where: { id: cart.id },
                include: cartInclude,
            });
        }
        const sessionCart = await this.prisma.cart.findFirst({
            where: { sessionId: owner.sessionId },
            include: cartInclude,
        });
        return (sessionCart ??
            this.prisma.cart.create({
                data: { sessionId: owner.sessionId },
                include: cartInclude,
            }));
    }
    async mergeSessionCart(sessionId, targetCartId) {
        const sessionCart = await this.prisma.cart.findFirst({
            where: { sessionId, customerId: null },
            include: { items: true },
        });
        if (!sessionCart || sessionCart.id === targetCartId)
            return;
        for (const item of sessionCart.items) {
            const existing = await this.prisma.cartItem.findUnique({
                where: {
                    cartId_productId: { cartId: targetCartId, productId: item.productId },
                },
            });
            if (existing) {
                await this.prisma.cartItem.update({
                    where: { id: existing.id },
                    data: {
                        quantity: existing.quantity + item.quantity,
                        price: item.price,
                    },
                });
            }
            else {
                await this.prisma.cartItem.create({
                    data: {
                        cartId: targetCartId,
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                    },
                });
            }
        }
        await this.prisma.cartItem.deleteMany({
            where: { cartId: sessionCart.id },
        });
        await this.prisma.cart.delete({ where: { id: sessionCart.id } });
    }
    async getOrderableProduct(productId) {
        const product = await this.prisma.product.findFirst({
            where: {
                id: productId,
                deletedAt: null,
                status: client_1.ProductStatus.ACTIVE,
                category: { isActive: true, deletedAt: null },
            },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product is not available.');
        }
        if (product.stock <= 0) {
            throw new common_1.BadRequestException('Product is out of stock.');
        }
        return product;
    }
    ensureStock(stock, quantity) {
        if (quantity > stock) {
            throw new common_1.BadRequestException('Requested quantity exceeds stock.');
        }
    }
    formatCart(cart) {
        const subtotal = cart.items.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
        return {
            ...cart,
            subtotal,
            itemCount: cart.items.reduce((total, item) => total + item.quantity, 0),
        };
    }
};
exports.CartsService = CartsService;
exports.CartsService = CartsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartsService);
//# sourceMappingURL=carts.service.js.map