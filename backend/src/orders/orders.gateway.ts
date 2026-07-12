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
import { OrderStatus, PaymentStatus, UserRole } from '@prisma/client';
import { DefaultEventsMap, Server, Socket } from 'socket.io';
import type { JwtPayload } from '../common/types/auth-user';
import { PrismaService } from '../prisma/prisma.service';

type OrderSocketUser = {
  id: string;
  role: UserRole;
};

type OrderSocketData = {
  user?: OrderSocketUser;
};

type OrderSocket = Socket<
  DefaultEventsMap,
  DefaultEventsMap,
  DefaultEventsMap,
  OrderSocketData
>;

type OrderServer = Server<
  DefaultEventsMap,
  DefaultEventsMap,
  DefaultEventsMap,
  OrderSocketData
>;

export type OrderRealtimePayload = {
  orderId: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  updatedAt: string;
};

type OrderRealtimeEvent =
  | 'kitchen.order.updated'
  | 'order.created'
  | 'order.status.changed'
  | 'order.updated'
  | 'pos.order.created'
  | 'staff.order.updated';

type OrderRealtimeSource = {
  customerId?: string | null;
  id: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  updatedAt: Date | string;
};

@WebSocketGateway({
  namespace: 'orders',
  cors: {
    origin: process.env.FRONTEND_URL?.split(',').map((origin) =>
      origin.trim(),
    ) ?? ['http://localhost:3000'],
    credentials: true,
  },
})
export class OrdersGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  private server!: OrderServer;

  private readonly logger = new Logger(OrdersGateway.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  afterInit() {
    this.logger.log('Orders gateway initialized');
  }

  async handleConnection(client: OrderSocket) {
    try {
      const user = await this.authenticate(client);
      client.data.user = { id: user.id, role: user.role };
      await this.joinDefaultRooms(client, user.id, user.role);
    } catch (error) {
      this.logger.warn(
        `Rejected orders socket: ${
          error instanceof Error ? error.message : 'Unauthorized'
        }`,
      );
      client.disconnect(true);
    }
  }

  handleDisconnect(client: OrderSocket) {
    const user = client.data.user;
    if (user) {
      this.logger.debug(`Orders socket disconnected: ${user.id}`);
    }
  }

  @SubscribeMessage('order.join')
  async joinRoom(
    @ConnectedSocket() client: OrderSocket,
    @MessageBody() payload?: unknown,
  ) {
    const user = client.data.user;
    const room = this.parseRoom(payload);
    if (!user || !room) return { ok: false };

    const allowed = await this.canJoinRoom(user, room);
    if (!allowed) return { ok: false };

    await client.join(room);
    return { ok: true };
  }

  emitCreated(order: OrderRealtimeSource) {
    this.emitToOrderRooms('order.created', order);
    this.emitToRooms('staff.order.updated', this.getStaffRooms(), order);
    this.emitToRooms('kitchen.order.updated', this.getKitchenRooms(), order);
  }

  emitPosCreated(order: OrderRealtimeSource) {
    this.emitToRooms(
      'pos.order.created',
      this.getStaffAndKitchenRooms(),
      order,
    );
    this.emitToOrderRooms('order.created', order);
  }

  emitUpdated(order: OrderRealtimeSource) {
    this.emitToOrderRooms('order.updated', order);
    this.emitToRooms('staff.order.updated', this.getStaffRooms(), order);
    this.emitToRooms('kitchen.order.updated', this.getKitchenRooms(), order);
  }

  emitStatusChanged(order: OrderRealtimeSource) {
    this.emitToOrderRooms('order.status.changed', order);
    this.emitToRooms('staff.order.updated', this.getStaffRooms(), order);
    this.emitToRooms('kitchen.order.updated', this.getKitchenRooms(), order);
  }

  private emitToOrderRooms(
    event: OrderRealtimeEvent,
    order: OrderRealtimeSource,
  ) {
    const rooms = this.getOrderRooms(order);
    this.server.to([...rooms]).emit(event, this.toPayload(order));
  }

  private emitToRooms(
    event: OrderRealtimeEvent,
    rooms: Set<string>,
    order: OrderRealtimeSource,
  ) {
    this.server.to([...rooms]).emit(event, this.toPayload(order));
  }

  private toPayload(order: OrderRealtimeSource): OrderRealtimePayload {
    return {
      orderId: order.id,
      paymentStatus: order.paymentStatus,
      status: order.status,
      updatedAt: new Date(order.updatedAt).toISOString(),
    };
  }

  private getOrderRooms(order: OrderRealtimeSource) {
    const rooms = new Set<string>([
      this.getOrderRoom(order.id),
      'staff:orders',
      'admin:orders',
      'kitchen:orders',
    ]);
    if (order.customerId) rooms.add(this.getUserRoom(order.customerId));
    return rooms;
  }

  private getKitchenRooms() {
    return new Set<string>(['admin:orders', 'kitchen:orders']);
  }

  private getStaffRooms() {
    return new Set<string>(['admin:orders', 'staff:orders']);
  }

  private getStaffAndKitchenRooms() {
    return new Set<string>(['admin:orders', 'kitchen:orders', 'staff:orders']);
  }

  private async authenticate(client: OrderSocket) {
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

  private extractToken(client: OrderSocket) {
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

  private async joinDefaultRooms(
    client: OrderSocket,
    userId: string,
    role: UserRole,
  ) {
    await client.join(this.getUserRoom(userId));
    if (role === UserRole.STAFF) await client.join('staff:orders');
    if (role === UserRole.STAFF) await client.join('kitchen:orders');
    if (role === UserRole.ADMIN) {
      await client.join('admin:orders');
      await client.join('staff:orders');
      await client.join('kitchen:orders');
    }
  }

  private async canJoinRoom(user: OrderSocketUser, room: string) {
    if (room === this.getUserRoom(user.id)) return true;
    if (room === 'staff:orders') {
      return user.role === UserRole.STAFF || user.role === UserRole.ADMIN;
    }
    if (room === 'kitchen:orders') {
      return user.role === UserRole.STAFF || user.role === UserRole.ADMIN;
    }
    if (room === 'admin:orders') return user.role === UserRole.ADMIN;

    const orderId = this.parseOrderRoom(room);
    if (!orderId) return false;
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

  private getUserRoom(userId: string) {
    return `user:${userId}`;
  }

  private getOrderRoom(orderId: string) {
    return `order:${orderId}`;
  }

  private parseOrderRoom(room: string) {
    return room.startsWith('order:') ? room.slice('order:'.length) : null;
  }

  private parseRoom(payload: unknown) {
    if (!this.isRecord(payload)) return null;
    const room = payload.room;
    return typeof room === 'string' && room.trim() ? room.trim() : null;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}
