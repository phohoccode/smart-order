"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceStatus = exports.DiscountType = exports.PaymentStatus = exports.PaymentMethod = exports.OrderItemStatus = exports.OrderStatus = exports.OrderType = exports.ProductStatus = exports.UserStatus = exports.UserRole = void 0;
exports.UserRole = {
    ADMIN: 'ADMIN',
    STAFF: 'STAFF',
    CUSTOMER: 'CUSTOMER'
};
exports.UserStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE',
    LOCKED: 'LOCKED'
};
exports.ProductStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE',
    OUT_OF_STOCK: 'OUT_OF_STOCK',
    DELETED: 'DELETED'
};
exports.OrderType = {
    DELIVERY: 'DELIVERY',
    PICKUP: 'PICKUP',
    DINE_IN: 'DINE_IN'
};
exports.OrderStatus = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    PREPARING: 'PREPARING',
    READY: 'READY',
    DELIVERING: 'DELIVERING',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED'
};
exports.OrderItemStatus = {
    ACTIVE: 'ACTIVE',
    CANCELLED: 'CANCELLED'
};
exports.PaymentMethod = {
    CASH: 'CASH',
    QR: 'QR',
    PAYOS: 'PAYOS'
};
exports.PaymentStatus = {
    UNPAID: 'UNPAID',
    PENDING: 'PENDING',
    PAID: 'PAID',
    FAILED: 'FAILED',
    CANCELLED: 'CANCELLED',
    REFUNDED: 'REFUNDED'
};
exports.DiscountType = {
    PERCENT: 'PERCENT',
    FIXED_AMOUNT: 'FIXED_AMOUNT'
};
exports.AttendanceStatus = {
    CHECKED_IN: 'CHECKED_IN',
    CHECKED_OUT: 'CHECKED_OUT'
};
//# sourceMappingURL=enums.js.map