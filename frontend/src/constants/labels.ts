export const productStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  ACTIVE: "Đang hoạt động",
  INACTIVE: "Tạm ẩn",
  OUT_OF_STOCK: "Hết hàng",
  DELETED: "Đã xoá",
};

export const orderStatusLabel: Record<string, string> = {
  ALL: "Tất cả",
  PENDING: "Đang chờ xử lý",
  CONFIRMED: "Đã xác nhận",
  PREPARING: "Đang chuẩn bị món",
  READY: "Đã sẵn sàng",
  DELIVERING: "Đang giao hàng",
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
  PENDING: "Đang chờ xử lý",
  PAID: "Đã thanh toán",
  FAILED: "Thất bại",
  CANCELLED: "Đã huỷ",
  REFUNDED: "Đã hoàn tiền",
};

export const paymentMethodLabel: Record<string, string> = {
  ALL: "Tất cả",
  CASH: "Tiền mặt",
  QR: "Chuyển khoản QR thủ công",
  PAYOS: "PayOS tự động",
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
  "dashboard:view": "Xem tổng quan",
  "reports:view": "Xem báo cáo",
  "pos:use": "Sử dụng bán hàng tại quầy",
  "revenue:view": "Xem doanh thu",
  "banners:manage": "Quản lý banner",
  "settings:manage": "Quản lý cài đặt",
  "notifications:manage": "Quản lý thông báo",
};

export function getLabel(
  map: Record<string, string>,
  value?: string | null,
  fallback = "Không xác định",
) {
  if (!value) return fallback;
  return map[value] ?? fallback;
}

export function getOrderStatusLabel(status?: string | null) {
  return getLabel(orderStatusLabel, status);
}

export function getPaymentStatusLabel(status?: string | null) {
  return getLabel(paymentStatusLabel, status);
}

const statusTextLabel: Record<string, string> = {
  ...orderStatusLabel,
  ...paymentStatusLabel,
  PROCESSING: "Đang xử lý",
};

export function replaceStatusCodesInText(text: string) {
  return text.replace(
    /\b(READY|PREPARING|PENDING|CONFIRMED|DELIVERING|COMPLETED|CANCELLED|FAILED|PAID|UNPAID|PROCESSING|REFUNDED)\b/g,
    (status) => statusTextLabel[status] ?? status,
  );
}

function formatOrderCode(orderCode: string) {
  return orderCode.startsWith("#") ? orderCode : `#${orderCode}`;
}

export function getCustomerOrderStatusMessage(
  orderCode: string,
  status: string,
) {
  const code = formatOrderCode(orderCode);

  switch (status) {
    case "PENDING":
      return `Đơn hàng ${code} đang chờ xác nhận.`;
    case "CONFIRMED":
      return `Đơn hàng ${code} đã được xác nhận.`;
    case "PREPARING":
      return `Nhà bếp đang chuẩn bị món cho đơn hàng ${code}.`;
    case "READY":
      return `Đơn hàng ${code} đã sẵn sàng.`;
    case "DELIVERING":
      return `Đơn hàng ${code} đang được giao đến bạn.`;
    case "COMPLETED":
      return `Đơn hàng ${code} đã hoàn thành. Cảm ơn bạn đã sử dụng SmartOrder.`;
    case "CANCELLED":
      return `Đơn hàng ${code} đã bị hủy.`;
    default:
      return `Đơn hàng ${code} đã được cập nhật.`;
  }
}

export function getPaymentStatusToastMessage(status: string) {
  switch (status) {
    case "PAID":
      return "Bạn đã thanh toán thành công.";
    case "PENDING":
    case "PROCESSING":
      return "Thanh toán đang được xử lý.";
    case "CANCELLED":
      return "Liên kết thanh toán đã hết hạn.";
    case "FAILED":
      return "Thanh toán chưa hoàn tất.";
    case "REFUNDED":
      return "Giao dịch đã được hoàn tiền.";
    case "UNPAID":
      return "Đơn hàng chưa được thanh toán.";
    default:
      return replaceStatusCodesInText(
        "Không thể cập nhật trạng thái thanh toán.",
      );
  }
}

export function formatNotificationTitle(title: string) {
  return replaceStatusCodesInText(title);
}

export function formatNotificationMessage(message: string) {
  const orderStatusMatch = message.match(
    /^Đơn hàng\s+#?([^\s.]+)\s+đã chuyển sang\s+([A-Z_]+)\.?$/,
  );

  if (orderStatusMatch) {
    return getCustomerOrderStatusMessage(
      orderStatusMatch[1],
      orderStatusMatch[2],
    );
  }

  return replaceStatusCodesInText(message);
}
