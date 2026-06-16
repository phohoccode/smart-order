"use client";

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

function formatCurrency(value: string) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(value))} VND`;
}

function AddressSummary({
  address,
  active,
  action,
}: {
  action?: ReactNode;
  active?: boolean;
  address: CustomerAddress;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 items-start justify-between gap-3 rounded-lg border p-3 text-sm transition-colors",
        active && "border-primary bg-accent shadow-sm shadow-primary/10",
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
            {formatCurrency(address.deliveryZone.deliveryFee)}
          </span>
        </div>
      </div>
      {action}
    </div>
  );
}

export function CheckoutAddressSelector({
  addresses,
  initialAddressId,
}: {
  addresses: CustomerAddress[];
  initialAddressId?: string;
}) {
  const fallbackAddressId = addresses[0]?.id ?? "";
  const [selectedAddressId, setSelectedAddressId] = useState(
    initialAddressId ?? fallbackAddressId,
  );
  const [open, setOpen] = useState(false);
  const previewAddresses = useMemo(() => {
    const selectedAddress = addresses.find(
      (address) => address.id === selectedAddressId,
    );
    const ordered = [
      ...(selectedAddress ? [selectedAddress] : []),
      ...addresses.filter((address) => address.id !== selectedAddress?.id),
    ];

    return ordered.slice(0, 3);
  }, [addresses, selectedAddressId]);
  const hasMoreAddresses = addresses.length > previewAddresses.length;

  function chooseAddress(addressId: string) {
    setSelectedAddressId(addressId);
    setOpen(false);
  }

  return (
    <div className="space-y-3">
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
          Chọn địa chỉ khác
        </Button>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chọn địa chỉ giao hàng</DialogTitle>
            <DialogDescription>
              Chọn một địa chỉ đã lưu để tiếp tục đặt hàng.
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
            {addresses.map((address) => {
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
