import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly Permission: "Permission";
    readonly RolePermission: "RolePermission";
    readonly UserPermission: "UserPermission";
    readonly CustomerProfile: "CustomerProfile";
    readonly DeliveryZone: "DeliveryZone";
    readonly CustomerAddress: "CustomerAddress";
    readonly Category: "Category";
    readonly Product: "Product";
    readonly ProductImage: "ProductImage";
    readonly Cart: "Cart";
    readonly CartItem: "CartItem";
    readonly Order: "Order";
    readonly OrderItem: "OrderItem";
    readonly OrderHistory: "OrderHistory";
    readonly Payment: "Payment";
    readonly PaymentLog: "PaymentLog";
    readonly Promotion: "Promotion";
    readonly PromotionUsage: "PromotionUsage";
    readonly StaffAttendance: "StaffAttendance";
    readonly AuditLog: "AuditLog";
    readonly EmailLog: "EmailLog";
    readonly AiRecommendationLog: "AiRecommendationLog";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly phone: "phone";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly status: "status";
    readonly isVip: "isVip";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const PermissionScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly description: "description";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PermissionScalarFieldEnum = (typeof PermissionScalarFieldEnum)[keyof typeof PermissionScalarFieldEnum];
export declare const RolePermissionScalarFieldEnum: {
    readonly id: "id";
    readonly role: "role";
    readonly permissionId: "permissionId";
    readonly createdAt: "createdAt";
};
export type RolePermissionScalarFieldEnum = (typeof RolePermissionScalarFieldEnum)[keyof typeof RolePermissionScalarFieldEnum];
export declare const UserPermissionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly permissionId: "permissionId";
    readonly createdAt: "createdAt";
};
export type UserPermissionScalarFieldEnum = (typeof UserPermissionScalarFieldEnum)[keyof typeof UserPermissionScalarFieldEnum];
export declare const CustomerProfileScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly note: "note";
    readonly totalSpent: "totalSpent";
    readonly totalOrders: "totalOrders";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CustomerProfileScalarFieldEnum = (typeof CustomerProfileScalarFieldEnum)[keyof typeof CustomerProfileScalarFieldEnum];
export declare const DeliveryZoneScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly deliveryFee: "deliveryFee";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type DeliveryZoneScalarFieldEnum = (typeof DeliveryZoneScalarFieldEnum)[keyof typeof DeliveryZoneScalarFieldEnum];
export declare const CustomerAddressScalarFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly receiverName: "receiverName";
    readonly phone: "phone";
    readonly addressLine: "addressLine";
    readonly note: "note";
    readonly isDefault: "isDefault";
    readonly deliveryZoneId: "deliveryZoneId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type CustomerAddressScalarFieldEnum = (typeof CustomerAddressScalarFieldEnum)[keyof typeof CustomerAddressScalarFieldEnum];
export declare const CategoryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum];
export declare const ProductScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly description: "description";
    readonly price: "price";
    readonly status: "status";
    readonly stock: "stock";
    readonly isFeatured: "isFeatured";
    readonly categoryId: "categoryId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum];
export declare const ProductImageScalarFieldEnum: {
    readonly id: "id";
    readonly productId: "productId";
    readonly imageUrl: "imageUrl";
    readonly alt: "alt";
    readonly sortOrder: "sortOrder";
    readonly createdAt: "createdAt";
};
export type ProductImageScalarFieldEnum = (typeof ProductImageScalarFieldEnum)[keyof typeof ProductImageScalarFieldEnum];
export declare const CartScalarFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly sessionId: "sessionId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CartScalarFieldEnum = (typeof CartScalarFieldEnum)[keyof typeof CartScalarFieldEnum];
export declare const CartItemScalarFieldEnum: {
    readonly id: "id";
    readonly cartId: "cartId";
    readonly productId: "productId";
    readonly quantity: "quantity";
    readonly price: "price";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CartItemScalarFieldEnum = (typeof CartItemScalarFieldEnum)[keyof typeof CartItemScalarFieldEnum];
export declare const OrderScalarFieldEnum: {
    readonly id: "id";
    readonly orderCode: "orderCode";
    readonly orderType: "orderType";
    readonly status: "status";
    readonly paymentMethod: "paymentMethod";
    readonly paymentStatus: "paymentStatus";
    readonly customerId: "customerId";
    readonly staffId: "staffId";
    readonly deliveryAddressId: "deliveryAddressId";
    readonly customerName: "customerName";
    readonly customerPhone: "customerPhone";
    readonly note: "note";
    readonly receiverName: "receiverName";
    readonly receiverPhone: "receiverPhone";
    readonly deliveryAddressText: "deliveryAddressText";
    readonly deliveryZoneName: "deliveryZoneName";
    readonly subtotalAmount: "subtotalAmount";
    readonly discountAmount: "discountAmount";
    readonly deliveryFee: "deliveryFee";
    readonly totalAmount: "totalAmount";
    readonly cashReceived: "cashReceived";
    readonly changeAmount: "changeAmount";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly cancelledAt: "cancelledAt";
};
export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum];
export declare const OrderItemScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly productId: "productId";
    readonly productName: "productName";
    readonly price: "price";
    readonly quantity: "quantity";
    readonly status: "status";
    readonly cancelledAt: "cancelledAt";
    readonly cancelReason: "cancelReason";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum];
export declare const OrderHistoryScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly actorId: "actorId";
    readonly action: "action";
    readonly oldStatus: "oldStatus";
    readonly newStatus: "newStatus";
    readonly note: "note";
    readonly createdAt: "createdAt";
};
export type OrderHistoryScalarFieldEnum = (typeof OrderHistoryScalarFieldEnum)[keyof typeof OrderHistoryScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly provider: "provider";
    readonly method: "method";
    readonly status: "status";
    readonly amount: "amount";
    readonly qrCodeUrl: "qrCodeUrl";
    readonly checkoutUrl: "checkoutUrl";
    readonly transactionId: "transactionId";
    readonly providerRef: "providerRef";
    readonly paidAt: "paidAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const PaymentLogScalarFieldEnum: {
    readonly id: "id";
    readonly paymentId: "paymentId";
    readonly eventType: "eventType";
    readonly payload: "payload";
    readonly createdAt: "createdAt";
};
export type PaymentLogScalarFieldEnum = (typeof PaymentLogScalarFieldEnum)[keyof typeof PaymentLogScalarFieldEnum];
export declare const PromotionScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly description: "description";
    readonly discountType: "discountType";
    readonly discountValue: "discountValue";
    readonly minOrderValue: "minOrderValue";
    readonly usageLimit: "usageLimit";
    readonly usedCount: "usedCount";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly isActive: "isActive";
    readonly vipOnly: "vipOnly";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type PromotionScalarFieldEnum = (typeof PromotionScalarFieldEnum)[keyof typeof PromotionScalarFieldEnum];
export declare const PromotionUsageScalarFieldEnum: {
    readonly id: "id";
    readonly promotionId: "promotionId";
    readonly orderId: "orderId";
    readonly customerId: "customerId";
    readonly discountAmount: "discountAmount";
    readonly createdAt: "createdAt";
};
export type PromotionUsageScalarFieldEnum = (typeof PromotionUsageScalarFieldEnum)[keyof typeof PromotionUsageScalarFieldEnum];
export declare const StaffAttendanceScalarFieldEnum: {
    readonly id: "id";
    readonly staffId: "staffId";
    readonly workDate: "workDate";
    readonly shiftCode: "shiftCode";
    readonly checkInAt: "checkInAt";
    readonly checkOutAt: "checkOutAt";
    readonly workingMinutes: "workingMinutes";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type StaffAttendanceScalarFieldEnum = (typeof StaffAttendanceScalarFieldEnum)[keyof typeof StaffAttendanceScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: "id";
    readonly actorId: "actorId";
    readonly action: "action";
    readonly entity: "entity";
    readonly entityId: "entityId";
    readonly oldValue: "oldValue";
    readonly newValue: "newValue";
    readonly ipAddress: "ipAddress";
    readonly createdAt: "createdAt";
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const EmailLogScalarFieldEnum: {
    readonly id: "id";
    readonly to: "to";
    readonly subject: "subject";
    readonly status: "status";
    readonly error: "error";
    readonly createdAt: "createdAt";
};
export type EmailLogScalarFieldEnum = (typeof EmailLogScalarFieldEnum)[keyof typeof EmailLogScalarFieldEnum];
export declare const AiRecommendationLogScalarFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly prompt: "prompt";
    readonly response: "response";
    readonly createdAt: "createdAt";
};
export type AiRecommendationLogScalarFieldEnum = (typeof AiRecommendationLogScalarFieldEnum)[keyof typeof AiRecommendationLogScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const UserOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly phone: "phone";
    readonly passwordHash: "passwordHash";
};
export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum];
export declare const PermissionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly description: "description";
};
export type PermissionOrderByRelevanceFieldEnum = (typeof PermissionOrderByRelevanceFieldEnum)[keyof typeof PermissionOrderByRelevanceFieldEnum];
export declare const RolePermissionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly permissionId: "permissionId";
};
export type RolePermissionOrderByRelevanceFieldEnum = (typeof RolePermissionOrderByRelevanceFieldEnum)[keyof typeof RolePermissionOrderByRelevanceFieldEnum];
export declare const UserPermissionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly permissionId: "permissionId";
};
export type UserPermissionOrderByRelevanceFieldEnum = (typeof UserPermissionOrderByRelevanceFieldEnum)[keyof typeof UserPermissionOrderByRelevanceFieldEnum];
export declare const CustomerProfileOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly note: "note";
};
export type CustomerProfileOrderByRelevanceFieldEnum = (typeof CustomerProfileOrderByRelevanceFieldEnum)[keyof typeof CustomerProfileOrderByRelevanceFieldEnum];
export declare const DeliveryZoneOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
};
export type DeliveryZoneOrderByRelevanceFieldEnum = (typeof DeliveryZoneOrderByRelevanceFieldEnum)[keyof typeof DeliveryZoneOrderByRelevanceFieldEnum];
export declare const CustomerAddressOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly receiverName: "receiverName";
    readonly phone: "phone";
    readonly addressLine: "addressLine";
    readonly note: "note";
    readonly deliveryZoneId: "deliveryZoneId";
};
export type CustomerAddressOrderByRelevanceFieldEnum = (typeof CustomerAddressOrderByRelevanceFieldEnum)[keyof typeof CustomerAddressOrderByRelevanceFieldEnum];
export declare const CategoryOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly description: "description";
};
export type CategoryOrderByRelevanceFieldEnum = (typeof CategoryOrderByRelevanceFieldEnum)[keyof typeof CategoryOrderByRelevanceFieldEnum];
export declare const ProductOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly description: "description";
    readonly categoryId: "categoryId";
};
export type ProductOrderByRelevanceFieldEnum = (typeof ProductOrderByRelevanceFieldEnum)[keyof typeof ProductOrderByRelevanceFieldEnum];
export declare const ProductImageOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly productId: "productId";
    readonly imageUrl: "imageUrl";
    readonly alt: "alt";
};
export type ProductImageOrderByRelevanceFieldEnum = (typeof ProductImageOrderByRelevanceFieldEnum)[keyof typeof ProductImageOrderByRelevanceFieldEnum];
export declare const CartOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly sessionId: "sessionId";
};
export type CartOrderByRelevanceFieldEnum = (typeof CartOrderByRelevanceFieldEnum)[keyof typeof CartOrderByRelevanceFieldEnum];
export declare const CartItemOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly cartId: "cartId";
    readonly productId: "productId";
};
export type CartItemOrderByRelevanceFieldEnum = (typeof CartItemOrderByRelevanceFieldEnum)[keyof typeof CartItemOrderByRelevanceFieldEnum];
export declare const OrderOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderCode: "orderCode";
    readonly customerId: "customerId";
    readonly staffId: "staffId";
    readonly deliveryAddressId: "deliveryAddressId";
    readonly customerName: "customerName";
    readonly customerPhone: "customerPhone";
    readonly note: "note";
    readonly receiverName: "receiverName";
    readonly receiverPhone: "receiverPhone";
    readonly deliveryAddressText: "deliveryAddressText";
    readonly deliveryZoneName: "deliveryZoneName";
};
export type OrderOrderByRelevanceFieldEnum = (typeof OrderOrderByRelevanceFieldEnum)[keyof typeof OrderOrderByRelevanceFieldEnum];
export declare const OrderItemOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly productId: "productId";
    readonly productName: "productName";
    readonly cancelReason: "cancelReason";
};
export type OrderItemOrderByRelevanceFieldEnum = (typeof OrderItemOrderByRelevanceFieldEnum)[keyof typeof OrderItemOrderByRelevanceFieldEnum];
export declare const OrderHistoryOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly actorId: "actorId";
    readonly action: "action";
    readonly oldStatus: "oldStatus";
    readonly newStatus: "newStatus";
    readonly note: "note";
};
export type OrderHistoryOrderByRelevanceFieldEnum = (typeof OrderHistoryOrderByRelevanceFieldEnum)[keyof typeof OrderHistoryOrderByRelevanceFieldEnum];
export declare const PaymentOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly provider: "provider";
    readonly qrCodeUrl: "qrCodeUrl";
    readonly checkoutUrl: "checkoutUrl";
    readonly transactionId: "transactionId";
    readonly providerRef: "providerRef";
};
export type PaymentOrderByRelevanceFieldEnum = (typeof PaymentOrderByRelevanceFieldEnum)[keyof typeof PaymentOrderByRelevanceFieldEnum];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const PaymentLogOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly paymentId: "paymentId";
    readonly eventType: "eventType";
};
export type PaymentLogOrderByRelevanceFieldEnum = (typeof PaymentLogOrderByRelevanceFieldEnum)[keyof typeof PaymentLogOrderByRelevanceFieldEnum];
export declare const PromotionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly description: "description";
};
export type PromotionOrderByRelevanceFieldEnum = (typeof PromotionOrderByRelevanceFieldEnum)[keyof typeof PromotionOrderByRelevanceFieldEnum];
export declare const PromotionUsageOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly promotionId: "promotionId";
    readonly orderId: "orderId";
    readonly customerId: "customerId";
};
export type PromotionUsageOrderByRelevanceFieldEnum = (typeof PromotionUsageOrderByRelevanceFieldEnum)[keyof typeof PromotionUsageOrderByRelevanceFieldEnum];
export declare const StaffAttendanceOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly staffId: "staffId";
    readonly shiftCode: "shiftCode";
};
export type StaffAttendanceOrderByRelevanceFieldEnum = (typeof StaffAttendanceOrderByRelevanceFieldEnum)[keyof typeof StaffAttendanceOrderByRelevanceFieldEnum];
export declare const AuditLogOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly actorId: "actorId";
    readonly action: "action";
    readonly entity: "entity";
    readonly entityId: "entityId";
    readonly ipAddress: "ipAddress";
};
export type AuditLogOrderByRelevanceFieldEnum = (typeof AuditLogOrderByRelevanceFieldEnum)[keyof typeof AuditLogOrderByRelevanceFieldEnum];
export declare const EmailLogOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly to: "to";
    readonly subject: "subject";
    readonly status: "status";
    readonly error: "error";
};
export type EmailLogOrderByRelevanceFieldEnum = (typeof EmailLogOrderByRelevanceFieldEnum)[keyof typeof EmailLogOrderByRelevanceFieldEnum];
export declare const AiRecommendationLogOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly customerId: "customerId";
    readonly prompt: "prompt";
};
export type AiRecommendationLogOrderByRelevanceFieldEnum = (typeof AiRecommendationLogOrderByRelevanceFieldEnum)[keyof typeof AiRecommendationLogOrderByRelevanceFieldEnum];
