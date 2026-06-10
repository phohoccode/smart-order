"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RevenueService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const revenueOrderWhere = {
    OR: [
        { status: client_1.OrderStatus.COMPLETED },
        { paymentStatus: client_1.PaymentStatus.PAID },
    ],
};
let RevenueService = class RevenueService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(range) {
        const dateWhere = this.getDateWhere(range);
        const where = this.withDate(revenueOrderWhere, dateWhere);
        const [revenue, totalOrders, completedOrders, cancelledOrders, paidOrders] = await Promise.all([
            this.prisma.order.aggregate({ where, _sum: { totalAmount: true } }),
            this.prisma.order.count({ where: dateWhere }),
            this.prisma.order.count({
                where: { ...dateWhere, status: client_1.OrderStatus.COMPLETED },
            }),
            this.prisma.order.count({
                where: { ...dateWhere, status: client_1.OrderStatus.CANCELLED },
            }),
            this.prisma.order.count({
                where: { ...dateWhere, paymentStatus: client_1.PaymentStatus.PAID },
            }),
        ]);
        const totalRevenue = Number(revenue._sum.totalAmount ?? 0);
        return {
            totalRevenue,
            totalOrders,
            completedOrders,
            cancelledOrders,
            paidOrders,
            averageOrderValue: paidOrders > 0 ? Math.round(totalRevenue / paidOrders) : 0,
        };
    }
    async getDaily(range) {
        const fallback = this.defaultRange(30);
        return this.getSeries(range.from ?? fallback.from, range.to ?? fallback.to, 'day');
    }
    async getWeekly(range) {
        const fallback = this.defaultRange(84);
        return this.getSeries(range.from ?? fallback.from, range.to ?? fallback.to, 'week');
    }
    async getMonthly(range) {
        const fallback = this.defaultRange(365);
        return this.getSeries(range.from ?? fallback.from, range.to ?? fallback.to, 'month');
    }
    async getYearly(range) {
        const fallback = this.defaultRange(365 * 3);
        return this.getSeries(range.from ?? fallback.from, range.to ?? fallback.to, 'year');
    }
    async getTopProducts(range, limit = 10) {
        const items = await this.prisma.orderItem.findMany({
            where: {
                status: client_1.OrderItemStatus.ACTIVE,
                order: this.withDate(revenueOrderWhere, this.getDateWhere(range)),
            },
            select: {
                productId: true,
                productName: true,
                price: true,
                quantity: true,
            },
        });
        const totals = new Map();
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
    async getOrderStats(range) {
        const orders = await this.prisma.order.findMany({
            where: this.getDateWhere(range),
            select: { status: true, paymentMethod: true, paymentStatus: true },
        });
        return {
            byStatus: this.countValues(Object.values(client_1.OrderStatus), orders.map((order) => order.status)),
            byPaymentMethod: this.countValues([...Object.values(client_1.PaymentMethod), 'UNKNOWN'], orders.map((order) => order.paymentMethod ?? 'UNKNOWN')),
            byPaymentStatus: this.countValues(Object.values(client_1.PaymentStatus), orders.map((order) => order.paymentStatus)),
        };
    }
    parseRange(from, to) {
        return {
            from: from ? this.startOfDay(new Date(from)) : undefined,
            to: to ? this.endOfDay(new Date(to)) : undefined,
        };
    }
    async getSeries(from, to, bucket) {
        const orders = await this.prisma.order.findMany({
            where: this.withDate(revenueOrderWhere, this.getDateWhere({ from, to })),
            select: { createdAt: true, totalAmount: true },
            orderBy: { createdAt: 'asc' },
        });
        const points = new Map();
        for (const order of orders) {
            const label = this.formatBucket(order.createdAt, bucket);
            const point = points.get(label) ?? { label, revenue: 0, orders: 0 };
            point.revenue += Number(order.totalAmount);
            point.orders += 1;
            points.set(label, point);
        }
        return Array.from(points.values());
    }
    getDateWhere(range) {
        if (!range.from && !range.to)
            return {};
        return {
            createdAt: {
                ...(range.from ? { gte: range.from } : {}),
                ...(range.to ? { lte: range.to } : {}),
            },
        };
    }
    withDate(base, dateWhere) {
        return { AND: [base, dateWhere] };
    }
    defaultRange(days) {
        const to = this.endOfDay(new Date());
        const from = this.startOfDay(new Date(to));
        from.setDate(from.getDate() - days + 1);
        return { from, to };
    }
    startOfDay(date) {
        const value = new Date(date);
        value.setHours(0, 0, 0, 0);
        return value;
    }
    endOfDay(date) {
        const value = new Date(date);
        value.setHours(23, 59, 59, 999);
        return value;
    }
    formatBucket(date, bucket) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        if (bucket === 'day')
            return `${year}-${month}-${day}`;
        if (bucket === 'month')
            return `${year}-${month}`;
        if (bucket === 'year')
            return String(year);
        const firstDay = new Date(year, 0, 1);
        const dayOfYear = Math.floor((date.getTime() - firstDay.getTime()) / 86_400_000);
        const week = String(Math.ceil((dayOfYear + firstDay.getDay() + 1) / 7)).padStart(2, '0');
        return `${year}-W${week}`;
    }
    countValues(keys, values) {
        const counts = new Map();
        for (const key of keys)
            counts.set(key, 0);
        for (const value of values)
            counts.set(value, (counts.get(value) ?? 0) + 1);
        return Array.from(counts.entries()).map(([key, count]) => ({
            key,
            label: key.replaceAll('_', ' '),
            count,
        }));
    }
};
exports.RevenueService = RevenueService;
exports.RevenueService = RevenueService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RevenueService);
//# sourceMappingURL=revenue.service.js.map