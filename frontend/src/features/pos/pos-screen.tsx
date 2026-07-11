"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { CheckCircle, Filter, Minus, Plus, Trash2 } from "lucide-react";
import { appToast } from "@/lib/toast";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { LoadingButton } from "@/components/shared/loading-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getLabel, paymentMethodLabel } from "@/constants/labels";
import type { ActionResult } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import type { Order } from "@/features/orders/types";
import { OrdersRealtimeSubscriber } from "@/features/orders/order-realtime";
import type { PublicSystemSettings } from "@/features/settings/types";
import type { Category, PaginatedProduct, Product } from "@/features/shop/types";

type PosItem = { product: Product; quantity: number };

export function PosScreen({
  action,
  categories,
  initialCategoryId = "",
  initialSearch = "",
  products,
  settings,
}: {
  action: (formData: FormData) => Promise<ActionResult<Order>>;
  categories: Category[];
  initialCategoryId?: string;
  initialSearch?: string;
  products: PaginatedProduct;
  settings?: PublicSystemSettings | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [items, setProduct] = useState<PosItem[]>([]);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [search, setSearch] = useState(initialSearch);
  const manualQrConfigured = Boolean(
    settings?.manualQrBankCode?.trim() &&
      settings?.manualQrAccountNumber?.trim(),
  );
  const paymentOptions = useMemo(
    () =>
      [
        settings?.cashPaymentEnabled !== false ? "CASH" : null,
        settings?.qrPaymentEnabled !== false && manualQrConfigured
          ? "QR"
          : null,
        settings?.payosPaymentEnabled ? "PAYOS" : null,
      ].filter(Boolean) as Array<"CASH" | "QR" | "PAYOS">,
    [manualQrConfigured, settings],
  );
  const [paymentMethod, setPaymentMethod] = useState(
    () => paymentOptions[0] ?? "CASH",
  );
  const [cashReceived, setCashReceived] = useState("");
  const [isCreating, startCreateTransition] = useTransition();
  const [isFiltering, startFilterTransition] = useTransition();

  const cartItemsByProductId = useMemo(
    () =>
      new Map(
        items.map((item) => [
          item.product.id,
          { quantity: item.quantity },
        ]),
      ),
    [items],
  );

  const subtotal = items.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0,
  );
  const cashPaymentSelected =
    paymentMethod === "CASH" && paymentOptions.includes("CASH");
  const change =
    cashPaymentSelected
      ? Math.max(0, Number(cashReceived || 0) - subtotal)
      : 0;

  function updateParams(values: Record<string, string>) {
    startFilterTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(values).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  function addProduct(product: Product) {
    setProduct((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item,
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, quantity: number) {
    setProduct((current) =>
      current.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: Math.max(1, Math.min(quantity, item.product.stock)),
            }
          : item,
      ),
    );
  }

  function removeProduct(productId: string) {
    setProduct((current) =>
      current.filter((item) => item.product.id !== productId),
    );
  }

  function handleCreateOrder(formData: FormData) {
    startCreateTransition(async () => {
      const result = await action(formData);

      if (!result.success) {
        appToast.error(result.error);
        return;
      }

      appToast.success(result.message ?? "Đã tạo đơn tại quầy.");
      const order = result.data;
      if (!order) return;

      if (order.paymentMethod === "QR" || order.paymentMethod === "PAYOS") {
        router.push(`/staff/orders/${order.id}/payment`);
      } else {
        router.push(`/staff/orders/${order.id}`);
      }
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
      <OrdersRealtimeSubscriber rooms={["staff:orders"]} />
      <section className="space-y-4">
        <div className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_220px_auto]">
          <Input
            disabled={isFiltering}
            placeholder="Tìm kiếm sản phẩm"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
            disabled={isFiltering}
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <LoadingButton
            loading={isFiltering}
            loadingText="Đang lọc..."
            onClick={() => updateParams({ categoryId, search })}
            type="button"
          >
            <Filter className="size-4" />
            Lọc
          </LoadingButton>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.items.map((product) => {
            const selectedItem = cartItemsByProductId.get(product.id);
            const isSelected = Boolean(selectedItem);

            return (
              <button
                className={cn(
                  "relative rounded-lg border p-4 text-left transition-colors hover:bg-muted",
                  isSelected &&
                    "border-primary bg-orange-50/60 ring-1 ring-primary/30",
                )}
                key={product.id}
                type="button"
                onClick={() => addProduct(product)}
              >
                {isSelected ? (
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground">
                    <CheckCircle className="size-3" />
                    Đã chọn
                    {selectedItem?.quantity ? ` x${selectedItem.quantity}` : ""}
                  </div>
                ) : null}
                <div className="pr-24 font-medium">{product.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {product.category.name}
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span>{Number(product.price).toLocaleString()} VND</span>
                  <span>Tồn kho {product.stock}</span>
                </div>
              </button>
            );
          })}
          {!products.items.length ? (
            <div className="rounded-lg border p-4 text-center text-sm text-muted-foreground sm:col-span-2 sm:p-8 lg:col-span-3">
              Không tìm thấy sản phẩm.
            </div>
          ) : null}
        </div>
        <CustomerPagination
          itemLabel="sản phẩm"
          limit={products.meta.limit}
          limitOptions={[12, 24, 48]}
          page={products.meta.page}
          total={products.meta.total}
          totalPages={products.meta.totalPages}
        />
      </section>
      <aside className="space-y-4 rounded-lg border p-4 xl:sticky xl:top-20 xl:h-fit">
        <div className="text-base font-semibold">Giỏ tại quầy</div>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {items.map((item) => (
            <div className="rounded-lg border p-3" key={item.product.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{item.product.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {Number(item.product.price).toLocaleString()} VND
                  </div>
                </div>
                <ConfirmDeleteDialog
                  description="Bạn có chắc chắn muốn xoá sản phẩm này khỏi đơn tại quầy không?"
                  onConfirm={() => removeProduct(item.product.id)}
                  trigger={
                    <Button size="icon-sm" type="button" variant="ghost">
                      <Trash2 className="size-4" />
                      <span className="sr-only">Xoá</span>
                    </Button>
                  }
                />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Button
                  size="icon-sm"
                  type="button"
                  variant="outline"
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity - 1)
                  }
                >
                  <Minus className="size-4" />
                </Button>
                <span className="min-w-8 text-center text-sm font-medium">
                  {item.quantity}
                </span>
                <Button
                  size="icon-sm"
                  type="button"
                  variant="outline"
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity + 1)
                  }
                >
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>
          ))}
          {!items.length ? (
            <div className="rounded-lg border p-4 text-center text-sm text-muted-foreground sm:p-8">
              Chọn sản phẩm để bắt đầu tạo đơn.
            </div>
          ) : null}
        </div>
        <form action={handleCreateOrder} className="space-y-4">
          <input
            name="itemsJson"
            type="hidden"
            value={JSON.stringify(
              items.map((item) => ({
                productId: item.product.id,
                quantity: item.quantity,
              })),
            )}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input name="customerName" placeholder="Tên khách hàng" />
            <Input name="customerPhone" placeholder="Số điện thoại" />
          </div>
          <select
            className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
            name="orderType"
            defaultValue="DINE_IN"
          >
            <option value="DINE_IN">Dùng tại chỗ</option>
            <option value="PICKUP">Mang đi</option>
          </select>
          <select
            className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
            name="paymentMethod"
            value={paymentMethod}
            onChange={(event) =>
              setPaymentMethod(event.target.value as "CASH" | "QR" | "PAYOS")
            }
            disabled={!paymentOptions.length}
          >
            {paymentOptions.map((option) => (
              <option key={option} value={option}>
                {getLabel(paymentMethodLabel, option)}
              </option>
            ))}
          </select>
          {!paymentOptions.length ? (
            <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
              Chưa có phương thức thanh toán nào đang bật.
            </div>
          ) : null}
          {cashPaymentSelected ? (
            <Input
              inputMode="numeric"
              name="cashReceived"
              placeholder="Tiền khách đưa"
              pattern="[0-9]*"
              type="text"
              value={cashReceived}
              onChange={(event) =>
                setCashReceived(event.target.value.replace(/\D/g, ""))
              }
            />
          ) : null}
          <Textarea name="note" placeholder="Ghi chú đơn hàng" />
          <div className="space-y-2 rounded-lg bg-muted p-3 text-sm">
            <div className="flex justify-between">
              <span>Tổng tiền</span>
              <span className="font-semibold">
                {subtotal.toLocaleString()} VND
              </span>
            </div>
            {cashPaymentSelected ? (
              <div className="flex justify-between">
                <span>Tiền thừa</span>
                <span>{change.toLocaleString()} VND</span>
              </div>
            ) : null}
          </div>
          <LoadingButton
            className="w-full"
            disabled={
              !items.length ||
              !paymentOptions.length ||
              (cashPaymentSelected && Number(cashReceived || 0) < subtotal)
            }
            loading={isCreating}
            loadingText="Đang tạo đơn..."
            type="submit"
          >
            Tạo đơn
          </LoadingButton>
        </form>
      </aside>
    </div>
  );
}
