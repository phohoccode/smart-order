import type { Metadata } from "next"
import { HelpCircle } from "lucide-react"

import { PublicPageShell } from "@/components/shared/public-page-shell"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getPublicSettings } from "@/features/settings/api"
import { getPublicPageMetadata } from "@/lib/public-page-metadata"

function formatCurrency(value: number) {
  return `${value.toLocaleString("vi-VN")} VND`
}

export async function generateMetadata(): Promise<Metadata> {
  return getPublicPageMetadata({
    canonical: "/faq",
    description: "Các câu hỏi thường gặp về đặt món, thanh toán, giao hàng và hỗ trợ khách hàng.",
    title: "Câu hỏi thường gặp",
  })
}

export default async function FaqPage() {
  const settings = await getPublicSettings().catch(() => null)
  const faqs = [
    {
      answer:
        "Bạn có thể xem danh sách món, thêm vào giỏ hàng, chọn địa chỉ giao hàng, áp dụng khuyến mãi và hoàn tất đặt hàng ngay trên website.",
      question: "Làm thế nào để đặt món?",
      value: "ordering",
    },
    {
      answer: `Giá trị đơn tối thiểu hiện tại là ${formatCurrency(settings?.minimumOrderValue ?? 0)}. Hệ thống sẽ kiểm tra lại điều kiện này trước khi xác nhận đơn.`,
      question: "Đơn hàng tối thiểu là bao nhiêu?",
      value: "minimum-order",
    },
    {
      answer: `Thời gian chuẩn bị mặc định của cửa hàng là ${settings?.defaultPreparationMinutes ?? 0} phút. Thời gian thực tế có thể thay đổi theo số lượng món và tình trạng vận hành.`,
      question: "Bao lâu thì đơn hàng được chuẩn bị xong?",
      value: "preparation-time",
    },
    {
      answer: settings?.deliveryEnabled
        ? `Cửa hàng đang hỗ trợ giao hàng. Phí mặc định là ${formatCurrency(settings?.defaultDeliveryFee ?? 0)} và có thể thay đổi theo từng khu vực.`
        : "Hiện tại cửa hàng đang tạm dừng giao hàng. Bạn vẫn có thể theo dõi trạng thái vận hành trên website.",
      question: "Cửa hàng có hỗ trợ giao hàng không?",
      value: "delivery",
    },
    {
      answer: settings?.customerCancelPendingEnabled
        ? "Khi đơn vẫn đang chờ xác nhận, khách hàng có thể tự huỷ đơn trong tài khoản của mình."
        : "Hiện tại khách hàng không thể tự huỷ đơn trong trạng thái chờ xác nhận. Vui lòng liên hệ cửa hàng nếu cần hỗ trợ.",
      question: "Tôi có thể tự huỷ đơn đã đặt không?",
      value: "cancel-order",
    },
    {
      answer:
        "Khi gặp lỗi thanh toán, bạn không nên thao tác lặp lại nhiều lần nếu chưa rõ trạng thái giao dịch. Hãy kiểm tra lại mã đơn hàng và liên hệ cửa hàng để được xác nhận.",
      question: "Tôi cần làm gì khi thanh toán gặp lỗi?",
      value: "payment-error",
    },
  ]

  return (
    <PublicPageShell
      description="Tập hợp các câu hỏi phổ biến để khách hàng tra cứu nhanh khi sử dụng hệ thống."
      icon={HelpCircle}
      settings={settings}
      title="Câu hỏi thường gặp"
    >
      <Accordion defaultValue={[faqs[0].value]}>
        {faqs.map((faq) => (
          <AccordionItem key={faq.value} value={faq.value}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </PublicPageShell>
  )
}
