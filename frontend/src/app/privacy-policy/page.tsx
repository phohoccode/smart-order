import type { Metadata } from "next"
import { ShieldCheck } from "lucide-react"

import { PolicyCard } from "@/components/shared/policy-card"
import { PublicPageShell } from "@/components/shared/public-page-shell"
import { getPublicSettings } from "@/features/settings/api"
import { getSystemDisplayName } from "@/features/settings/settings-ui"
import { getPublicPageMetadata } from "@/lib/public-page-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/privacy-policy",
    description: "Chính sách bảo mật thông tin khách hàng khi sử dụng website đặt món và quản lý đơn hàng.",
    title: "Chính sách bảo mật",
  })
}

export default async function PrivacyPolicyPage() {
  const settings = await getPublicSettings().catch(() => null)
  const systemName = getSystemDisplayName(settings)

  return (
    <PublicPageShell
      description="Cách hệ thống thu thập, sử dụng và bảo vệ dữ liệu khách hàng."
      icon={ShieldCheck}
      settings={settings}
      title="Chính sách bảo mật"
    >
      <div className="grid gap-4">
        <PolicyCard title="1. Phạm vi thu thập thông tin">
          {systemName} có thể thu thập họ tên, số điện thoại, email, địa chỉ
          giao hàng, lịch sử đơn hàng và các thông tin cần thiết để xử lý đơn,
          thanh toán và hỗ trợ khách hàng.
        </PolicyCard>
        <PolicyCard title="2. Mục đích sử dụng">
          Dữ liệu được dùng để xác nhận đơn hàng, điều phối giao hàng, gửi thông
          báo trạng thái, hỗ trợ sau bán hàng và cải thiện trải nghiệm sử dụng
          dịch vụ.
        </PolicyCard>
        <PolicyCard title="3. Bảo mật dữ liệu">
          Hệ thống áp dụng cơ chế xác thực, phân quyền và nhật ký thao tác để
          giảm rủi ro truy cập trái phép. Chỉ các bộ phận có thẩm quyền mới được
          xử lý thông tin liên quan đến đơn hàng và khách hàng.
        </PolicyCard>
        <PolicyCard title="4. Chia sẻ thông tin">
          Thông tin khách hàng không được chia sẻ cho bên thứ ba ngoài phạm vi
          cần thiết để vận hành đơn hàng, thanh toán hoặc khi có yêu cầu từ cơ
          quan có thẩm quyền theo quy định pháp luật.
        </PolicyCard>
        <PolicyCard title="5. Quyền của khách hàng">
          Khách hàng có thể yêu cầu cập nhật thông tin liên hệ, địa chỉ giao
          hàng hoặc phản hồi về việc sử dụng dữ liệu thông qua các kênh hỗ trợ
          chính thức của cửa hàng.
        </PolicyCard>
      </div>
    </PublicPageShell>
  )
}
