"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerProfileOrderByRelevanceFieldEnum = exports.UserPermissionOrderByRelevanceFieldEnum = exports.RolePermissionOrderByRelevanceFieldEnum = exports.PermissionOrderByRelevanceFieldEnum = exports.UserOrderByRelevanceFieldEnum = exports.NullsOrder = exports.NullableJsonNullValueInput = exports.SortOrder = exports.AiRecommendationLogScalarFieldEnum = exports.EmailLogScalarFieldEnum = exports.AuditLogScalarFieldEnum = exports.StaffAttendanceScalarFieldEnum = exports.PromotionUsageScalarFieldEnum = exports.PromotionScalarFieldEnum = exports.PaymentLogScalarFieldEnum = exports.PaymentScalarFieldEnum = exports.OrderHistoryScalarFieldEnum = exports.OrderItemScalarFieldEnum = exports.OrderScalarFieldEnum = exports.CartItemScalarFieldEnum = exports.CartScalarFieldEnum = exports.ProductImageScalarFieldEnum = exports.ProductScalarFieldEnum = exports.CategoryScalarFieldEnum = exports.CustomerAddressScalarFieldEnum = exports.DeliveryZoneScalarFieldEnum = exports.CustomerProfileScalarFieldEnum = exports.UserPermissionScalarFieldEnum = exports.RolePermissionScalarFieldEnum = exports.PermissionScalarFieldEnum = exports.UserScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
exports.defineExtension = exports.AiRecommendationLogOrderByRelevanceFieldEnum = exports.EmailLogOrderByRelevanceFieldEnum = exports.AuditLogOrderByRelevanceFieldEnum = exports.StaffAttendanceOrderByRelevanceFieldEnum = exports.PromotionUsageOrderByRelevanceFieldEnum = exports.PromotionOrderByRelevanceFieldEnum = exports.PaymentLogOrderByRelevanceFieldEnum = exports.QueryMode = exports.JsonNullValueFilter = exports.PaymentOrderByRelevanceFieldEnum = exports.OrderHistoryOrderByRelevanceFieldEnum = exports.OrderItemOrderByRelevanceFieldEnum = exports.OrderOrderByRelevanceFieldEnum = exports.CartItemOrderByRelevanceFieldEnum = exports.CartOrderByRelevanceFieldEnum = exports.ProductImageOrderByRelevanceFieldEnum = exports.ProductOrderByRelevanceFieldEnum = exports.CategoryOrderByRelevanceFieldEnum = exports.CustomerAddressOrderByRelevanceFieldEnum = exports.DeliveryZoneOrderByRelevanceFieldEnum = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.8.0",
    engine: "3c6e192761c0362d496ed980de936e2f3cebcd3a"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    User: 'User',
    Permission: 'Permission',
    RolePermission: 'RolePermission',
    UserPermission: 'UserPermission',
    CustomerProfile: 'CustomerProfile',
    DeliveryZone: 'DeliveryZone',
    CustomerAddress: 'CustomerAddress',
    Category: 'Category',
    Product: 'Product',
    ProductImage: 'ProductImage',
    Cart: 'Cart',
    CartItem: 'CartItem',
    Order: 'Order',
    OrderItem: 'OrderItem',
    OrderHistory: 'OrderHistory',
    Payment: 'Payment',
    PaymentLog: 'PaymentLog',
    Promotion: 'Promotion',
    PromotionUsage: 'PromotionUsage',
    StaffAttendance: 'StaffAttendance',
    AuditLog: 'AuditLog',
    EmailLog: 'EmailLog',
    AiRecommendationLog: 'AiRecommendationLog'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.UserScalarFieldEnum = {
    id: 'id',
    name: 'name',
    email: 'email',
    phone: 'phone',
    passwordHash: 'passwordHash',
    role: 'role',
    status: 'status',
    isVip: 'isVip',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.PermissionScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.RolePermissionScalarFieldEnum = {
    id: 'id',
    role: 'role',
    permissionId: 'permissionId',
    createdAt: 'createdAt'
};
exports.UserPermissionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    permissionId: 'permissionId',
    createdAt: 'createdAt'
};
exports.CustomerProfileScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    note: 'note',
    totalSpent: 'totalSpent',
    totalOrders: 'totalOrders',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.DeliveryZoneScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    deliveryFee: 'deliveryFee',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.CustomerAddressScalarFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    receiverName: 'receiverName',
    phone: 'phone',
    addressLine: 'addressLine',
    note: 'note',
    isDefault: 'isDefault',
    deliveryZoneId: 'deliveryZoneId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.CategoryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.ProductScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description',
    price: 'price',
    status: 'status',
    stock: 'stock',
    isFeatured: 'isFeatured',
    categoryId: 'categoryId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.ProductImageScalarFieldEnum = {
    id: 'id',
    productId: 'productId',
    imageUrl: 'imageUrl',
    alt: 'alt',
    sortOrder: 'sortOrder',
    createdAt: 'createdAt'
};
exports.CartScalarFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    sessionId: 'sessionId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.CartItemScalarFieldEnum = {
    id: 'id',
    cartId: 'cartId',
    productId: 'productId',
    quantity: 'quantity',
    price: 'price',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.OrderScalarFieldEnum = {
    id: 'id',
    orderCode: 'orderCode',
    orderType: 'orderType',
    status: 'status',
    paymentMethod: 'paymentMethod',
    paymentStatus: 'paymentStatus',
    customerId: 'customerId',
    staffId: 'staffId',
    deliveryAddressId: 'deliveryAddressId',
    customerName: 'customerName',
    customerPhone: 'customerPhone',
    note: 'note',
    receiverName: 'receiverName',
    receiverPhone: 'receiverPhone',
    deliveryAddressText: 'deliveryAddressText',
    deliveryZoneName: 'deliveryZoneName',
    subtotalAmount: 'subtotalAmount',
    discountAmount: 'discountAmount',
    deliveryFee: 'deliveryFee',
    totalAmount: 'totalAmount',
    cashReceived: 'cashReceived',
    changeAmount: 'changeAmount',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    cancelledAt: 'cancelledAt'
};
exports.OrderItemScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    productId: 'productId',
    productName: 'productName',
    price: 'price',
    quantity: 'quantity',
    status: 'status',
    cancelledAt: 'cancelledAt',
    cancelReason: 'cancelReason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.OrderHistoryScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    actorId: 'actorId',
    action: 'action',
    oldStatus: 'oldStatus',
    newStatus: 'newStatus',
    note: 'note',
    createdAt: 'createdAt'
};
exports.PaymentScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    provider: 'provider',
    method: 'method',
    status: 'status',
    amount: 'amount',
    qrCodeUrl: 'qrCodeUrl',
    checkoutUrl: 'checkoutUrl',
    transactionId: 'transactionId',
    providerRef: 'providerRef',
    paidAt: 'paidAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PaymentLogScalarFieldEnum = {
    id: 'id',
    paymentId: 'paymentId',
    eventType: 'eventType',
    payload: 'payload',
    createdAt: 'createdAt'
};
exports.PromotionScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description',
    discountType: 'discountType',
    discountValue: 'discountValue',
    minOrderValue: 'minOrderValue',
    usageLimit: 'usageLimit',
    usedCount: 'usedCount',
    startDate: 'startDate',
    endDate: 'endDate',
    isActive: 'isActive',
    vipOnly: 'vipOnly',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
exports.PromotionUsageScalarFieldEnum = {
    id: 'id',
    promotionId: 'promotionId',
    orderId: 'orderId',
    customerId: 'customerId',
    discountAmount: 'discountAmount',
    createdAt: 'createdAt'
};
exports.StaffAttendanceScalarFieldEnum = {
    id: 'id',
    staffId: 'staffId',
    workDate: 'workDate',
    shiftCode: 'shiftCode',
    checkInAt: 'checkInAt',
    checkOutAt: 'checkOutAt',
    workingMinutes: 'workingMinutes',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AuditLogScalarFieldEnum = {
    id: 'id',
    actorId: 'actorId',
    action: 'action',
    entity: 'entity',
    entityId: 'entityId',
    oldValue: 'oldValue',
    newValue: 'newValue',
    ipAddress: 'ipAddress',
    createdAt: 'createdAt'
};
exports.EmailLogScalarFieldEnum = {
    id: 'id',
    to: 'to',
    subject: 'subject',
    status: 'status',
    error: 'error',
    createdAt: 'createdAt'
};
exports.AiRecommendationLogScalarFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    prompt: 'prompt',
    response: 'response',
    createdAt: 'createdAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.UserOrderByRelevanceFieldEnum = {
    id: 'id',
    name: 'name',
    email: 'email',
    phone: 'phone',
    passwordHash: 'passwordHash'
};
exports.PermissionOrderByRelevanceFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description'
};
exports.RolePermissionOrderByRelevanceFieldEnum = {
    id: 'id',
    permissionId: 'permissionId'
};
exports.UserPermissionOrderByRelevanceFieldEnum = {
    id: 'id',
    userId: 'userId',
    permissionId: 'permissionId'
};
exports.CustomerProfileOrderByRelevanceFieldEnum = {
    id: 'id',
    userId: 'userId',
    note: 'note'
};
exports.DeliveryZoneOrderByRelevanceFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description'
};
exports.CustomerAddressOrderByRelevanceFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    receiverName: 'receiverName',
    phone: 'phone',
    addressLine: 'addressLine',
    note: 'note',
    deliveryZoneId: 'deliveryZoneId'
};
exports.CategoryOrderByRelevanceFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description'
};
exports.ProductOrderByRelevanceFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description',
    categoryId: 'categoryId'
};
exports.ProductImageOrderByRelevanceFieldEnum = {
    id: 'id',
    productId: 'productId',
    imageUrl: 'imageUrl',
    alt: 'alt'
};
exports.CartOrderByRelevanceFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    sessionId: 'sessionId'
};
exports.CartItemOrderByRelevanceFieldEnum = {
    id: 'id',
    cartId: 'cartId',
    productId: 'productId'
};
exports.OrderOrderByRelevanceFieldEnum = {
    id: 'id',
    orderCode: 'orderCode',
    customerId: 'customerId',
    staffId: 'staffId',
    deliveryAddressId: 'deliveryAddressId',
    customerName: 'customerName',
    customerPhone: 'customerPhone',
    note: 'note',
    receiverName: 'receiverName',
    receiverPhone: 'receiverPhone',
    deliveryAddressText: 'deliveryAddressText',
    deliveryZoneName: 'deliveryZoneName'
};
exports.OrderItemOrderByRelevanceFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    productId: 'productId',
    productName: 'productName',
    cancelReason: 'cancelReason'
};
exports.OrderHistoryOrderByRelevanceFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    actorId: 'actorId',
    action: 'action',
    oldStatus: 'oldStatus',
    newStatus: 'newStatus',
    note: 'note'
};
exports.PaymentOrderByRelevanceFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    provider: 'provider',
    qrCodeUrl: 'qrCodeUrl',
    checkoutUrl: 'checkoutUrl',
    transactionId: 'transactionId',
    providerRef: 'providerRef'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.PaymentLogOrderByRelevanceFieldEnum = {
    id: 'id',
    paymentId: 'paymentId',
    eventType: 'eventType'
};
exports.PromotionOrderByRelevanceFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description'
};
exports.PromotionUsageOrderByRelevanceFieldEnum = {
    id: 'id',
    promotionId: 'promotionId',
    orderId: 'orderId',
    customerId: 'customerId'
};
exports.StaffAttendanceOrderByRelevanceFieldEnum = {
    id: 'id',
    staffId: 'staffId',
    shiftCode: 'shiftCode'
};
exports.AuditLogOrderByRelevanceFieldEnum = {
    id: 'id',
    actorId: 'actorId',
    action: 'action',
    entity: 'entity',
    entityId: 'entityId',
    ipAddress: 'ipAddress'
};
exports.EmailLogOrderByRelevanceFieldEnum = {
    id: 'id',
    to: 'to',
    subject: 'subject',
    status: 'status',
    error: 'error'
};
exports.AiRecommendationLogOrderByRelevanceFieldEnum = {
    id: 'id',
    customerId: 'customerId',
    prompt: 'prompt'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map