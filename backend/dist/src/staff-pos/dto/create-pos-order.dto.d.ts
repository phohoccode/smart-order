import { OrderType, PaymentMethod } from '@prisma/client';
export declare class PosOrderItemDto {
    productId: string;
    quantity: number;
}
export declare class CreatePosOrderDto {
    items: PosOrderItemDto[];
    orderType?: OrderType;
    paymentMethod: PaymentMethod;
    cashReceived?: number;
    customerName?: string;
    customerPhone?: string;
    note?: string;
}
