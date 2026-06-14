import type { CSSProperties } from "react";
import type { StoreStatus, SystemSettings } from "./types";

const DEFAULT_SYSTEM_NAME = "SmartOrder";

function hasText(value?: string | null) {
  return Boolean(value?.trim());
}

function isSafeHexColor(value?: string | null) {
  return Boolean(value?.trim().match(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/));
}

export function getSystemDisplayName(settings?: SystemSettings | null) {
  if (hasText(settings?.systemDisplayName)) return settings!.systemDisplayName.trim();
  if (hasText(settings?.storeName)) return settings!.storeName.trim();
  return DEFAULT_SYSTEM_NAME;
}

export function getStoreStatusLabel(status?: StoreStatus | null) {
  return status === "PAUSED" ? "Tạm ngừng nhận đơn" : "Đang mở cửa";
}

export function getOrderingDisabledReason(settings?: SystemSettings | null) {
  if (!settings) return null;

  if (settings.storeStatus !== "OPEN") {
    return "Cửa hàng hiện đang tạm ngừng nhận đơn.";
  }

  if (!settings.onlineOrderingEnabled) {
    return "Hệ thống hiện đang tạm ngừng nhận đơn online.";
  }

  return null;
}

export function getSettingsThemeStyle(
  settings?: SystemSettings | null,
): CSSProperties | undefined {
  const primaryColor = settings?.primaryAccentColor?.trim();
  if (!isSafeHexColor(primaryColor)) return undefined;

  return {
    "--primary": primaryColor,
    "--ring": primaryColor,
    "--sidebar-primary": primaryColor,
  } as CSSProperties;
}
