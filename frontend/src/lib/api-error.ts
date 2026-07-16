import {
  ApiRequestError,
  getDefaultApiErrorMessage,
  normalizeApiMessage,
} from "./api";

export type ActionErrorCode =
  | "VALIDATION_ERROR"
  | "AUTH_REQUIRED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMIT"
  | "TIMEOUT"
  | "SERVER_ERROR"
  | "NETWORK_ERROR"
  | "UNKNOWN_ERROR";

export type ActionResult<T = unknown> =
  | { success: true; data?: T; message?: string }
  | {
      success: false;
      code: ActionErrorCode;
      error: string;
      message: string;
      statusCode?: number;
    };

const errorMessageMap: Record<string, string> = {
  "Email or phone is already used.":
    "Email hoặc số điện thoại đã được sử dụng.",
  "Email already exists.": "Email đã được sử dụng.",
  "Phone already exists.": "Số điện thoại đã được sử dụng.",
  "Email đã được sử dụng.": "Email đã được sử dụng.",
  "Số điện thoại đã được sử dụng.": "Số điện thoại đã được sử dụng.",
  "Delivery zone is not active.":
    "Khu vực giao hàng hiện không hoạt động. Vui lòng chọn địa chỉ khác.",
  "Vui lòng chọn khu vực giao hàng hợp lệ.":
    "Địa chỉ này không còn thuộc khu vực giao hàng đang hỗ trợ. Vui lòng chọn địa chỉ khác.",
  "Forbidden resource": "Bạn không có quyền thực hiện chức năng này.",
  Unauthorized: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  "Invalid authentication token.":
    "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  "Invalid credentials.": "Thông tin đăng nhập không đúng.",
  "User account is not active.": "Tài khoản hiện không hoạt động.",
  "Requested quantity exceeds stock.":
    "Số lượng yêu cầu vượt quá tồn kho.",
  "Order is already paid.": "Đơn hàng đã được thanh toán.",
  "Cash received is less than order total.":
    "Số tiền nhận được nhỏ hơn tổng tiền đơn hàng.",
  "Cart is empty.": "Giỏ hàng đang trống.",
  "Product is not available.": "Sản phẩm hiện không khả dụng.",
  "Product is out of stock.": "Sản phẩm hiện đã hết hàng.",
  "Cancelled order cannot be updated.":
    "Không thể cập nhật đơn hàng đã huỷ.",
  "Order not found.": "Không tìm thấy đơn hàng.",
  "Order not found": "Không tìm thấy đơn hàng.",
  "Cannot cancel item in this order status.":
    "Không thể huỷ món trong trạng thái đơn hàng hiện tại.",
  "Order cannot be cancelled at this status.":
    "Không thể huỷ đơn hàng ở trạng thái hiện tại.",
  "POS cart is empty.": "Giỏ tại quầy đang trống.",
  "One or more products are not available.":
    "Một hoặc nhiều sản phẩm không còn khả dụng.",
  "No check-in record found for today.":
    "Chưa có bản ghi vào ca trong hôm nay.",
  "Attendance has already been checked out.":
    "Ca làm đã được chấm ra trước đó.",
  "Today attendance has already been checked out.":
    "Ca làm hôm nay đã được chấm ra.",
};

function normalizeBackendMessage(message: unknown): string | null {
  if (Array.isArray(message)) {
    return message.map((item) => String(item)).join(", ");
  }
  if (typeof message === "string") {
    return message;
  }
  return null;
}

function parseErrorPayload(value: unknown) {
  if (!value) return null;
  if (typeof value === "object") return value as Record<string, unknown>;
  if (typeof value !== "string") return null;

  try {
    const parsed = JSON.parse(value) as unknown;
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function mapStatusToActionCode(statusCode?: number): ActionErrorCode {
  switch (statusCode) {
    case 400:
    case 422:
      return "VALIDATION_ERROR";
    case 401:
      return "AUTH_REQUIRED";
    case 403:
      return "FORBIDDEN";
    case 404:
      return "NOT_FOUND";
    case 409:
      return "CONFLICT";
    case 429:
      return "RATE_LIMIT";
    case 408:
      return "TIMEOUT";
    case 0:
      return "NETWORK_ERROR";
    default:
      return typeof statusCode === "number" && statusCode >= 500
        ? "SERVER_ERROR"
        : "UNKNOWN_ERROR";
  }
}

export function translateErrorMessage(message: string, statusCode?: number) {
  const trimmed = message.trim();

  if (errorMessageMap[trimmed]) return errorMessageMap[trimmed];
  if (typeof statusCode === "number") {
    return normalizeApiMessage(
      trimmed || getDefaultApiErrorMessage(statusCode),
      statusCode,
    );
  }

  return trimmed || "Không thể thực hiện thao tác.";
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiRequestError) {
    const payload = parseErrorPayload(error.payload);
    const message =
      normalizeBackendMessage(payload?.message) || error.message || "";
    return translateErrorMessage(message, error.status);
  }

  if (error instanceof Error) {
    const payload = parseErrorPayload(error.message);
    const message = normalizeBackendMessage(payload?.message) || error.message;
    const statusCode =
      typeof payload?.statusCode === "number" ? payload.statusCode : undefined;
    return translateErrorMessage(message, statusCode);
  }

  if (typeof error === "string") {
    const payload = parseErrorPayload(error);
    const message = normalizeBackendMessage(payload?.message) || error;
    const statusCode =
      typeof payload?.statusCode === "number" ? payload.statusCode : undefined;
    return translateErrorMessage(message, statusCode);
  }

  return "Không thể thực hiện thao tác.";
}

export function getErrorStatus(error: unknown) {
  if (error instanceof ApiRequestError) return error.status;

  const payload = parseErrorPayload(error instanceof Error ? error.message : error);
  return typeof payload?.statusCode === "number" ? payload.statusCode : undefined;
}

export function notifyAuthExpiredIfNeeded(
  statusCode?: number,
  message = "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
) {
  if (statusCode !== 401 || typeof window === "undefined") return false;

  window.dispatchEvent(
    new CustomEvent("smartorder:auth-expired", {
      detail: { message },
    }),
  );
  return true;
}

export function toActionError(
  error: unknown,
): Extract<ActionResult, { success: false }> {
  const statusCode = getErrorStatus(error);
  const message = getErrorMessage(error);

  return {
    success: false,
    code: mapStatusToActionCode(statusCode),
    error: message,
    message,
    statusCode,
  };
}
