import type { Metadata } from "next"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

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
    canonical: "/contact",
    description: "Thông tin liên hệ của cửa hàng, bao gồm số điện thoại, email và địa chỉ phục vụ khách hàng.",
    title: "Liên hệ",
  })
}

export default async function ContactPage() {
  const settings = await getPublicSettings().catch(() => null)
  const systemName = getSystemDisplayName(settings)
  const contacts = [
    {
      description: settings?.storePhone?.trim() || "Chưa cập nhật số điện thoại liên hệ.",
      href: settings?.storePhone?.trim()
        ? `tel:${settings.storePhone.trim()}`
        : null,
      icon: Phone,
      title: "Số điện thoại",
    },
    {
      description: settings?.storeEmail?.trim() || "Chưa cập nhật email liên hệ.",
      href: settings?.storeEmail?.trim()
        ? `mailto:${settings.storeEmail.trim()}`
        : null,
      icon: Mail,
      title: "Email liên hệ",
    },
    {
      description: settings?.storeAddress?.trim() || "Chưa cập nhật địa chỉ cửa hàng.",
      href: null,
      icon: MapPin,
      title: "Địa chỉ cửa hàng",
    },
  ]

  return (
    <PublicPageShell
      description={`Kênh hỗ trợ chính thức của ${systemName} dành cho khách hàng và đối tác.`}
      icon={Phone}
      settings={settings}
      title="Liên hệ"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card>
          <CardHeader>
            <Badge variant="secondary">Hỗ trợ khách hàng</Badge>
            <CardTitle>Liên hệ với {systemName}</CardTitle>
            <CardDescription>
              Khi cần hỗ trợ về đơn hàng, giao hàng, thanh toán hoặc thông tin
              cửa hàng, vui lòng dùng các kênh dưới đây.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 leading-7 text-muted-foreground">
            <p>
              Cửa hàng ưu tiên phản hồi các yêu cầu liên quan đến đơn hàng đang
              xử lý, xác nhận thanh toán và khu vực giao hàng trong giờ vận hành.
            </p>
            <p>
              Nếu bạn cần chỉnh sửa thông tin giao hàng hoặc phản hồi chất lượng
              dịch vụ, nên cung cấp mã đơn hàng để việc hỗ trợ nhanh hơn.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {contacts.map((contact) => {
            const Icon = contact.icon
            const content = (
              <Card key={contact.title}>
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle>{contact.title}</CardTitle>
                  <CardDescription className="leading-6">
                    {contact.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )

            return contact.href ? (
              <Link href={contact.href} key={contact.title}>
                {content}
              </Link>
            ) : (
              content
            )
          })}
        </div>
      </div>
    </PublicPageShell>
  )
}
