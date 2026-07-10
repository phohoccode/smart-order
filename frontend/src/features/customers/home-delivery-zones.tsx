"use client";

import { CheckCircle2, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { DeliveryZone } from "@/services/types";

function hiddenPreviewClass(index: number) {
  if (index >= 6) return "hidden lg:flex";
  if (index >= 4) return "hidden sm:flex";
  return "flex";
}

function ZoneCard({
  className,
  zone,
}: {
  className?: string;
  zone: DeliveryZone;
}) {
  return (
    <div
      className={cn(
        "items-center gap-3 rounded-lg border bg-card p-3 shadow-sm shadow-stone-950/5",
        className,
      )}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
        <MapPin className="size-4" />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-medium">
        {zone.name}
      </span>
      <Badge className="hidden shrink-0 sm:inline-flex" variant="secondary">
        Đang hỗ trợ
      </Badge>
      <CheckCircle2 className="size-4 shrink-0 text-primary sm:hidden" />
    </div>
  );
}

function MoreZonesPanel({
  className,
  count,
  dialogZones,
}: {
  className?: string;
  count: number;
  dialogZones: DeliveryZone[];
}) {
  if (count <= 0) return null;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border bg-muted/40 p-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="text-sm text-muted-foreground">
        +{count} khu vực khác
      </div>
      <Dialog>
        <DialogTrigger render={<Button size="sm" variant="outline" />}>
          Xem thêm
        </DialogTrigger>
        <DialogContent className="max-h-[85vh] overflow-hidden sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Tất cả khu vực giao hàng</DialogTitle>
            <DialogDescription>
              Danh sách khu vực đang được cửa hàng hỗ trợ giao hàng.
            </DialogDescription>
          </DialogHeader>
          <div className="grid max-h-[60vh] gap-3 overflow-auto pr-1 sm:grid-cols-2">
            {dialogZones.map((zone) => (
              <ZoneCard className="flex" key={zone.id} zone={zone} />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function HomeDeliveryZones({
  allZones,
  previewZones,
  total,
}: {
  allZones: DeliveryZone[];
  previewZones: DeliveryZone[];
  total: number;
}) {
  const dialogZones = allZones.length ? allZones : previewZones;

  return (
    <Card>
      <CardContent className="space-y-4">
        {previewZones.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {previewZones.slice(0, 8).map((zone, index) => (
              <ZoneCard
                className={hiddenPreviewClass(index)}
                key={zone.id}
                zone={zone}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed bg-card p-4 text-center text-sm text-muted-foreground sm:p-6">
            Hiện chưa có khu vực giao hàng được hỗ trợ.
          </div>
        )}

        <MoreZonesPanel
          className="sm:hidden"
          count={total - 4}
          dialogZones={dialogZones}
        />
        <MoreZonesPanel
          className="hidden sm:flex lg:hidden"
          count={total - 6}
          dialogZones={dialogZones}
        />
        <MoreZonesPanel
          className="hidden lg:flex"
          count={total - 8}
          dialogZones={dialogZones}
        />
      </CardContent>
    </Card>
  );
}
