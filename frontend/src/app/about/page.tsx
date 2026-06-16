import type { Metadata } from "next"
import { Info, Store, Truck, WalletCards } from "lucide-react"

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
import { getSystemDisplayName } from "@/features/settings/settings-ui"
import { getPublicPageMetadata } from "@/lib/public-page-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/about",
    description: "Tìm hiểu thông tin cửa hàng, định hướng vận hành và trải nghiệm đặt món tại hệ thống.",
    title: "Giới thiệu",
  })
}

export default async function AboutPage() {
  const settings = await getPublicSettings().catch(() => null)
  const systemName = getSystemDisplayName(settings)

  return (
    <PublicPageShell
      description={`Tổng quan về ${systemName}, định hướng vận hành và cách hệ thống phục vụ khách hàng.`}
      icon={Info}
      settings={settings}
      title="Giới thiệu"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <Badge variant="secondary">Về cửa hàng</Badge>
            <CardTitle>{systemName}</CardTitle>
            <CardDescription>
              {settings?.storeDescription?.trim() ||
                `${systemName} được xây dựng để khách hàng đặt món nhanh, thanh toán thuận tiện và theo dõi đơn hàng minh bạch.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Hệ thống tập trung vào trải nghiệm đặt món trực tuyến rõ ràng:
              chọn món, kiểm tra giỏ hàng, áp dụng khuyến mãi, thanh toán và
              theo dõi trạng thái đơn trong cùng một luồng.
            </p>
            <p>
              Ngoài khu vực khách hàng, nền tảng còn hỗ trợ quản trị nội bộ,
              quản lý đơn hàng, khu vực giao hàng, khuyến mãi và nhật ký thao
              tác để vận hành ổn định hơn.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                <Store className="size-5" />
              </div>
              <CardTitle>Vận hành rõ ràng</CardTitle>
              <CardDescription>
                Thông tin cửa hàng, trạng thái nhận đơn và chính sách luôn được
                hiển thị minh bạch.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                <Truck className="size-5" />
              </div>
              <CardTitle>Giao hàng theo khu vực</CardTitle>
              <CardDescription>
                Phí giao hàng và phạm vi phục vụ được cấu hình theo từng khu vực
                để khách hàng dễ theo dõi.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                <WalletCards className="size-5" />
              </div>
              <CardTitle>Thanh toán linh hoạt</CardTitle>
              <CardDescription>
                Hỗ trợ tiền mặt, mã QR và các phương thức trực tuyến theo cấu
                hình thực tế của cửa hàng.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </PublicPageShell>
  )
}
