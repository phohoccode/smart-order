import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { createBannerAction } from "@/features/banners/actions";
import { BannerForm } from "@/features/banners/banner-form";

export default function NewBannerPage() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo banner hiển thị ở trang chủ."
        title="Banner mới"
      />
      <BannerForm action={createBannerAction} />
    </AdminPage>
  );
}
