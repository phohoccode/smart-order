import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  UserRole,
} from '@prisma/client';
import { DefaultEventsMap, Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma/prisma.service';
import type { JwtPayload } from '../common/types/auth-user';

type PaymentSocketUser = {
  id: string;
  role: UserRole;
};

type PaymentSocketData = {
  user?: PaymentSocketUser;
};

type PaymentRealtimePayload = {
  amount: number;
  method: PaymentMethod;
  orderId: string;
  orderStatus: OrderStatus;
  paidAt: string | null;
  paymentId: string;
  paymentStatus: PaymentStatus;
};

type PaymentRealtimeSource = PaymentRealtimePayload & {
  customerId?: string | null;
};

type ServerToClientEvents = {
  'payment.paid': (payload: PaymentRealtimePayload) => void;
  'payment.updated': (payload: PaymentRealtimePayload) => void;
};

type PaymentSocket = Socket<
  DefaultEventsMap,
  DefaultEventsMap,
  DefaultEventsMap,
  PaymentSocketData
>;

type PaymentServer = Server<
  DefaultEventsMap,
  ServerToClientEvents,
  DefaultEventsMap,
  PaymentSocketData
>;

@WebSocketGateway({
  namespace: 'payments',
})
export class PaymentsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  private server!: PaymentServer;

  private readonly logger = new Logger(PaymentsGateway.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  afterInit() {
    this.logger.log('Payment gateway initialized');
  }

  async handleConnection(client: PaymentSocket) {
    try {
      const user = await this.authenticate(client);
      client.data.user = { id: user.id, role: user.role };
      await this.joinDefaultRooms(client, user.id, user.role);
    } catch (error) {
      this.logger.warn(
        `Rejected payment socket: ${
          error instanceof Error ? error.message : 'Unauthorized'
        }`,
      );
      client.disconnect(true);
    }
  }

  handleDisconnect(client: PaymentSocket) {
    const user = client.data.user;
    if (user) {
      this.logger.debug(`Payment socket disconnected: ${user.id}`);
    }
  }

  @SubscribeMessage('payment.join')
  async joinPaymentRoom(
    @ConnectedSocket() client: PaymentSocket,
    @MessageBody() payload?: unknown,
  ) {
    const user = client.data.user;
    const orderId = this.parseOrderId(payload);
    if (!user || !orderId) return { ok: false };

    const canAccess = await this.canAccessOrder(user, orderId);
    if (!canAccess) return { ok: false };

    await client.join(this.getOrderRoom(orderId));
    return { ok: true };
  }

  @SubscribeMessage('payment.leave')
  async leavePaymentRoom(
    @ConnectedSocket() client: PaymentSocket,
    @MessageBody() payload?: unknown,
  ) {
    const orderId = this.parseOrderId(payload);
    if (!orderId) return { ok: false };

    await client.leave(this.getOrderRoom(orderId));
    return { ok: true };
  }

  emitPaymentUpdated(payload: PaymentRealtimeSource) {
    this.emitToPaymentRooms('payment.updated', payload);
  }

  emitPaymentPaid(payload: PaymentRealtimeSource) {
    this.emitToPaymentRooms('payment.paid', payload);
  }

  private emitToPaymentRooms(
    event: keyof ServerToClientEvents,
    payload: PaymentRealtimeSource,
  ) {
    const target = this.server.to([...this.getPaymentRooms(payload)]);
    const publicPayload = this.toPublicPayload(payload);

    if (event === 'payment.paid') {
      target.emit('payment.paid', publicPayload);
      return;
    }

    target.emit('payment.updated', publicPayload);
  }

  private toPublicPayload(
    payload: PaymentRealtimeSource,
  ): PaymentRealtimePayload {
    return {
      amount: payload.amount,
      method: payload.method,
      orderId: payload.orderId,
      orderStatus: payload.orderStatus,
      paidAt: payload.paidAt,
      paymentId: payload.paymentId,
      paymentStatus: payload.paymentStatus,
    };
  }

  private async authenticate(client: PaymentSocket) {
    const token = this.extractToken(client);
    if (!token) throw new UnauthorizedException('Missing token.');

    const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
      secret: this.configService.getOrThrow<string>('JWT_SECRET'),
    });
    if (!payload.sub || !payload.jti) {
      throw new UnauthorizedException('Invalid token.');
    }

    const revokedToken = await this.prisma.revokedAccessToken.findUnique({
      where: { tokenId: payload.jti },
      select: { id: true },
    });
    if (revokedToken) {
      throw new UnauthorizedException('Access token has been revoked.');
    }

    const user = await this.prisma.user.findFirst({
      where: { id: payload.sub, deletedAt: null },
      select: { id: true, role: true, status: true },
    });
    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('User is not active.');
    }

    return user;
  }

  private extractToken(client: PaymentSocket) {
    const auth = client.handshake.auth as unknown;
    if (this.isRecord(auth)) {
      const token = auth.token;
      if (typeof token === 'string' && token.trim()) {
        return token.trim();
      }
    }

    const header = client.handshake.headers.authorization;
    if (typeof header === 'string' && header.startsWith('Bearer ')) {
      return header.slice(7).trim();
    }

    return null;
  }

  private async canAccessOrder(user: PaymentSocketUser, orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      select: { customerId: true },
    });
    if (!order) return false;
    if (user.role === UserRole.ADMIN || user.role === UserRole.STAFF) {
      return true;
    }

    return order.customerId === user.id;
  }

  private getOrderRoom(orderId: string) {
    return `order:${orderId}`;
  }

  private getCustomerRoom(userId: string) {
    return `customer:${userId}`;
  }

  private getPaymentRooms(payload: PaymentRealtimeSource) {
    const rooms = new Set<string>([
      this.getOrderRoom(payload.orderId),
      'admin',
      'staff',
    ]);
    if (payload.customerId) {
      rooms.add(this.getCustomerRoom(payload.customerId));
    }
    return rooms;
  }

  private async joinDefaultRooms(
    client: PaymentSocket,
    userId: string,
    role: UserRole,
  ) {
    if (role === UserRole.ADMIN) await client.join('admin');
    if (role === UserRole.STAFF) await client.join('staff');
    if (role === UserRole.CUSTOMER) {
      await client.join(this.getCustomerRoom(userId));
    }
  }

  private parseOrderId(payload: unknown) {
    if (!this.isRecord(payload)) return null;
    const orderId = payload.orderId;
    return typeof orderId === 'string' && orderId.trim()
      ? orderId.trim()
      : null;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}
