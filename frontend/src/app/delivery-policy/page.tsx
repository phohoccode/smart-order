import type { Metadata } from "next"
import { Truck } from "lucide-react"

import { PolicyCard } from "@/components/shared/policy-card"
import { PublicPageShell } from "@/components/shared/public-page-shell"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getPublicSettings } from "@/features/settings/api"
import { getPublicPageMetadata } from "@/lib/public-page-metadata"

function formatCurrency(value: number) {
  return `${value.toLocaleString("vi-VN")} VND`
}

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/delivery-policy",
    description: "Thông tin về phạm vi giao hàng, phí giao hàng và thời gian chuẩn bị đơn.",
    title: "Chính sách giao hàng",
  })
}

export default async function DeliveryPolicyPage() {
  const settings = await getPublicSettings().catch(() => null)

  return (
    <PublicPageShell
      description="Thông tin về khu vực phục vụ, phí giao hàng và cách cửa hàng xử lý đơn giao."
      icon={Truck}
      settings={settings}
      title="Chính sách giao hàng"
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <Badge variant={settings?.deliveryEnabled ? "secondary" : "outline"}>
              {settings?.deliveryEnabled ? "Đang hỗ trợ giao hàng" : "Tạm dừng giao hàng"}
            </Badge>
            <CardTitle>Tổng quan giao hàng</CardTitle>
            <CardDescription>
              Cửa hàng xử lý đơn theo khu vực giao hàng đang hoạt động và thời
              gian chuẩn bị được cấu hình trong hệ thống.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              Phí giao hàng mặc định:{" "}
              <span className="font-medium text-foreground">
                {formatCurrency(settings?.defaultDeliveryFee ?? 0)}
              </span>
            </p>
            <p>
              Miễn phí giao hàng từ:{" "}
              <span className="font-medium text-foreground">
                {formatCurrency(settings?.freeDeliveryThreshold ?? 0)}
              </span>
            </p>
            <p>
              Thời gian chuẩn bị mặc định:{" "}
              <span className="font-medium text-foreground">
                {settings?.defaultPreparationMinutes ?? 0} phút
              </span>
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <PolicyCard title="1. Khu vực áp dụng">
            Đơn giao hàng chỉ được tiếp nhận khi địa chỉ của khách hàng thuộc
            khu vực đang được cửa hàng bật trong hệ thống.
          </PolicyCard>
          <PolicyCard title="2. Phí giao hàng">
            Phí giao hàng có thể thay đổi theo cấu hình từng khu vực. Trong
            trường hợp không có thiết lập riêng, hệ thống sẽ áp dụng mức phí mặc
            định đang công bố ở trên.
          </PolicyCard>
          <PolicyCard title="3. Thời gian xử lý">
            Sau khi đơn được xác nhận, cửa hàng tiến hành chuẩn bị món và điều
            phối giao hàng. Thời gian thực tế có thể thay đổi theo khung giờ,
            số lượng món và điều kiện vận hành.
          </PolicyCard>
          <PolicyCard title="4. Lưu ý thêm">
            {settings?.deliveryNote?.trim() ||
              "Khách hàng nên kiểm tra kỹ địa chỉ, số điện thoại và trạng thái đơn hàng để việc giao nhận diễn ra thuận lợi."}
          </PolicyCard>
        </div>
      </div>
    </PublicPageShell>
  )
}
