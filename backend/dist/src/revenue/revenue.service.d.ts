import { PrismaService } from '../prisma/prisma.service';
import { OrderStats, RevenuePoint, RevenueRange, RevenueSummary, TopProduct } from './revenue.types';
export declare class RevenueService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getSummary(range: RevenueRange): Promise<RevenueSummary>;
    getDaily(range: RevenueRange): Promise<RevenuePoint[]>;
    getWeekly(range: RevenueRange): Promise<RevenuePoint[]>;
    getMonthly(range: RevenueRange): Promise<RevenuePoint[]>;
    getYearly(range: RevenueRange): Promise<RevenuePoint[]>;
    getTopProducts(range: RevenueRange, limit?: number): Promise<TopProduct[]>;
    getOrderStats(range: RevenueRange): Promise<OrderStats>;
    parseRange(from?: string, to?: string): RevenueRange;
    private getSeries;
    private getDateWhere;
    private withDate;
    private defaultRange;
    private startOfDay;
    private endOfDay;
    private formatBucket;
    private countValues;
}
