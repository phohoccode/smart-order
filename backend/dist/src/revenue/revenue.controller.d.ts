import { RevenueService } from './revenue.service';
export declare class RevenueController {
    private readonly revenueService;
    constructor(revenueService: RevenueService);
    getSummary(from?: string, to?: string): Promise<import("./revenue.types").RevenueSummary>;
    getDaily(from?: string, to?: string): Promise<import("./revenue.types").RevenuePoint[]>;
    getWeekly(from?: string, to?: string): Promise<import("./revenue.types").RevenuePoint[]>;
    getMonthly(from?: string, to?: string): Promise<import("./revenue.types").RevenuePoint[]>;
    getYearly(from?: string, to?: string): Promise<import("./revenue.types").RevenuePoint[]>;
    getTopProducts(from?: string, to?: string): Promise<import("./revenue.types").TopProduct[]>;
    getOrderStats(from?: string, to?: string): Promise<import("./revenue.types").OrderStats>;
}
