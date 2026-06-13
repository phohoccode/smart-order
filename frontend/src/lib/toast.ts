"use client";

import type { ReactNode } from "react";
import { sileo, type SileoOptions } from "sileo";

type ToastDescription = ReactNode | string;
type ToastOptions = Omit<SileoOptions, "title" | "description" | "type">;

const errorMessageMap: Record<string, string> = {
  "Forbidden resource": "Bạn không có quyền thực hiện thao tác này.",
  "Delivery zone is not active.": "Khu vực giao hàng hiện không hoạt động.",
  "Requested quantity exceeds stock.": "Số lượng yêu cầu vượt quá tồn kho.",
  "Cancelled order cannot be updated.": "Không thể cập nhật đơn hàng đã huỷ.",
  Unauthorized: "Vui lòng đăng nhập để tiếp tục.",
  Forbidden: "Bạn không có quyền thực hiện thao tác này.",
};

function normalizeTitle(title: string) {
  const trimmed = title.trim();
  return (
    errorMessageMap[trimmed] ?? (trimmed || "Có lỗi xảy ra, vui lòng thử lại.")
  );
}

function buildOptions(
  title: string,
  description?: ToastDescription,
  options?: ToastOptions,
): SileoOptions {
  return {
    ...options,
    title: normalizeTitle(title),
    description,
  };
}

export const appToast = {
  success(
    title: string,
    description?: ToastDescription,
    options?: ToastOptions,
  ) {
    return sileo.success(buildOptions(title, description, options));
  },
  error(title: string, description?: ToastDescription, options?: ToastOptions) {
    return sileo.error(buildOptions(title, description, options));
  },
  warning(
    title: string,
    description?: ToastDescription,
    options?: ToastOptions,
  ) {
    return sileo.warning(buildOptions(title, description, options));
  },
  info(title: string, description?: ToastDescription, options?: ToastOptions) {
    return sileo.info(buildOptions(title, description, options));
  },
  loading(
    title: string,
    description?: ToastDescription,
    options?: ToastOptions,
  ) {
    return sileo.show({
      ...buildOptions(title, description, options),
      type: "loading",
    });
  },
  dismiss(id: string) {
    sileo.dismiss(id);
  },
  clear() {
    sileo.clear();
  },
};
