import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import {
  omitPasswordHash,
  omitPasswordHashFromList,
} from '../common/utils/sanitize-user';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { QueryStaffDto } from './dto/query-staff.dto';
import { UpdateStaffPermissionsDto } from './dto/update-staff-permissions.dto';
import { UpdateStaffStatusDto } from './dto/update-staff-status.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

const staffInclude = {
  userPermissions: { include: { permission: true } },
  attendances: { orderBy: { createdAt: 'desc' as const }, take: 5 },
};

type StaffSnapshotInput = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  deletedAt: Date | null;
};

@Injectable()
export class StaffService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
    private readonly mail: MailService,
  ) {}

  async findAll(query: QueryStaffDto = {}) {
    const search = query.search?.trim();
    const where: Prisma.UserWhereInput = {
      role: UserRole.STAFF,
      deletedAt: null,
      status: query.status,
      ...(search
        ? {
            OR: [
              { name: { contains: search } },
              { email: { contains: search } },
              { phone: { contains: search } },
            ],
          }
        : {}),
    };

    if (!query.page && !query.limit && !search) {
      const staff = await this.prisma.user.findMany({
        where,
        include: staffInclude,
        orderBy: { createdAt: 'desc' },
      });

      return omitPasswordHashFromList(staff);
    }

    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 50);
    const skip = (page - 1) * limit;

    const [staff, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        include: staffInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items: omitPasswordHashFromList(staff),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const staff = await this.prisma.user.findFirst({
      where: { id, role: UserRole.STAFF, deletedAt: null },
      include: staffInclude,
    });

    if (!staff) {
      throw new NotFoundException('Staff not found.');
    }

    return omitPasswordHash(staff);
  }

  async create(dto: CreateStaffDto, actorId?: string) {
    await this.ensureUniqueContact(dto.email, dto.phone);
    const passwordHash = await bcrypt.hash(dto.password, 10);

    const staff = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        passwordHash,
        role: UserRole.STAFF,
        status: UserStatus.ACTIVE,
      },
      include: staffInclude,
    });

    await this.auditLogs.record({
      actorId,
      action: 'STAFF_CREATED',
      entity: 'User',
      entityId: staff.id,
      newValue: this.snapshot(staff),
    });
    await this.mail.sendStaffAccountCreated(
      staff.email,
      staff.name,
      dto.password,
    );

    return omitPasswordHash(staff);
  }

  async update(id: string, dto: UpdateStaffDto, actorId?: string) {
    const before = await this.findOne(id);
    await this.ensureUniqueContact(dto.email, dto.phone, id);

    const staff = await this.prisma.user.update({
      where: { id },
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        passwordHash: dto.password
          ? await bcrypt.hash(dto.password, 10)
          : undefined,
      },
      include: staffInclude,
    });

    await this.auditLogs.record({
      actorId,
      action: 'STAFF_UPDATED',
      entity: 'User',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(staff),
    });

    return omitPasswordHash(staff);
  }

  async remove(id: string, actorId?: string) {
    const before = await this.findOne(id);

    const staff = await this.prisma.user.update({
      where: { id },
      data: { status: UserStatus.INACTIVE, deletedAt: new Date() },
    });

    await this.auditLogs.record({
      actorId,
      action: 'STAFF_DELETED',
      entity: 'User',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(staff),
    });

    return omitPasswordHash(staff);
  }

  async updateStatus(id: string, dto: UpdateStaffStatusDto, actorId?: string) {
    const before = await this.findOne(id);

    const staff = await this.prisma.user.update({
      where: { id },
      data: { status: dto.status },
      include: staffInclude,
    });

    await this.auditLogs.record({
      actorId,
      action: 'STAFF_STATUS_UPDATED',
      entity: 'User',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(staff),
    });

    return staff;
  }

  async listPermissions() {
    return this.prisma.permission.findMany({ orderBy: { code: 'asc' } });
  }

  async updatePermissions(
    id: string,
    dto: UpdateStaffPermissionsDto,
    actorId?: string,
  ) {
    const before = await this.findOne(id);

    const permissions = await this.prisma.permission.findMany({
      where: { id: { in: dto.permissionIds } },
    });

    if (permissions.length !== dto.permissionIds.length) {
      throw new NotFoundException('One or more permissions were not found.');
    }

    await this.prisma.$transaction([
      this.prisma.userPermission.deleteMany({ where: { userId: id } }),
      this.prisma.userPermission.createMany({
        data: dto.permissionIds.map((permissionId) => ({
          userId: id,
          permissionId,
        })),
        skipDuplicates: true,
      }),
    ]);

    const after = await this.findOne(id);
    await this.auditLogs.record({
      actorId,
      action: 'STAFF_PERMISSIONS_UPDATED',
      entity: 'User',
      entityId: id,
      oldValue: {
        staff: this.snapshot(before),
        permissions: before.userPermissions.map((item) => item.permission.code),
      },
      newValue: {
        staff: this.snapshot(after),
        permissions: after.userPermissions.map((item) => item.permission.code),
      },
    });

    return after;
  }

  private snapshot(staff: StaffSnapshotInput) {
    return {
      id: staff.id,
      name: staff.name,
      email: staff.email,
      phone: staff.phone,
      role: staff.role,
      status: staff.status,
      deletedAt: staff.deletedAt?.toISOString() ?? null,
    };
  }

  private async ensureUniqueContact(
    email?: string,
    phone?: string,
    currentId?: string,
  ) {
    if (!email && !phone) return;

    const or: Prisma.UserWhereInput[] = [];
    if (email) or.push({ email });
    if (phone) or.push({ phone });

    const existing = await this.prisma.user.findFirst({
      where: {
        OR: or,
        deletedAt: null,
      },
    });

    if (existing && existing.id !== currentId) {
      throw new ConflictException('Email or phone is already used.');
    }
  }
}
