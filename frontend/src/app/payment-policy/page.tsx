import type { Metadata } from "next"
import { CreditCard } from "lucide-react"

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

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/payment-policy",
    description: "Thông tin về các phương thức thanh toán được chấp nhận và lưu ý khi giao dịch.",
    title: "Chính sách thanh toán",
  })
}

export default async function PaymentPolicyPage() {
  const settings = await getPublicSettings().catch(() => null)
  const paymentMethods = [
    { enabled: settings?.cashPaymentEnabled ?? false, label: "Tiền mặt" },
    { enabled: settings?.qrPaymentEnabled ?? false, label: "Mã QR" },
    { enabled: settings?.payosPaymentEnabled ?? false, label: "PayOS" },
  ]

  return (
    <PublicPageShell
      description="Danh sách phương thức thanh toán đang được cửa hàng chấp nhận."
      icon={CreditCard}
      settings={settings}
      title="Chính sách thanh toán"
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Phương thức hiện có</CardTitle>
            <CardDescription>
              Danh sách bên dưới phản ánh trạng thái thanh toán hiện đang bật
              trong hệ thống.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {paymentMethods.map((method) => (
              <Badge key={method.label} variant={method.enabled ? "secondary" : "outline"}>
                {method.label}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <PolicyCard title="1. Xác nhận thanh toán">
            Đơn hàng chỉ được ghi nhận là đã thanh toán khi hệ thống xác minh
            thành công trạng thái giao dịch hoặc khi cửa hàng xác nhận nhận tiền
            trực tiếp theo đúng phương thức đã chọn.
          </PolicyCard>
          <PolicyCard title="2. Nội dung chuyển khoản">
            {settings?.defaultTransferContent?.trim()
              ? `Khi thanh toán chuyển khoản hoặc quét mã QR, khách hàng nên sử dụng nội dung mặc định: ${settings.defaultTransferContent.trim()}.`
              : "Khi thanh toán chuyển khoản hoặc quét mã QR, khách hàng nên dùng đúng nội dung hướng dẫn trên màn hình thanh toán để cửa hàng đối soát nhanh hơn."}
          </PolicyCard>
          <PolicyCard title="3. Kiểm tra trước khi xác nhận đơn">
            Khách hàng cần kiểm tra lại tổng tiền, khuyến mãi áp dụng và phương
            thức thanh toán đã chọn trước khi hoàn tất đặt hàng.
          </PolicyCard>
          <PolicyCard title="4. Xử lý lỗi giao dịch">
            Nếu giao dịch gặp sự cố, khách hàng không nên thanh toán lặp lại
            nhiều lần khi chưa xác nhận trạng thái. Hãy liên hệ cửa hàng và cung
            cấp thông tin giao dịch để được hỗ trợ.
          </PolicyCard>
        </div>
      </div>
    </PublicPageShell>
  )
}
