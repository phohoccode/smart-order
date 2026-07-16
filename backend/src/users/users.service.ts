import { Injectable } from '@nestjs/common';
import { Prisma, User, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthUser } from '../common/types/auth-user';
import { CreateUserDto } from './dto/create-user.dto';

const userInclude = {
  userPermissions: {
    include: {
      permission: true,
    },
  },
} satisfies Prisma.UserInclude;

type UserWithPermissions = Prisma.UserGetPayload<{
  include: typeof userInclude;
}>;

const ROLE_PERMISSION_CACHE_TTL_MS = 60_000;

@Injectable()
export class UsersService {
  private readonly rolePermissionCache = new Map<
    UserRole,
    { expiresAt: number; value: string[] }
  >();

  constructor(private readonly prisma: PrismaService) {}

  async findByIdentifier(identifier: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { phone: identifier }],
        deletedAt: null,
      },
      include: userInclude,
    });
  }

  async findById(id: string) {
    return this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      include: userInclude,
    });
  }

  async create(dto: CreateUserDto): Promise<User> {
    const passwordHash = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        passwordHash,
        role: dto.role ?? UserRole.CUSTOMER,
        status: dto.status,
      },
    });
  }

  async getRolePermissions(role: UserRole): Promise<string[]> {
    if (role === UserRole.STAFF) {
      return [];
    }

    const cached = this.rolePermissionCache.get(role);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.value;
    }

    const rolePermissions = await this.prisma.rolePermission.findMany({
      where: { role },
      include: { permission: true },
    });

    const permissions = rolePermissions.map((item) => item.permission.code);
    this.rolePermissionCache.set(role, {
      expiresAt: Date.now() + ROLE_PERMISSION_CACHE_TTL_MS,
      value: permissions,
    });

    return permissions;
  }

  async toAuthUser(user: UserWithPermissions): Promise<AuthUser> {
    const rolePermissions = await this.getRolePermissions(user.role);
    const userPermissions = user.userPermissions.map(
      (item) => item.permission.code,
    );

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      role: user.role,
      isVip: user.isVip,
      permissions: Array.from(
        new Set([...rolePermissions, ...userPermissions]),
      ),
    };
  }
}
