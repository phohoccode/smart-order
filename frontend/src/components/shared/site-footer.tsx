import Link from "next/link";
import {
  FileText,
  HelpCircle,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";

import type { PublicSystemSettings } from "@/features/settings/types";
import { getSystemDisplayName } from "@/features/settings/settings-ui";

const policyLinks = [
  { href: "/about", label: "Giới thiệu", icon: Info },
  { href: "/contact", label: "Liên hệ", icon: Phone },
  { href: "/privacy-policy", label: "Chính sách bảo mật", icon: ShieldCheck },
  { href: "/terms", label: "Điều khoản sử dụng", icon: FileText },
  { href: "/delivery-policy", label: "Chính sách giao hàng", icon: Truck },
  { href: "/payment-policy", label: "Chính sách thanh toán", icon: FileText },
  { href: "/refund-policy", label: "Chính sách đổi trả", icon: FileText },
  { href: "/faq", label: "Câu hỏi thường gặp", icon: HelpCircle },
];

export function SiteFooter({ settings }: { settings?: PublicSystemSettings | null }) {
  const systemName = getSystemDisplayName(settings);
  const contacts = [
    settings?.storePhone?.trim()
      ? {
          href: `tel:${settings.storePhone.trim()}`,
          icon: Phone,
          label: settings.storePhone.trim(),
        }
      : null,
    settings?.storeEmail?.trim()
      ? {
          href: `mailto:${settings.storeEmail.trim()}`,
          icon: Mail,
          label: settings.storeEmail.trim(),
        }
      : null,
    settings?.storeAddress?.trim()
      ? {
          href: null,
          icon: MapPin,
          label: settings.storeAddress.trim(),
        }
      : null,
  ].filter(Boolean) as Array<{
    href: string | null;
    icon: typeof Phone;
    label: string;
  }>;

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 text-sm text-muted-foreground sm:px-6 lg:grid-cols-[1.1fr_1fr_1.2fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
              <Truck className="size-4" />
            </span>
            <div>
              <div>{systemName}</div>
              <div className="text-xs font-normal text-muted-foreground">
                Hệ thống đặt món và quản lý bán hàng trực tuyến
              </div>
            </div>
          </div>
          <p className="max-w-md leading-6">
            {settings?.storeDescription?.trim() ||
              `${systemName} hỗ trợ khách hàng đặt món, thanh toán và theo dõi đơn hàng trong một luồng thống nhất.`}
          </p>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold text-foreground">
            Thông tin liên hệ
          </div>
          <div className="space-y-2">
            {contacts.length ? (
              contacts.map((contact) => {
                const Icon = contact.icon;
                const content = (
                  <>
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="min-w-0 leading-6">{contact.label}</span>
                  </>
                );

                return contact.href ? (
                  <Link
                    className="flex items-center gap-2 transition-colors hover:text-primary"
                    href={contact.href}
                    key={contact.label}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex items-start gap-2" key={contact.label}>
                    {content}
                  </div>
                );
              })
            ) : (
              <p>
                Thông tin liên hệ sẽ được cập nhật trong phần cài đặt cửa hàng.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold text-foreground">
            Chính sách và hỗ trợ
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {policyLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent hover:text-primary"
                  href={link.href}
                  key={link.href}
                >
                  <Icon className="size-4 shrink-0 text-primary" />
                  <span className="truncate">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} {systemName}. Design by{" "}
        <Link
          href="https://github.com/phohoccode"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          PhoHocCode
        </Link>
        .
      </div>
    </footer>
  );
}
