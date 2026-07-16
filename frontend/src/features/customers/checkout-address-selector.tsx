"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Check, MapPin } from "lucide-react";

import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { CustomerAddress } from "./types";

const MAX_PREVIEW_ADDRESSES = 3;
const MAX_DIALOG_ADDRESSES = 10;

function formatCurrency(value: string | number) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(value))} VND`;
}

function isAddressAvailable(address: CustomerAddress) {
  return address.isDeliveryZoneAvailable && address.deliveryZone.isActive;
}

function AddressSummary({
  address,
  active,
  action,
  defaultDeliveryFee,
}: {
  action?: ReactNode;
  active?: boolean;
  address: CustomerAddress;
  defaultDeliveryFee: number;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 items-start justify-between gap-3 rounded-lg border p-3 text-sm transition-colors",
        active &&
          "border-orange-400 bg-orange-50 shadow-sm shadow-orange-950/10",
      )}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">
            {address.receiverName} - {address.phone}
          </span>
          {address.isDefault ? (
            <StatusBadge tone="success">Mặc định</StatusBadge>
          ) : null}
        </div>
        <div className="break-words text-muted-foreground">
          {address.addressLine}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="size-3.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">
            {address.deliveryZone.name} -{" "}
            {formatCurrency(
              address.deliveryZone.deliveryFee ?? defaultDeliveryFee,
            )}
          </span>
        </div>
      </div>
      {action}
    </div>
  );
}

export function CheckoutAddressSelector({
  addresses,
  defaultDeliveryFee,
  initialAddressId,
}: {
  addresses: CustomerAddress[];
  defaultDeliveryFee: number;
  initialAddressId?: string;
}) {
  const validAddresses = useMemo(
    () => addresses.filter(isAddressAvailable),
    [addresses],
  );
  const unavailableAddressCount = addresses.length - validAddresses.length;
  const fallbackAddressId = validAddresses[0]?.id ?? "";
  const [selectedAddressId, setSelectedAddressId] = useState(
    initialAddressId ?? fallbackAddressId,
  );
  const [open, setOpen] = useState(false);
  const previewAddresses = useMemo(() => {
    const selectedAddress = validAddresses.find(
      (address) => address.id === selectedAddressId,
    );
    const ordered = [
      ...(selectedAddress ? [selectedAddress] : []),
      ...validAddresses.filter(
        (address) => address.id !== selectedAddress?.id,
      ),
    ];

    return ordered.slice(0, MAX_PREVIEW_ADDRESSES);
  }, [selectedAddressId, validAddresses]);
  const dialogAddresses = useMemo(
    () => validAddresses.slice(0, MAX_DIALOG_ADDRESSES),
    [validAddresses],
  );
  const hasMoreAddresses = validAddresses.length > previewAddresses.length;
  const hiddenDialogAddressCount = Math.max(
    0,
    validAddresses.length - dialogAddresses.length,
  );

  function chooseAddress(addressId: string) {
    const address = validAddresses.find((item) => item.id === addressId);
    if (!address) return;

    setSelectedAddressId(addressId);
    setOpen(false);
  }

  return (
    <div className="space-y-3">
      {unavailableAddressCount > 0 ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {unavailableAddressCount.toLocaleString("vi-VN")} địa chỉ thuộc khu
          vực hiện không hỗ trợ giao hàng nên đã được ẩn khỏi lựa chọn checkout.
        </div>
      ) : null}

      <div className="space-y-2">
        {previewAddresses.map((address) => {
          const active = address.id === selectedAddressId;

          return (
            <label
              className="block cursor-pointer"
              key={address.id}
              htmlFor={`checkout-address-${address.id}`}
            >
              <AddressSummary
                active={active}
                address={address}
                defaultDeliveryFee={defaultDeliveryFee}
                action={
                  <input
                    checked={active}
                    className="mt-1"
                    id={`checkout-address-${address.id}`}
                    name="deliveryAddressId"
                    onChange={() => setSelectedAddressId(address.id)}
                    required
                    type="radio"
                    value={address.id}
                  />
                }
              />
            </label>
          );
        })}
      </div>

      {hasMoreAddresses ? (
        <Button
          className="w-full"
          onClick={() => setOpen(true)}
          type="button"
          variant="outline"
        >
          Xem thêm địa chỉ
        </Button>
      ) : null}

      {!validAddresses.length ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Bạn chưa có địa chỉ giao hàng hợp lệ. Vui lòng thêm hoặc cập nhật địa
          chỉ trước khi đặt hàng.{" "}
          <Link className="underline" href="/profile/addresses">
            Cập nhật địa chỉ
          </Link>
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chọn địa chỉ giao hàng</DialogTitle>
            <DialogDescription>
              Chọn một địa chỉ đang thuộc khu vực giao hàng còn hoạt động.
            </DialogDescription>
          </DialogHeader>
          {hiddenDialogAddressCount > 0 ? (
            <div className="rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
              Đang hiển thị 10 địa chỉ đầu tiên. Vui lòng xoá địa chỉ cũ nếu
              bạn cần quản lý thêm địa chỉ mới.
            </div>
          ) : null}
          <div className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
            {dialogAddresses.map((address) => {
              const active = address.id === selectedAddressId;

              return (
                <button
                  className="w-full text-left"
                  key={address.id}
                  onClick={() => chooseAddress(address.id)}
                  type="button"
                >
                  <AddressSummary
                    active={active}
                    address={address}
                    defaultDeliveryFee={defaultDeliveryFee}
                    action={
                      active ? (
                        <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="size-4" />
                        </span>
                      ) : (
                        <span className="mt-1 shrink-0 rounded-md border px-3 py-1 text-xs font-medium">
                          Chọn
                        </span>
                      )
                    }
                  />
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
