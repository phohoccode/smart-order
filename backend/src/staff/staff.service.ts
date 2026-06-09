import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffPermissionsDto } from './dto/update-staff-permissions.dto';
import { UpdateStaffStatusDto } from './dto/update-staff-status.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

const staffInclude = {
  userPermissions: { include: { permission: true } },
  attendances: { orderBy: { createdAt: 'desc' as const }, take: 5 },
};

@Injectable()
export class StaffService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(status?: UserStatus) {
    return this.prisma.user.findMany({
      where: { role: UserRole.STAFF, deletedAt: null, status },
      include: staffInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const staff = await this.prisma.user.findFirst({
      where: { id, role: UserRole.STAFF, deletedAt: null },
      include: staffInclude,
    });

    if (!staff) {
      throw new NotFoundException('Staff not found.');
    }

    return staff;
  }

  async create(dto: CreateStaffDto) {
    await this.ensureUniqueContact(dto.email, dto.phone);
    const passwordHash = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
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
  }

  async update(id: string, dto: UpdateStaffDto) {
    await this.findOne(id);
    await this.ensureUniqueContact(dto.email, dto.phone, id);

    return this.prisma.user.update({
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
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.user.update({
      where: { id },
      data: { status: UserStatus.INACTIVE, deletedAt: new Date() },
    });
  }

  async updateStatus(id: string, dto: UpdateStaffStatusDto) {
    await this.findOne(id);

    return this.prisma.user.update({
      where: { id },
      data: { status: dto.status },
      include: staffInclude,
    });
  }

  async listPermissions() {
    return this.prisma.permission.findMany({ orderBy: { code: 'asc' } });
  }

  async updatePermissions(id: string, dto: UpdateStaffPermissionsDto) {
    await this.findOne(id);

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

    return this.findOne(id);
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
