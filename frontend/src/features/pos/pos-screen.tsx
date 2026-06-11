"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { SubmitButton } from "@/components/shared/loading-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category, Product } from "@/features/shop/types";

type PosItem = { product: Product; quantity: number };

export function PosScreen({
  categories,
  products,
  action,
}: {
  categories: Category[];
  products: Product[];
  action: (formData: FormData) => Promise<void>;
}) {
  const [items, setProduct] = useState<PosItem[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [search, setSearch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [cashReceived, setCashReceived] = useState("");

  const filteredProduct = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = categoryId
          ? product.categoryId === categoryId
          : true;
        const matchesSearch = search
          ? product.name.toLowerCase().includes(search.toLowerCase())
          : true;
        return matchesCategory && matchesSearch;
      }),
    [categoryId, products, search],
  );

  const subtotal = items.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0,
  );
  const change =
    paymentMethod === "CASH"
      ? Math.max(0, Number(cashReceived || 0) - subtotal)
      : 0;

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

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
      <section className="space-y-4">
        <div className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_220px]">
          <Input
            placeholder="Tìm kiếm sản phẩm"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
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
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProduct.map((product) => (
            <button
              className="rounded-lg border p-4 text-left transition-colors hover:bg-muted"
              key={product.id}
              type="button"
              onClick={() => addProduct(product)}
            >
              <div className="font-medium">{product.name}</div>
              <div className="mt-1 text-sm text-muted-foreground">
                {product.category.name}
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span>{Number(product.price).toLocaleString()} VND</span>
                <span>Stock {product.stock}</span>
              </div>
            </button>
          ))}
          {!filteredProduct.length ? (
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground sm:col-span-2 lg:col-span-3">
              No products found.
            </div>
          ) : null}
        </div>
      </section>
      <aside className="space-y-4 rounded-lg border p-4 xl:sticky xl:top-20 xl:h-fit">
        <div className="text-base font-semibold">Giỏ tại quầy</div>
        <div className="space-y-3">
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
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
              Select products to start an order.
            </div>
          ) : null}
        </div>
        <form action={action} className="space-y-4">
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
            <Input name="customerName" placeholder="Name khách hàng" />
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
            onChange={(event) => setPaymentMethod(event.target.value)}
          >
            <option value="CASH">Cash</option>
            <option value="QR">QR</option>
          </select>
          {paymentMethod === "CASH" ? (
            <Input
              min={subtotal}
              name="cashReceived"
              placeholder="Tiền khách đưa"
              type="number"
              value={cashReceived}
              onChange={(event) => setCashReceived(event.target.value)}
            />
          ) : null}
          <Textarea name="note" placeholder="Ghi chú đơn hàng" />
          <div className="space-y-2 rounded-lg bg-muted p-3 text-sm">
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-semibold">
                {subtotal.toLocaleString()} VND
              </span>
            </div>
            {paymentMethod === "CASH" ? (
              <div className="flex justify-between">
                <span>Change</span>
                <span>{change.toLocaleString()} VND</span>
              </div>
            ) : null}
          </div>
          <SubmitButton
            className="w-full"
            disabled={
              !items.length ||
              (paymentMethod === "CASH" && Number(cashReceived || 0) < subtotal)
            }
            loadingText="Đang tạo đơn..."
            type="submit"
          >
            Tạo đơn
          </SubmitButton>
        </form>
      </aside>
    </div>
  );
}


