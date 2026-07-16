import type { Metadata } from "next";
import { randomUUID } from "node:crypto";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  Banknote,
  Clock3,
  FileText,
  Mail,
  MapPin,
  Phone,
  ReceiptText,
  TicketPercent,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { SubmitButton } from "@/components/shared/loading-button";
import { CheckoutAddressSelector } from "@/features/customers/checkout-address-selector";
import { getMyAddresses } from "@/features/customers/api";
import { createOrderAction } from "@/features/orders/actions";
import { CheckoutOrderForm } from "@/features/orders/checkout-order-form";
import {
  applyPromotion,
  getAvailablePromotions,
} from "@/features/promotions/api";
import { PromotionCodeFilter } from "@/features/promotions/promotion-code-filter";
import { getPublicSettings } from "@/features/settings/api";
import { getCart } from "@/features/shop/api";
import { getErrorMessage } from "@/lib/api-error";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata(
  "Thanh toán",
  "Trang thanh toán cá nhân yêu cầu đăng nhập.",
);

type CheckoutAddress = Awaited<ReturnType<typeof getMyAddresses>>[number];

function isAddressAvailable(address: CheckoutAddress) {
  return address.isDeliveryZoneAvailable && address.deliveryZone.isActive;
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireCustomerSession("/checkout");
  const idempotencyKey = randomUUID();
  const params = await searchParams;
  const [cart, addresses, settings] = await Promise.all([
    getCart(),
    getMyAddresses(),
    getPublicSettings(),
  ]);
  const validAddresses = addresses.filter(isAddressAvailable);
  const invalidDefaultAddress = addresses.some(
    (address) => address.isDefault && !isAddressAvailable(address),
  );
  const defaultAddress =
    validAddresses.find((address) => address.isDefault) ?? validAddresses[0];
  const configuredDeliveryFee =
    defaultAddress?.deliveryZone.deliveryFee === null || !defaultAddress
      ? settings.defaultDeliveryFee
      : Number(defaultAddress.deliveryZone.deliveryFee);
  const deliveryFee =
    settings.freeDeliveryThreshold > 0 &&
    cart.subtotal >= settings.freeDeliveryThreshold
      ? 0
      : configuredDeliveryFee;
  const baseTotal = cart.subtotal + deliveryFee;
  const availablePromotions = cart.items.length
    ? await getAvailablePromotions(baseTotal).catch(() => ({ items: [] }))
    : { items: [] };
  const promotionCode = params.promotionCode?.trim().toUpperCase();
  let appliedPromotion: Awaited<ReturnType<typeof applyPromotion>> | null =
    null;
  let promotionError: string | null = null;

  if (promotionCode && cart.items.length && addresses.length) {
    try {
      appliedPromotion = await applyPromotion(promotionCode, baseTotal);
    } catch (error) {
      promotionError = getErrorMessage(error) || "Mã khuyến mãi không hợp lệ.";
    }
  }

  const discountAmount = appliedPromotion?.discountAmount ?? 0;
  const total = Math.max(0, baseTotal - discountAmount);
  const manualQrConfigured = Boolean(
    settings.manualQrBankCode?.trim() &&
      settings.manualQrAccountNumber?.trim(),
  );
  const paymentOptions = [
    settings.cashPaymentEnabled
      ? { value: "CASH", label: "Tiền mặt (COD)" }
      : null,
    settings.qrPaymentEnabled && manualQrConfigured
      ? { value: "QR", label: "Chuyển khoản QR thủ công" }
      : null,
    settings.payosPaymentEnabled
      ? { value: "PAYOS", label: "PayOS tự động" }
      : null,
  ].filter(Boolean) as Array<{ value: string; label: string }>;
  const storeUnavailable = settings.storeStatus !== "OPEN";
  const onlineOrderingDisabled = !settings.onlineOrderingEnabled;
  const deliveryDisabled = !settings.deliveryEnabled;
  const belowMinimum = cart.subtotal < settings.minimumOrderValue;
  const storeContactItems = [
    settings.storePhone?.trim()
      ? { icon: Phone, label: settings.storePhone.trim() }
      : null,
    settings.storeEmail?.trim()
      ? { icon: Mail, label: settings.storeEmail.trim() }
      : null,
    settings.storeAddress?.trim()
      ? { icon: MapPin, label: settings.storeAddress.trim() }
      : null,
  ].filter(Boolean) as Array<{ icon: LucideIcon; label: string }>;
  const cannotOrder =
    storeUnavailable ||
    onlineOrderingDisabled ||
    deliveryDisabled ||
    belowMinimum ||
    validAddresses.length === 0 ||
    paymentOptions.length === 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Giỏ hàng", href: "/cart" },
          { label: "Thanh toán" },
        ]}
      />
      <PageHeader
        description="Chọn địa chỉ giao hàng, áp dụng khuyến mãi và kiểm tra tổng tiền trước khi đặt hàng."
        icon={ReceiptText}
        title="Thanh toán"
      />
      {settings.customerAnnouncement?.trim() ? (
        <div className="rounded-lg border border-primary/20 bg-accent p-3 text-sm">
          {settings.customerAnnouncement}
        </div>
      ) : null}
      {storeUnavailable ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Cửa hàng hiện đang tạm ngừng nhận đơn.
        </div>
      ) : null}
      {onlineOrderingDisabled ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Hệ thống hiện đang tạm ngừng nhận đơn online.
        </div>
      ) : null}
      {deliveryDisabled ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Cửa hàng hiện đang tạm tắt giao hàng.
        </div>
      ) : null}
      <CheckoutOrderForm
        action={createOrderAction}
        idempotencyKey={idempotencyKey}
      >
        {!cart.items.length ? (
          <div className="rounded-lg border p-4 text-center text-sm text-muted-foreground sm:p-8">
            Giỏ hàng đang trống.{" "}
            <Link className="underline" href="/products">
              Xem sản phẩm
            </Link>
          </div>
        ) : null}
        {cart.items.length && !addresses.length ? (
          <div className="rounded-lg border p-4 text-center text-sm text-muted-foreground sm:p-8">
            Hãy thêm địa chỉ giao hàng trước khi đặt hàng.{" "}
            <Link className="underline" href="/profile/addresses">
              Quản lý địa chỉ
            </Link>
          </div>
        ) : null}
        {cart.items.length && addresses.length ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <input
            name="promotionCode"
            type="hidden"
            value={appliedPromotion?.promotion.code ?? ""}
          />
          <div className="space-y-4">
            <section className="rounded-lg border p-4">
              <h2 className="flex items-center gap-2 font-semibold">
                <MapPin className="size-4 text-primary" />
                Địa chỉ giao hàng
              </h2>
              {settings.deliveryNote?.trim() ? (
                <div className="mt-3 rounded-lg border border-primary/20 bg-accent p-3 text-sm text-accent-foreground">
                  {settings.deliveryNote}
                </div>
              ) : null}
              {deliveryDisabled ? (
                <div className="mt-3 rounded-lg border bg-muted/50 p-3 text-sm text-muted-foreground">
                  Giao hàng đang tạm tắt, bạn chưa thể đặt đơn giao hàng.
                </div>
              ) : null}
              {invalidDefaultAddress ? (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  Địa chỉ mặc định của bạn đang thuộc khu vực giao hàng đã ngừng
                  hoạt động. Vui lòng chọn địa chỉ khác hoặc cập nhật địa chỉ.
                </div>
              ) : null}
              <div className="mt-3">
                <CheckoutAddressSelector
                  addresses={addresses}
                  defaultDeliveryFee={settings.defaultDeliveryFee}
                  initialAddressId={defaultAddress?.id}
                />
              </div>
            </section>
            <section className="rounded-lg border p-4">
              <h2 className="flex items-center gap-2 font-semibold">
                <ReceiptText className="size-4 text-primary" />
                Sản phẩm
              </h2>
              <div className="mt-3 space-y-2 text-sm">
                {cart.items.map((item) => (
                  <div className="flex justify-between gap-3" key={item.id}>
                    <span>
                      {item.product.name} x {item.quantity}
                    </span>
                    <span>
                      {(Number(item.price) * item.quantity).toLocaleString()}{" "}
                      VND
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className="space-y-2 rounded-lg border p-4">
              <label
                className="flex items-center gap-2 text-sm font-medium"
                htmlFor="note"
              >
                <FileText className="size-4 text-muted-foreground" />
                Ghi chú
              </label>
              <Textarea id="note" name="note" />
            </section>
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-4 sm:p-5">
            <div className="space-y-2">
              <label
                className="flex items-center gap-2 text-sm font-medium"
                htmlFor="promotionCodeLoc"
              >
                <TicketPercent className="size-4 text-muted-foreground" />
                Mã khuyến mãi
              </label>
              <PromotionCodeFilter
                availablePromotions={availablePromotions.items}
                initialCode={promotionCode ?? ""}
                orderAmount={baseTotal}
                promotionError={promotionError}
              />
              {appliedPromotion ? (
                <div className="text-sm text-emerald-700">
                  Đã áp dụng {appliedPromotion.promotion.code}: -
                  {discountAmount.toLocaleString()} VND
                </div>
              ) : null}
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tạm tính</span>
              <span>{cart.subtotal.toLocaleString()} VND</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Phí giao hàng</span>
              <span>{deliveryFee.toLocaleString()} VND</span>
            </div>
            {settings.freeDeliveryThreshold > 0 &&
            cart.subtotal >= settings.freeDeliveryThreshold ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-700">
                Đơn hàng đã đạt ngưỡng miễn phí giao hàng.
              </div>
            ) : null}
            {settings.defaultPreparationMinutes > 0 ? (
              <div className="flex items-start gap-2 rounded-lg border bg-muted/40 p-2 text-xs text-muted-foreground">
                <Clock3 className="mt-0.5 size-3.5 text-primary" />
                <span>
                  Thời gian chuẩn bị dự kiến:{" "}
                  {settings.defaultPreparationMinutes.toLocaleString("vi-VN")}{" "}
                  phút.
                </span>
              </div>
            ) : null}
            {belowMinimum ? (
              <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-2 text-xs text-destructive">
                Giá trị đơn hàng tối thiểu là{" "}
                {settings.minimumOrderValue.toLocaleString()} VND.
              </div>
            ) : null}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Giảm giá</span>
              <span>-{discountAmount.toLocaleString()} VND</span>
            </div>
            <div className="flex justify-between border-t pt-4 font-semibold">
              <span className="flex items-center gap-2">
                <ReceiptText className="size-4 text-primary" />
                Tổng cộng
              </span>
              <span>{total.toLocaleString()} VND</span>
            </div>
            <label className="sr-only" htmlFor="paymentMethod">
              Phương thức thanh toán
            </label>
            {paymentOptions.length ? (
              <select
                className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
                defaultValue={paymentOptions[0]?.value}
                id="paymentMethod"
                name="paymentMethod"
              >
                {paymentOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                Chưa có phương thức thanh toán nào đang bật.
              </div>
            )}
            <SubmitButton
              className="w-full"
              disabled={cannotOrder}
              loadingText="Đang đặt hàng..."
              type="submit"
            >
              <Banknote className="size-4" />
              Đặt hàng
            </SubmitButton>
            <Link
              className={buttonVariants({
                className: "w-full",
                variant: "outline",
              })}
              href="/cart"
            >
              Quay lại giỏ hàng
            </Link>
            {storeContactItems.length ? (
              <div className="space-y-2 rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
                <div className="font-medium text-foreground">
                  Thông tin cửa hàng
                </div>
                {storeContactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="flex items-start gap-2" key={item.label}>
                      <Icon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      <span className="min-w-0 break-words">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </aside>
          </div>
        ) : null}
      </CheckoutOrderForm>
    </div>
  );
}
