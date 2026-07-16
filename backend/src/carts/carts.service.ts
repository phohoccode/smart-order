import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, ProductStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CartSessionService } from './cart-session.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

type CartOwner = { customerId?: string; sessionId?: string };

const cartInclude = {
  items: {
    include: {
      product: {
        include: {
          category: true,
          images: { orderBy: { sortOrder: 'asc' as const } },
        },
      },
    },
    orderBy: { createdAt: 'desc' as const },
  },
} satisfies Prisma.CartInclude;

@Injectable()
export class CartsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cartSessions: CartSessionService,
  ) {}

  async getCart(owner: CartOwner) {
    const cart = await this.getOrCreateCart(owner);
    return this.formatCart(cart);
  }

  async addItem(owner: CartOwner, dto: AddCartItemDto) {
    const cart = await this.getOrCreateCart(owner);
    const product = await this.getOrderableProduct(dto.productId);

    const currentItem = cart.items.find(
      (item) => item.productId === product.id,
    );
    const nextQuantity = (currentItem?.quantity ?? 0) + dto.quantity;
    this.ensureStock(product.stock, nextQuantity);

    if (currentItem) {
      await this.prisma.cartItem.update({
        where: { id: currentItem.id },
        data: { quantity: nextQuantity, price: product.price },
      });
    } else {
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

  async updateItem(owner: CartOwner, itemId: string, dto: UpdateCartItemDto) {
    const cart = await this.getOrCreateCart(owner);
    const item = cart.items.find((cartItem) => cartItem.id === itemId);

    if (!item) {
      throw new NotFoundException('Cart item not found.');
    }

    const product = await this.getOrderableProduct(item.productId);
    this.ensureStock(product.stock, dto.quantity);

    await this.prisma.cartItem.update({
      where: { id: item.id },
      data: { quantity: dto.quantity, price: product.price },
    });

    return this.getCart(owner);
  }

  async removeItem(owner: CartOwner, itemId: string) {
    const cart = await this.getOrCreateCart(owner);
    const item = cart.items.find((cartItem) => cartItem.id === itemId);

    if (!item) {
      throw new NotFoundException('Cart item not found.');
    }

    await this.prisma.cartItem.delete({ where: { id: item.id } });
    return this.getCart(owner);
  }

  async clear(owner: CartOwner) {
    const cart = await this.getOrCreateCart(owner);
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return this.getCart(owner);
  }

  private async getOrCreateCart(owner: CartOwner) {
    if (!owner.customerId && !owner.sessionId) {
      throw new BadRequestException('Cart session is required.');
    }

    const sessionId = owner.sessionId
      ? this.cartSessions.verifyAndHash(owner.sessionId)
      : undefined;

    if (owner.customerId) {
      const userCart = await this.prisma.cart.findFirst({
        where: { customerId: owner.customerId },
        include: cartInclude,
      });

      const cart =
        userCart ??
        (await this.prisma.cart.create({
          data: { customerId: owner.customerId },
          include: cartInclude,
        }));

      if (sessionId) {
        await this.mergeSessionCart(sessionId, cart.id);
      }

      return this.prisma.cart.findUniqueOrThrow({
        where: { id: cart.id },
        include: cartInclude,
      });
    }

    const sessionCart = await this.prisma.cart.findUnique({
      where: { sessionId },
      include: cartInclude,
    });

    if (sessionCart) return sessionCart;

    try {
      return await this.prisma.cart.create({
        data: { sessionId },
        include: cartInclude,
      });
    } catch (error) {
      if (!this.isUniqueConstraintError(error)) throw error;
      return this.prisma.cart.findUniqueOrThrow({
        where: { sessionId },
        include: cartInclude,
      });
    }
  }

  private async mergeSessionCart(sessionId: string, targetCartId: string) {
    await this.prisma.$transaction(async (transaction) => {
      const sessionCart = await transaction.cart.findUnique({
        where: { sessionId, customerId: null },
        include: { items: true },
      });

      if (!sessionCart || sessionCart.id === targetCartId) return;

      const claimed = await transaction.cart.updateMany({
        where: {
          id: sessionCart.id,
          sessionId,
          customerId: null,
        },
        data: { sessionId: null },
      });
      if (claimed.count === 0) return;

      for (const item of sessionCart.items) {
        await transaction.cartItem.upsert({
          where: {
            cartId_productId: {
              cartId: targetCartId,
              productId: item.productId,
            },
          },
          update: {
            quantity: { increment: item.quantity },
            price: item.price,
          },
          create: {
            cartId: targetCartId,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          },
        });
      }

      await transaction.cartItem.deleteMany({
        where: { cartId: sessionCart.id },
      });
      await transaction.cart.delete({ where: { id: sessionCart.id } });
    });
  }

  private isUniqueConstraintError(error: unknown) {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    );
  }

  private async getOrderableProduct(productId: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        id: productId,
        deletedAt: null,
        status: ProductStatus.ACTIVE,
        category: { isActive: true, deletedAt: null },
      },
    });

    if (!product) {
      throw new NotFoundException('Product is not available.');
    }

    if (product.stock <= 0) {
      throw new BadRequestException('Product is out of stock.');
    }

    return product;
  }

  private ensureStock(stock: number, quantity: number) {
    if (quantity > stock) {
      throw new BadRequestException('Số lượng yêu cầu vượt quá tồn kho.');
    }
  }

  private formatCart(
    cart: Prisma.CartGetPayload<{ include: typeof cartInclude }>,
  ) {
    const subtotal = cart.items.reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0,
    );

    return {
      ...cart,
      subtotal,
      itemCount: cart.items.reduce((total, item) => total + item.quantity, 0),
    };
  }
}
