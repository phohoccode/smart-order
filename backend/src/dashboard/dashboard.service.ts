import { Injectable } from '@nestjs/common';
import { OrderStatus, PaymentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RevenueService } from '../revenue/revenue.service';
import { DashboardOverview } from './dashboard.types';

const revenueOrderWhere = {
  OR: [
    { status: OrderStatus.COMPLETED },
    { paymentStatus: PaymentStatus.PAID },
  ],
} satisfies Prisma.OrderWhereInput;

const activeOrderStatuses = [
  OrderStatus.CONFIRMED,
  OrderStatus.PREPARING,
  OrderStatus.READY,
  OrderStatus.DELIVERING,
];

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revenue: RevenueService,
  ) {}

  async getOverview(): Promise<DashboardOverview> {
    const today = this.currentDayRange();
    const lastSevenDays = this.lastDaysRange(7);
    const todayWhere: Prisma.OrderWhereInput = {
      createdAt: { gte: today.from, lte: today.to },
    };
    const revenueTodayWhere: Prisma.OrderWhereInput = {
      AND: [revenueOrderWhere, todayWhere],
    };

    const [
      revenueToday,
      newOrdersToday,
      pendingOrders,
      activeOrders,
      recentOrders,
      revenueTrend,
      topProducts,
    ] = await Promise.all([
      this.prisma.order.aggregate({
        where: revenueTodayWhere,
        _sum: { totalAmount: true },
      }),
      this.prisma.order.count({ where: todayWhere }),
      this.prisma.order.count({ where: { status: OrderStatus.PENDING } }),
      this.prisma.order.count({
        where: { status: { in: activeOrderStatuses } },
      }),
      this.prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderCode: true,
          customerName: true,
          receiverName: true,
          status: true,
          totalAmount: true,
          createdAt: true,
        },
        take: 5,
      }),
      this.revenue.getDaily(lastSevenDays),
      this.revenue.getTopProducts(lastSevenDays, 5),
    ]);

    return {
      kpis: {
        revenueToday: Number(revenueToday._sum.totalAmount ?? 0),
        newOrdersToday,
        pendingOrders,
        activeOrders,
      },
      revenueTrend,
      topProducts,
      recentOrders: recentOrders.map((order) => ({
        id: order.id,
        orderCode: order.orderCode,
        customerName: order.customerName ?? order.receiverName,
        status: order.status,
        totalAmount: Number(order.totalAmount),
        createdAt: order.createdAt,
      })),
    };
  }

  private currentDayRange() {
    const now = new Date();
    const from = new Date(now);
    from.setHours(0, 0, 0, 0);
    const to = new Date(now);
    to.setHours(23, 59, 59, 999);

    return { from, to };
  }

  private lastDaysRange(days: number) {
    const { to } = this.currentDayRange();
    const from = new Date(to);
    from.setDate(from.getDate() - days + 1);
    from.setHours(0, 0, 0, 0);

    return { from, to };
  }
}
