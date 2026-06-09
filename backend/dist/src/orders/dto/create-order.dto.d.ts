import { PaymentMethod } from '@prisma/client';
export declare class CreateOrderDto {
    deliveryAddressId: string;
    note?: string;
    paymentMethod?: PaymentMethod;
    promotionCode?: string;
}
