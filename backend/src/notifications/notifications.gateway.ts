import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UserRole, type Notification } from '@prisma/client';
import { DefaultEventsMap, Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma/prisma.service';
import type { JwtPayload } from '../common/types/auth-user';

type SocketUser = {
  id: string;
  role: UserRole;
};

type NotificationDeletedPayload = {
  id: string;
};

type NotificationReadAllPayload = {
  role: UserRole;
  updated: number;
  userId: string;
};

type ServerToClientEvents = {
  'notification.created': (payload: Notification) => void;
  'notification.deleted': (payload: NotificationDeletedPayload) => void;
  'notification.read': (payload: Notification) => void;
  'notification.readAll': (payload: NotificationReadAllPayload) => void;
  'notification.updated': (payload: Notification) => void;
};

type NotificationSocketData = {
  user?: SocketUser;
};

type NotificationSocket = Socket<
  DefaultEventsMap,
  DefaultEventsMap,
  DefaultEventsMap,
  NotificationSocketData
>;

type NotificationServer = Server<
  DefaultEventsMap,
  ServerToClientEvents,
  DefaultEventsMap,
  NotificationSocketData
>;

type NotificationRealtimePayloadMap = {
  'notification.created': Notification;
  'notification.deleted': NotificationDeletedPayload;
  'notification.read': Notification;
  'notification.readAll': NotificationReadAllPayload;
  'notification.updated': Notification;
};

type NotificationRealtimeEvent = keyof NotificationRealtimePayloadMap;

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL?.split(',').map((origin) =>
      origin.trim(),
    ) ?? ['http://localhost:3000'],
    credentials: true,
  },
})
export class NotificationsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  private server!: NotificationServer;

  private readonly logger = new Logger(NotificationsGateway.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  afterInit() {
    this.logger.log('Notification gateway initialized');
  }

  async handleConnection(client: NotificationSocket) {
    try {
      const user = await this.authenticate(client);
      client.data.user = { id: user.id, role: user.role };
      await this.joinDefaultRooms(client, user.id, user.role);
    } catch (error) {
      this.logger.warn(
        `Rejected notification socket: ${
          error instanceof Error ? error.message : 'Unauthorized'
        }`,
      );
      client.disconnect(true);
    }
  }

  handleDisconnect(client: NotificationSocket) {
    const user = client.data.user;
    if (user) {
      this.logger.debug(`Notification socket disconnected: ${user.id}`);
    }
  }

  emitCreated(notification: Notification) {
    this.emitToNotificationRooms('notification.created', notification);
  }

  emitUpdated(notification: Notification) {
    this.emitToNotificationRooms('notification.updated', notification);
  }

  emitDeleted(notification: Notification) {
    const rooms = new Set<string>();
    if (notification.userId) rooms.add(this.getUserRoom(notification.userId));
    if (notification.role) {
      rooms.add(this.getRoleRoom(notification.role));
    }

    this.emitToRooms('notification.deleted', { id: notification.id }, rooms);
  }

  emitRead(notification: Notification) {
    this.emitToNotificationRooms('notification.read', notification);
  }

  emitReadAll(payload: NotificationReadAllPayload) {
    this.server
      .to(this.getUserRoom(payload.userId))
      .to(this.getRoleRoom(payload.role))
      .emit('notification.readAll', payload);
  }

  private emitToNotificationRooms(
    event: Extract<
      NotificationRealtimeEvent,
      'notification.created' | 'notification.read' | 'notification.updated'
    >,
    notification: Notification,
  ) {
    const rooms = new Set<string>();
    if (notification.userId) rooms.add(this.getUserRoom(notification.userId));
    if (notification.role) {
      rooms.add(this.getRoleRoom(notification.role));
    }

    this.emitToRooms(event, notification, rooms);
  }

  private emitToRooms(
    event: Extract<
      NotificationRealtimeEvent,
      'notification.created' | 'notification.read' | 'notification.updated'
    >,
    payload: Notification,
    rooms: Set<string>,
  ): void;
  private emitToRooms(
    event: 'notification.deleted',
    payload: NotificationDeletedPayload,
    rooms: Set<string>,
  ): void;
  private emitToRooms(
    event: 'notification.readAll',
    payload: NotificationReadAllPayload,
    rooms: Set<string>,
  ): void;
  private emitToRooms(
    event: NotificationRealtimeEvent,
    payload:
      | Notification
      | NotificationDeletedPayload
      | NotificationReadAllPayload,
    rooms: Set<string>,
  ) {
    if (!rooms.size) return;
    const target = this.server.to([...rooms]);

    if (event === 'notification.deleted') {
      target.emit(
        'notification.deleted',
        payload as NotificationDeletedPayload,
      );
      return;
    }
    if (event === 'notification.readAll') {
      target.emit(
        'notification.readAll',
        payload as NotificationReadAllPayload,
      );
      return;
    }

    target.emit(event, payload as Notification);
  }

  private async authenticate(client: NotificationSocket) {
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

  private extractToken(client: NotificationSocket) {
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
    client: NotificationSocket,
    userId: string,
    role: UserRole,
  ) {
    for (const room of this.getAllowedRooms(userId, role)) {
      await client.join(room);
    }
  }

  private getAllowedRooms(userId: string, role: UserRole) {
    return [this.getUserRoom(userId), this.getRoleRoom(role)];
  }

  private getUserRoom(userId: string) {
    return `user:${userId}`;
  }

  private getRoleRoom(role: UserRole) {
    return `role:${role}`;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
}
