import { Injectable } from '@nestjs/common';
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

const revenueOrderWhere = {
  OR: [
    { status: OrderStatus.COMPLETED },
    { paymentStatus: PaymentStatus.PAID },
  ],
} satisfies Prisma.OrderWhereInput;

@Injectable()
export class RevenueService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(range: RevenueRange): Promise<RevenueSummary> {
    const dateWhere = this.getDateWhere(range);
    const where = this.withDate(revenueOrderWhere, dateWhere);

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
    const items = await this.prisma.orderItem.findMany({
      where: {
        status: OrderItemStatus.ACTIVE,
        order: this.withDate(revenueOrderWhere, this.getDateWhere(range)),
      },
      select: {
        productId: true,
        productName: true,
        price: true,
        quantity: true,
      },
    });

    const totals = new Map<string, TopProduct>();

    for (const item of items) {
      const current = totals.get(item.productId) ?? {
        productId: item.productId,
        productName: item.productName,
        quantity: 0,
        revenue: 0,
      };
      current.quantity += item.quantity;
      current.revenue += Number(item.price) * item.quantity;
      totals.set(item.productId, current);
    }

    return Array.from(totals.values())
      .sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue)
      .slice(0, limit);
  }

  async getOrderStats(range: RevenueRange): Promise<OrderStats> {
    const orders = await this.prisma.order.findMany({
      where: this.getDateWhere(range),
      select: { status: true, paymentMethod: true, paymentStatus: true },
    });

    return {
      byStatus: this.countValues(
        Object.values(OrderStatus),
        orders.map((order) => order.status),
      ),
      byPaymentMethod: this.countValues(
        [...Object.values(PaymentMethod), 'UNKNOWN'],
        orders.map((order) => order.paymentMethod ?? 'UNKNOWN'),
      ),
      byPaymentStatus: this.countValues(
        Object.values(PaymentStatus),
        orders.map((order) => order.paymentStatus),
      ),
    };
  }

  parseRange(from?: string, to?: string): RevenueRange {
    return {
      from: from ? this.startOfDay(new Date(from)) : undefined,
      to: to ? this.endOfDay(new Date(to)) : undefined,
    };
  }

  private async getSeries(
    from: Date,
    to: Date,
    bucket: 'day' | 'week' | 'month' | 'year',
  ): Promise<RevenuePoint[]> {
    const orders = await this.prisma.order.findMany({
      where: this.withDate(revenueOrderWhere, this.getDateWhere({ from, to })),
      select: { createdAt: true, totalAmount: true },
      orderBy: { createdAt: 'asc' },
    });

    const points = new Map<string, RevenuePoint>();

    for (const order of orders) {
      const label = this.formatBucket(order.createdAt, bucket);
      const point = points.get(label) ?? { label, revenue: 0, orders: 0 };
      point.revenue += Number(order.totalAmount);
      point.orders += 1;
      points.set(label, point);
    }

    return Array.from(points.values());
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

  private formatBucket(date: Date, bucket: 'day' | 'week' | 'month' | 'year') {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    if (bucket === 'day') return `${year}-${month}-${day}`;
    if (bucket === 'month') return `${year}-${month}`;
    if (bucket === 'year') return String(year);

    const firstDay = new Date(year, 0, 1);
    const dayOfYear = Math.floor(
      (date.getTime() - firstDay.getTime()) / 86_400_000,
    );
    const week = String(
      Math.ceil((dayOfYear + firstDay.getDay() + 1) / 7),
    ).padStart(2, '0');
    return `${year}-W${week}`;
  }

  private countValues<T extends string>(
    keys: T[],
    values: T[],
  ): CountPoint<T>[] {
    const counts = new Map<T, number>();
    for (const key of keys) counts.set(key, 0);
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);

    return Array.from(counts.entries()).map(([key, count]) => ({
      key,
      label: key.replaceAll('_', ' '),
      count,
    }));
  }
}
