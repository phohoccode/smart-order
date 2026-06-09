export declare const UserRole: {
    readonly ADMIN: "ADMIN";
    readonly STAFF: "STAFF";
    readonly CUSTOMER: "CUSTOMER";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
    readonly LOCKED: "LOCKED";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const ProductStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
    readonly OUT_OF_STOCK: "OUT_OF_STOCK";
    readonly DELETED: "DELETED";
};
export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];
export declare const OrderType: {
    readonly DELIVERY: "DELIVERY";
    readonly PICKUP: "PICKUP";
    readonly DINE_IN: "DINE_IN";
};
export type OrderType = (typeof OrderType)[keyof typeof OrderType];
export declare const OrderStatus: {
    readonly PENDING: "PENDING";
    readonly CONFIRMED: "CONFIRMED";
    readonly PREPARING: "PREPARING";
    readonly READY: "READY";
    readonly DELIVERING: "DELIVERING";
    readonly COMPLETED: "COMPLETED";
    readonly CANCELLED: "CANCELLED";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export declare const OrderItemStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly CANCELLED: "CANCELLED";
};
export type OrderItemStatus = (typeof OrderItemStatus)[keyof typeof OrderItemStatus];
export declare const PaymentMethod: {
    readonly CASH: "CASH";
    readonly QR: "QR";
    readonly PAYOS: "PAYOS";
};
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
export declare const PaymentStatus: {
    readonly UNPAID: "UNPAID";
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly FAILED: "FAILED";
    readonly CANCELLED: "CANCELLED";
    readonly REFUNDED: "REFUNDED";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const DiscountType: {
    readonly PERCENT: "PERCENT";
    readonly FIXED_AMOUNT: "FIXED_AMOUNT";
};
export type DiscountType = (typeof DiscountType)[keyof typeof DiscountType];
export declare const AttendanceStatus: {
    readonly CHECKED_IN: "CHECKED_IN";
    readonly CHECKED_OUT: "CHECKED_OUT";
};
export type AttendanceStatus = (typeof AttendanceStatus)[keyof typeof AttendanceStatus];
