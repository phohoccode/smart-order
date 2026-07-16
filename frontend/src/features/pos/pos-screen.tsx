"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import {
  CheckCircle,
  CircleX,
  Filter,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { appToast } from "@/lib/toast";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { LoadingButton } from "@/components/shared/loading-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getLabel, paymentMethodLabel } from "@/constants/labels";
import { cn } from "@/lib/utils";
import { OrdersRealtimeSubscriber } from "@/features/orders/order-realtime";
import type { PublicSystemSettings } from "@/features/settings/types";
import type { Category, PaginatedProduct, Product } from "@/features/shop/types";
import type { PosOrderActionResult } from "./actions";

type PosItem = { product: Product; quantity: number };

const LOW_STOCK_THRESHOLD = 5;

function getAvailableStock(product: Product) {
  const stock = Number(product.stock ?? 0);
  return Number.isFinite(stock) ? Math.max(0, Math.floor(stock)) : 0;
}

function reconcileCartItems(
  current: PosItem[],
  latestProducts: Product[],
  removeMissing: boolean,
) {
  const latestById = new Map(
    latestProducts.map((product) => [product.id, product]),
  );
  let changed = false;
  const next: PosItem[] = [];

  for (const item of current) {
    const latest = latestById.get(item.product.id);
    if (!latest) {
      if (removeMissing) changed = true;
      else next.push(item);
      continue;
    }

    const stock = getAvailableStock(latest);
    if (stock <= 0) {
      changed = true;
      continue;
    }

    const quantity = Math.min(item.quantity, stock);
    if (latest !== item.product || quantity !== item.quantity) changed = true;
    next.push({ product: latest, quantity });
  }

  return changed ? next : current;
}

export function PosScreen({
  action,
  categories,
  initialCategoryId = "",
  initialSearch = "",
  products,
  settings,
}: {
  action: (formData: FormData) => Promise<PosOrderActionResult>;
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

  const displayedItems = useMemo(
    () => reconcileCartItems(items, products.items, false),
    [items, products.items],
  );

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setProduct((current) =>
        reconcileCartItems(current, products.items, false),
      );
    });
    return () => {
      active = false;
    };
  }, [products.items]);

  const cartItemsByProductId = useMemo(
    () =>
      new Map(
        displayedItems.map((item) => [
          item.product.id,
          { quantity: item.quantity },
        ]),
      ),
    [displayedItems],
  );

  const subtotal = displayedItems.reduce(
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
    const stock = getAvailableStock(product);
    if (stock <= 0) return;

    setProduct((current) => {
      const reconciled = reconcileCartItems(current, products.items, false);
      const existing = reconciled.find(
        (item) => item.product.id === product.id,
      );
      if (existing) {
        if (existing.quantity >= stock) return reconciled;
        return reconciled.map((item) =>
          item.product.id === product.id
            ? { product, quantity: Math.min(item.quantity + 1, stock) }
            : item,
        );
      }
      return [...reconciled, { product, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, quantity: number) {
    setProduct((current) => {
      if (quantity <= 0) {
        return current.filter((item) => item.product.id !== productId);
      }

      return current.flatMap((item) => {
        if (item.product.id !== productId) return [item];
        const stock = getAvailableStock(item.product);
        if (stock <= 0) return [];
        return [{ ...item, quantity: Math.min(quantity, stock) }];
      });
    });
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
        if (result.inventory) {
          setProduct((current) =>
            reconcileCartItems(current, result.inventory ?? [], true),
          );
          router.refresh();
        }
        return;
      }

      appToast.success(result.message ?? "Đã tạo đơn tại quầy.");
      const order = result.data;
      if (!order) return;
      setProduct([]);
      router.refresh();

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
            const stock = getAvailableStock(product);
            const selectedItem = cartItemsByProductId.get(product.id);
            const selectedQuantity = selectedItem?.quantity ?? 0;
            const isOutOfStock = stock <= 0;
            const isSelected = selectedQuantity > 0;

            return (
              <button
                className={cn(
                  "relative rounded-lg border p-4 text-left transition-colors hover:bg-muted",
                  isSelected &&
                    "border-primary bg-orange-50/60 ring-1 ring-primary/30",
                  isOutOfStock &&
                    "cursor-not-allowed border-muted bg-muted/40 opacity-70 hover:bg-muted/40",
                )}
                disabled={isOutOfStock}
                key={product.id}
                type="button"
                onClick={() => addProduct(product)}
              >
                {isOutOfStock || isSelected ? (
                  <div
                    className={cn(
                      "absolute right-3 top-3 flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium",
                      isOutOfStock
                        ? "bg-destructive/10 text-destructive"
                        : "bg-primary text-primary-foreground",
                    )}
                  >
                    {isOutOfStock ? (
                      <CircleX className="size-3" />
                    ) : (
                      <CheckCircle className="size-3" />
                    )}
                    {isOutOfStock
                      ? "Hết hàng"
                      : `Đã chọn x${selectedQuantity}`}
                  </div>
                ) : null}
                <div className="pr-24 font-medium">{product.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {product.category.name}
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span>{Number(product.price).toLocaleString()} VND</span>
                  <span className={cn(isOutOfStock && "text-destructive")}>
                    {isOutOfStock
                      ? "Hết hàng"
                      : stock <= LOW_STOCK_THRESHOLD
                        ? `Chỉ còn ${stock}`
                        : `Tồn kho ${stock}`}
                  </span>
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
          {displayedItems.map((item) => (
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
                  aria-label={`Giảm số lượng ${item.product.name}`}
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
                  aria-label={`Tăng số lượng ${item.product.name}`}
                  disabled={
                    item.quantity >= getAvailableStock(item.product)
                  }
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
          {!displayedItems.length ? (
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
              displayedItems.map((item) => ({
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
              !displayedItems.length ||
              displayedItems.some(
                (item) =>
                  item.quantity <= 0 ||
                  item.quantity > getAvailableStock(item.product),
              ) ||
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
