import type { Metadata } from "next"
import { RotateCcw } from "lucide-react"

import { PolicyCard } from "@/components/shared/policy-card"
import { PublicPageShell } from "@/components/shared/public-page-shell"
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
    canonical: "/refund-policy",
    description: "Thông tin về đổi trả, huỷ đơn và nguyên tắc xử lý hoàn tiền trên hệ thống.",
    title: "Chính sách đổi trả",
  })
}

export default async function RefundPolicyPage() {
  const settings = await getPublicSettings().catch(() => null)

  return (
    <PublicPageShell
      description="Nguyên tắc xử lý huỷ đơn, đổi trả và hoàn tiền đối với các đơn hàng đã đặt."
      icon={RotateCcw}
      settings={settings}
      title="Chính sách đổi trả"
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Quy tắc huỷ đơn</CardTitle>
            <CardDescription>
              Trạng thái huỷ đơn phụ thuộc vào giai đoạn xử lý và chính sách vận
              hành hiện tại của cửa hàng.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              Khách hàng{" "}
              <span className="font-medium text-foreground">
                {settings?.customerCancelPendingEnabled ? "được phép" : "không được phép"}
              </span>{" "}
              tự huỷ đơn khi đơn vẫn đang ở trạng thái chờ xác nhận.
            </p>
            <p>
              Với các đơn đã được chuẩn bị, đang giao hoặc đã hoàn tất, yêu cầu
              đổi trả sẽ được xử lý theo tình trạng thực tế của món ăn và lịch
              sử giao dịch.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <PolicyCard title="1. Điều kiện tiếp nhận">
            Cửa hàng xem xét yêu cầu đổi trả hoặc hoàn tiền khi có sai lệch về
            món, thiếu món, lỗi thanh toán hoặc sự cố vận hành được xác minh.
          </PolicyCard>
          <PolicyCard title="2. Phạm vi hoàn tiền">
            Khoản hoàn tiền, nếu có, sẽ được xác định theo giá trị sản phẩm hoặc
            phần đơn hàng bị ảnh hưởng sau khi cửa hàng kiểm tra thông tin liên
            quan.
          </PolicyCard>
          <PolicyCard title="3. Thời gian xử lý">
            Thời gian phản hồi phụ thuộc vào phương thức thanh toán và tính chất
            sự cố. Khách hàng nên giữ lại mã đơn hàng và thông tin thanh toán để
            việc đối soát được nhanh hơn.
          </PolicyCard>
          <PolicyCard title="4. Lưu ý">
            Các quyết định hoàn tiền cần dựa trên dữ liệu đơn hàng, lịch sử
            trạng thái và xác nhận của cửa hàng. Việc gửi thông tin chính xác sẽ
            giúp xử lý nhanh hơn.
          </PolicyCard>
        </div>
      </div>
    </PublicPageShell>
  )
}
