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
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { QueryCustomersDto } from './dto/query-customers.dto';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { recognizedRevenueOrderWhere } from '../revenue/revenue-policy';

const customerInclude = {
  customerProfile: true,
  addresses: {
    where: { deletedAt: null },
    include: { deliveryZone: true },
    orderBy: [{ isDefault: 'desc' as const }, { createdAt: 'desc' as const }],
  },
  _count: {
    select: { orders: { where: recognizedRevenueOrderWhere } },
  },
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

      return omitPasswordHashFromList(await this.withSalesStats(customers));
    }

    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });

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
      items: omitPasswordHashFromList(await this.withSalesStats(customers)),
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findOne(id: string) {
    const customer = await this.prisma.user.findFirst({
      where: { id, role: UserRole.CUSTOMER, deletedAt: null },
      include: customerInclude,
    });

    if (!customer) {
      throw new NotFoundException('Khách hàng không tồn tại.');
    }

    const [customerWithStats] = await this.withSalesStats([customer]);
    return omitPasswordHash(customerWithStats);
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

    const [userWithStats] = await this.withSalesStats([user]);
    return omitPasswordHash(userWithStats);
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

    const [userWithStats] = await this.withSalesStats([user]);
    return omitPasswordHash(userWithStats);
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

  private async withSalesStats<
    T extends {
      id: string;
      customerProfile: {
        totalOrders: number;
        totalSpent: Prisma.Decimal;
      } | null;
    },
  >(customers: T[]) {
    if (!customers.length) return customers;

    const totals = await this.prisma.order.groupBy({
      by: ['customerId'],
      where: {
        ...recognizedRevenueOrderWhere,
        customerId: { in: customers.map((customer) => customer.id) },
      },
      _count: { _all: true },
      _sum: { totalAmount: true },
    });
    const totalsByCustomer = new Map(
      totals.flatMap((total) =>
        total.customerId ? [[total.customerId, total] as const] : [],
      ),
    );

    return customers.map((customer) => {
      const total = totalsByCustomer.get(customer.id);
      return {
        ...customer,
        customerProfile: customer.customerProfile
          ? {
              ...customer.customerProfile,
              totalOrders: total?._count._all ?? 0,
              totalSpent: total?._sum.totalAmount ?? new Prisma.Decimal(0),
            }
          : null,
      };
    });
  }
}
