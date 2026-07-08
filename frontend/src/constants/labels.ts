export const productStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  ACTIVE: "Đang hoạt động",
  INACTIVE: "Tạm ẩn",
  OUT_OF_STOCK: "Hết hàng",
  DELETED: "Đã xoá",
};

export const orderStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  PREPARING: "Đang chuẩn bị",
  READY: "Sẵn sàng",
  DELIVERING: "Đang giao",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
  ORDER_CREATED: "Mới tạo",
  ORDER_CONFIRMED: "Đơn đã được xác nhận",
  ORDER_PREPARING: "Đơn đang được chuẩn bị",
  ORDER_READY: "Đơn đã sẵn sàng",
  ORDER_DELIVERING: "Đơn đang được giao",
  ORDER_COMPLETED: "Đơn đã hoàn thành",
  STAFF_CANCELLED: "Nhân viên huỷ",
  CUSTOMER_CANCELLED: "Khách hàng huỷ",
  STATUS_UPDATED: "Cập nhật trạng thái",
  ORDER_ITEM_CANCELLED: "Huỷ một phần đơn hàng",
};

export const orderItemStatusLabel: Record<string, string> = {
  ACTIVE: "Đang xử lý",
  CANCELLED: "Đã huỷ",
};

export const paymentStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  UNPAID: "Chưa thanh toán",
  PENDING: "Đang chờ",
  PAID: "Đã thanh toán",
  FAILED: "Thất bại",
  CANCELLED: "Đã huỷ",
  REFUNDED: "Đã hoàn tiền",
};

export const paymentMethodLabel: Record<string, string> = {
  ALL: "Tất cả",
  CASH: "Tiền mặt",
  QR: "Thanh toán chuyển khoản",
  PAYOS: "Thanh toán chuyển khoản",
};

export const userRoleLabel: Record<string, string> = {
  ALL: "Tất cả",
  ADMIN: "Quản trị viên",
  STAFF: "Nhân viên",
  CUSTOMER: "Khách hàng",
};

export const userStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  ACTIVE: "Đang hoạt động",
  INACTIVE: "Tạm ngưng",
  LOCKED: "Đã khoá",
};

export const attendanceStatusLabel: Record<string, string> = {
  CHECKED_IN: "Đang làm việc",
  CHECKED_OUT: "Đã kết thúc",
};

export const discountTypeLabel: Record<string, string> = {
  PERCENT: "Phần trăm",
  FIXED_AMOUNT: "Số tiền cố định",
};

export const fulfillmentTypeLabel: Record<string, string> = {
  DINE_IN: "Dùng tại chỗ",
  PICKUP: "Mang đi",
  DELIVERY: "Giao hàng",
};

export const permissionsLabel: Record<string, string> = {
  "orders:manage": "Quản lý đơn hàng",
  "customers:manage": "Quản lý khách hàng",
  "delivery-zones:manage": "Quản lý khu vực giao hàng",
  "categories:manage": "Quản lý danh mục",
  "products:manage": "Quản lý sản phẩm",
  "staff:manage": "Quản lý nhân viên",
  "promotions:manage": "Quản lý khuyến mãi",
  "settings:manage": "Quản lý cài đặt",
  "dashboard:view": "Xem tổng quan",
  "reports:view": "Xem báo cáo",
  "pos:use": "Sử dụng bán hàng tại quầy",
  "revenue:view": "Xem doanh thu",
};

export function getLabel(
  map: Record<string, string>,
  value?: string | null,
  fallback = "Không xác định",
) {
  if (!value) return fallback;
  return map[value] ?? value;
}
