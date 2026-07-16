import { BadRequestException, Injectable } from '@nestjs/common';
import {
  OrderItemStatus,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Prisma,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CountPoint,
  OrderStats,
  RevenuePoint,
  RevenueRange,
  RevenueSummary,
  TopProduct,
} from './revenue.types';
import { recognizedRevenueOrderWhere } from './revenue-policy';

@Injectable()
export class RevenueService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(range: RevenueRange): Promise<RevenueSummary> {
    const dateWhere = this.getDateWhere(range);
    const where = this.withDate(recognizedRevenueOrderWhere, dateWhere);

    const [revenue, totalOrders, completedOrders, cancelledOrders, paidOrders] =
      await Promise.all([
        this.prisma.order.aggregate({ where, _sum: { totalAmount: true } }),
        this.prisma.order.count({ where: dateWhere }),
        this.prisma.order.count({
          where: { ...dateWhere, status: OrderStatus.COMPLETED },
        }),
        this.prisma.order.count({
          where: { ...dateWhere, status: OrderStatus.CANCELLED },
        }),
        this.prisma.order.count({
          where: { ...dateWhere, paymentStatus: PaymentStatus.PAID },
        }),
      ]);

    const totalRevenue = Number(revenue._sum.totalAmount ?? 0);

    return {
      totalRevenue,
      totalOrders,
      completedOrders,
      cancelledOrders,
      paidOrders,
      averageOrderValue:
        paidOrders > 0 ? Math.round(totalRevenue / paidOrders) : 0,
    };
  }

  async getDaily(range: RevenueRange): Promise<RevenuePoint[]> {
    const fallback = this.defaultRange(30);
    return this.getSeries(
      range.from ?? fallback.from,
      range.to ?? fallback.to,
      'day',
    );
  }

  async getWeekly(range: RevenueRange): Promise<RevenuePoint[]> {
    const fallback = this.defaultRange(84);
    return this.getSeries(
      range.from ?? fallback.from,
      range.to ?? fallback.to,
      'week',
    );
  }

  async getMonthly(range: RevenueRange): Promise<RevenuePoint[]> {
    const fallback = this.defaultRange(365);
    return this.getSeries(
      range.from ?? fallback.from,
      range.to ?? fallback.to,
      'month',
    );
  }

  async getYearly(range: RevenueRange): Promise<RevenuePoint[]> {
    const fallback = this.defaultRange(365 * 3);
    return this.getSeries(
      range.from ?? fallback.from,
      range.to ?? fallback.to,
      'year',
    );
  }

  async getTopProducts(range: RevenueRange, limit = 10): Promise<TopProduct[]> {
    type TopProductRow = {
      productId: string;
      productName: string;
      quantity: bigint | number;
      revenue: Prisma.Decimal | number;
    };
    const safeLimit = Math.min(100, Math.max(1, Math.trunc(limit) || 10));
    const rows = await this.prisma.$queryRaw<TopProductRow[]>(Prisma.sql`
      SELECT
        oi.productId,
        MAX(oi.productName) AS productName,
        SUM(oi.quantity) AS quantity,
        SUM(oi.price * oi.quantity) AS revenue
      FROM order_items oi
      INNER JOIN orders o ON o.id = oi.orderId
      WHERE oi.status = ${OrderItemStatus.ACTIVE}
        AND o.paymentStatus = ${PaymentStatus.PAID}
        AND o.status <> ${OrderStatus.CANCELLED}
        ${this.sqlDateRange(range)}
      GROUP BY oi.productId
      ORDER BY quantity DESC, revenue DESC
      LIMIT ${safeLimit}
    `);

    return rows.map((row) => ({
      productId: row.productId,
      productName: row.productName,
      quantity: Number(row.quantity),
      revenue: Number(row.revenue),
    }));
  }

  async getOrderStats(range: RevenueRange): Promise<OrderStats> {
    const where = this.getDateWhere(range);
    const [statusGroups, methodGroups, paymentStatusGroups] = await Promise.all(
      [
        this.prisma.order.groupBy({
          by: ['status'],
          where,
          _count: { _all: true },
        }),
        this.prisma.order.groupBy({
          by: ['paymentMethod'],
          where,
          _count: { _all: true },
        }),
        this.prisma.order.groupBy({
          by: ['paymentStatus'],
          where,
          _count: { _all: true },
        }),
      ],
    );

    return {
      byStatus: this.groupedCounts(
        Object.values(OrderStatus),
        statusGroups.map((group) => [group.status, group._count._all]),
      ),
      byPaymentMethod: this.groupedCounts(
        [...Object.values(PaymentMethod), 'UNKNOWN'],
        methodGroups.map((group) => [
          group.paymentMethod ?? 'UNKNOWN',
          group._count._all,
        ]),
      ),
      byPaymentStatus: this.groupedCounts(
        Object.values(PaymentStatus),
        paymentStatusGroups.map((group) => [
          group.paymentStatus,
          group._count._all,
        ]),
      ),
    };
  }

  parseRange(from?: string, to?: string): RevenueRange {
    const range = {
      from: from ? this.startOfDay(new Date(from)) : undefined,
      to: to ? this.endOfDay(new Date(to)) : undefined,
    };

    if (
      (range.from && Number.isNaN(range.from.getTime())) ||
      (range.to && Number.isNaN(range.to.getTime()))
    ) {
      throw new BadRequestException('Khoảng thời gian báo cáo không hợp lệ.');
    }
    if (range.from && range.to && range.from > range.to) {
      throw new BadRequestException('Ngày bắt đầu phải trước ngày kết thúc.');
    }
    if (
      range.from &&
      range.to &&
      range.to.getTime() - range.from.getTime() > 5 * 366 * 86_400_000
    ) {
      throw new BadRequestException('Khoảng báo cáo tối đa là 5 năm.');
    }

    return range;
  }

  private async getSeries(
    from: Date,
    to: Date,
    bucket: 'day' | 'week' | 'month' | 'year',
  ): Promise<RevenuePoint[]> {
    type RevenueRow = {
      label: string;
      revenue: Prisma.Decimal | number;
      orders: bigint | number;
    };
    const format = {
      day: '%Y-%m-%d',
      week: '%x-W%v',
      month: '%Y-%m',
      year: '%Y',
    }[bucket];
    const rows = await this.prisma.$queryRaw<RevenueRow[]>(Prisma.sql`
      SELECT
        DATE_FORMAT(o.createdAt, ${format}) AS label,
        SUM(o.totalAmount) AS revenue,
        COUNT(*) AS orders
      FROM orders o
      WHERE o.paymentStatus = ${PaymentStatus.PAID}
        AND o.status <> ${OrderStatus.CANCELLED}
        AND o.createdAt >= ${from}
        AND o.createdAt <= ${to}
      GROUP BY label
      ORDER BY MIN(o.createdAt) ASC
    `);

    return rows.map((row) => ({
      label: row.label,
      revenue: Number(row.revenue),
      orders: Number(row.orders),
    }));
  }

  private getDateWhere(range: RevenueRange): Prisma.OrderWhereInput {
    if (!range.from && !range.to) return {};

    return {
      createdAt: {
        ...(range.from ? { gte: range.from } : {}),
        ...(range.to ? { lte: range.to } : {}),
      },
    };
  }

  private withDate(
    base: Prisma.OrderWhereInput,
    dateWhere: Prisma.OrderWhereInput,
  ): Prisma.OrderWhereInput {
    return { AND: [base, dateWhere] };
  }

  private defaultRange(days: number): { from: Date; to: Date } {
    const to = this.endOfDay(new Date());
    const from = this.startOfDay(new Date(to));
    from.setDate(from.getDate() - days + 1);
    return { from, to };
  }

  private startOfDay(date: Date): Date {
    const value = new Date(date);
    value.setHours(0, 0, 0, 0);
    return value;
  }

  private endOfDay(date: Date): Date {
    const value = new Date(date);
    value.setHours(23, 59, 59, 999);
    return value;
  }

  private sqlDateRange(range: RevenueRange) {
    return Prisma.sql`
      ${range.from ? Prisma.sql`AND o.createdAt >= ${range.from}` : Prisma.empty}
      ${range.to ? Prisma.sql`AND o.createdAt <= ${range.to}` : Prisma.empty}
    `;
  }

  private groupedCounts<T extends string>(
    keys: T[],
    groups: Array<[T, number]>,
  ): CountPoint<T>[] {
    const counts = new Map<T, number>(groups);
    for (const key of keys) counts.set(key, 0);
    for (const [key, count] of groups) counts.set(key, count);

    return Array.from(counts.entries()).map(([key, count]) => ({
      key,
      label: key.replaceAll('_', ' '),
      count,
    }));
  }
}
