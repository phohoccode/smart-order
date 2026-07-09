import { PageHeader } from "@/components/shared/page-header";
import { createBannerAction } from "@/features/banners/actions";
import { BannerForm } from "@/features/banners/banner-form";

export default function NewBannerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Tạo banner hiển thị ở trang chủ."
        title="Banner mới"
      />
      <BannerForm action={createBannerAction} />
    </div>
  );
}
