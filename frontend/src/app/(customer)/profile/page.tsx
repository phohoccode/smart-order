import type { Metadata } from "next";
import Link from "next/link";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { updateMyProfileAction } from "@/features/customers/actions";
import { ChangePasswordForm } from "@/features/customers/change-password-form";
import { CustomerProfileActionForm } from "@/features/customers/customer-profile-action-form";
import { getMyProfile } from "@/features/customers/api";
import { requireCustomerSession } from "@/lib/server-route-guards";
import { MapPinned, UserRound } from "lucide-react";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata(
  "Hồ sơ",
  "Hồ sơ cá nhân yêu cầu đăng nhập.",
);

export default async function ProfilePage() {
  await requireCustomerSession("/profile");
  const customer = await getMyProfile();
  const defaultAddress = customer.addresses.find(
    (address) => address.isDefault,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Hồ sơ" }]}
      />
      <PageHeader
        icon={UserRound}
        actions={
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/profile/addresses"
          >
            <MapPinned />
            Quản lý địa chỉ
          </Link>
        }
        description="Cập nhật thông tin liên hệ và tùy chọn giao hàng."
        title="Hồ sơ"
      />
      <div className="flex flex-wrap gap-2 text-sm">
        <StatusBadge tone={customer.isVip ? "warning" : "neutral"}>
          {customer.isVip ? "VIP" : "Thường"}
        </StatusBadge>
        <StatusBadge>{customer.status}</StatusBadge>
      </div>
      <CustomerProfileActionForm
        action={updateMyProfileAction}
        customer={customer}
      />
      <ChangePasswordForm />
      <section className="rounded-lg border p-4 text-sm">
        <div className="font-medium">Địa chỉ mặc định</div>
        {defaultAddress ? (
          <div className="mt-2 space-y-1 text-muted-foreground">
            <div>
              {defaultAddress.receiverName} - {defaultAddress.phone}
            </div>
            <div>{defaultAddress.addressLine}</div>
            <div>
              {defaultAddress.deliveryZone.name} -{" "}
              {defaultAddress.deliveryZone.deliveryFee === null
                ? "Theo phí giao hàng mặc định"
                : `${Number(defaultAddress.deliveryZone.deliveryFee).toLocaleString()} VND`}
            </div>
          </div>
        ) : (
          <div className="mt-2 text-muted-foreground">
            Chưa chọn địa chỉ mặc định.
          </div>
        )}
      </section>
    </div>
  );
}
