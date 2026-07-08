"use client";

import { QRCodeSVG } from "qrcode.react";

type PaymentQrCodeProps = {
  value: string;
};

export function PaymentQrCode({ value }: PaymentQrCodeProps) {
  return (
    <div className="flex size-60 items-center justify-center rounded-lg border bg-white p-3">
      <QRCodeSVG className="size-full" value={value} />
    </div>
  );
}
