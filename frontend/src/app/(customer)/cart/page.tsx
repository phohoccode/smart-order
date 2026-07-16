import type { Metadata } from "next";
import { CartClient } from "@/features/shop/cart-client";
import { getPublicSettings } from "@/features/settings/api";
import { getOrderingDisabledReason } from "@/features/settings/settings-ui";
import { getCurrentCart } from "@/services/cart.service";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Giỏ hàng",
  "Quản lý sản phẩm trong giỏ hàng trước khi đặt món.",
);

export default async function CartPage() {
  await requireCustomerSession("/cart");
  const [cart, settings] = await Promise.all([
    getCurrentCart(),
    getPublicSettings().catch(() => null),
  ]);
  const orderingDisabledReason = getOrderingDisabledReason(settings);
  const deliveryDisabledReason =
    settings && !settings.deliveryEnabled
      ? "Cửa hàng hiện đang tạm tắt giao hàng."
      : null;
  const checkoutDisabledReason =
    orderingDisabledReason ?? deliveryDisabledReason;

  return (
    <CartClient
      checkoutDisabledReason={checkoutDisabledReason}
      initialCart={cart}
    />
  );
}
