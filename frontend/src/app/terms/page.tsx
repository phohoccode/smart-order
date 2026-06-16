import type { Metadata } from "next"
import { FileText } from "lucide-react"

import { PolicyCard } from "@/components/shared/policy-card"
import { PublicPageShell } from "@/components/shared/public-page-shell"
import { getPublicSettings } from "@/features/settings/api"
import { getSystemDisplayName } from "@/features/settings/settings-ui"
import { getPublicPageMetadata } from "@/lib/public-page-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/terms",
    description: "Điều khoản sử dụng website đặt món và các nguyên tắc khi giao dịch trên hệ thống.",
    title: "Điều khoản sử dụng",
  })
}

export default async function TermsPage() {
  const settings = await getPublicSettings().catch(() => null)
  const systemName = getSystemDisplayName(settings)

  return (
    <PublicPageShell
      description={`Các điều khoản áp dụng khi khách hàng sử dụng dịch vụ của ${systemName}.`}
      icon={FileText}
      settings={settings}
      title="Điều khoản sử dụng"
    >
      <div className="grid gap-4">
        <PolicyCard title="1. Phạm vi áp dụng">
          Điều khoản này áp dụng cho toàn bộ hoạt động truy cập, đặt món, thanh
          toán và theo dõi đơn hàng trên website của {systemName}.
        </PolicyCard>
        <PolicyCard title="2. Trách nhiệm của khách hàng">
          Khách hàng cần cung cấp thông tin giao hàng chính xác, kiểm tra lại
          giỏ hàng, phương thức thanh toán và điều kiện áp dụng khuyến mãi trước
          khi xác nhận đơn.
        </PolicyCard>
        <PolicyCard title="3. Trách nhiệm của cửa hàng">
          Cửa hàng có trách nhiệm xử lý đơn hàng theo trạng thái vận hành thực
          tế, thông báo các thay đổi quan trọng và hỗ trợ khách hàng trong phạm
          vi dịch vụ đã công bố.
        </PolicyCard>
        <PolicyCard title="4. Giới hạn sử dụng">
          Người dùng không được lợi dụng hệ thống để gửi dữ liệu sai lệch, can
          thiệp trái phép vào quy trình thanh toán, tạo đơn giả hoặc gây ảnh
          hưởng đến hoạt động vận hành của cửa hàng.
        </PolicyCard>
        <PolicyCard title="5. Hiệu lực">
          Cửa hàng có thể cập nhật điều khoản để phù hợp với thực tế vận hành.
          Phiên bản công bố trên website là phiên bản đang có hiệu lực.
        </PolicyCard>
      </div>
    </PublicPageShell>
  )
}
