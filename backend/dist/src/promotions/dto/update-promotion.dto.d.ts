import { DiscountType } from '@prisma/client';
export declare class UpdatePromotionDto {
    code?: string;
    name?: string;
    description?: string;
    discountType?: DiscountType;
    discountValue?: number;
    minOrderValue?: number;
    usageLimit?: number;
    startDate?: string;
    endDate?: string;
    isActive?: boolean;
    vipOnly?: boolean;
}
