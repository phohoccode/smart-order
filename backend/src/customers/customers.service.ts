import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  omitPasswordHash,
  omitPasswordHashFromList,
} from '../common/utils/sanitize-user';
import { QueryCustomersDto } from './dto/query-customers.dto';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

const customerInclude = {
  customerProfile: true,
  addresses: {
    where: { deletedAt: null },
    include: { deliveryZone: true },
    orderBy: [{ isDefault: 'desc' as const }, { createdAt: 'desc' as const }],
  },
  _count: { select: { orders: true } },
} satisfies Prisma.UserInclude;

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryCustomersDto = {}) {
    const isVip =
      query.vip === undefined || query.vip === ''
        ? undefined
        : query.vip === 'true';
    const search = query.search?.trim();
    const where: Prisma.UserWhereInput = {
      role: UserRole.CUSTOMER,
      deletedAt: null,
      isVip,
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
      const customers = await this.prisma.user.findMany({
        where,
        include: customerInclude,
        orderBy: { createdAt: 'desc' },
      });

      return omitPasswordHashFromList(customers);
    }

    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 50);
    const skip = (page - 1) * limit;

    const [customers, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        include: customerInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items: omitPasswordHashFromList(customers),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const customer = await this.prisma.user.findFirst({
      where: { id, role: UserRole.CUSTOMER, deletedAt: null },
      include: customerInclude,
    });

    if (!customer) {
      throw new NotFoundException('Customer not found.');
    }

    return omitPasswordHash(customer);
  }

  async findMe(customerId: string) {
    return this.findOne(customerId);
  }

  async update(id: string, dto: UpdateCustomerDto) {
    await this.findOne(id);
    await this.ensureUniqueContact(dto.email, dto.phone, id);

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        customerProfile:
          dto.note === undefined
            ? undefined
            : {
                upsert: {
                  create: { note: dto.note },
                  update: { note: dto.note },
                },
              },
      },
      include: customerInclude,
    });

    return omitPasswordHash(user);
  }

  updateMe(customerId: string, dto: UpdateCustomerDto) {
    return this.update(customerId, dto);
  }

  async updateVip(id: string, dto: UpdateCustomerVipDto) {
    await this.findOne(id);

    const user = await this.prisma.user.update({
      where: { id },
      data: { isVip: dto.isVip },
      include: customerInclude,
    });

    return omitPasswordHash(user);
  }

  async findOrders(id: string) {
    await this.findOne(id);

    return this.prisma.order.findMany({
      where: { customerId: id },
      include: { items: true, payments: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  private async ensureUniqueContact(
    email?: string,
    phone?: string,
    currentId?: string,
  ) {
    const or: Prisma.UserWhereInput[] = [];
    if (email) or.push({ email });
    if (phone) or.push({ phone });
    if (!or.length) return;

    const existing = await this.prisma.user.findFirst({
      where: { OR: or, deletedAt: null },
    });

    if (existing && existing.id !== currentId) {
      throw new ConflictException('Email hoặc số điện thoại đã được sử dụng.');
    }
  }
}
