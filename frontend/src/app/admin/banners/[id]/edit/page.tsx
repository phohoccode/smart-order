import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { updateBannerAction } from "@/features/banners/actions";
import { getBanner } from "@/features/banners/api";
import { BannerForm } from "@/features/banners/banner-form";

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const banner = await getBanner(id);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Cập nhật banner trang chủ."
        title="Sửa banner"
      />
      <BannerForm action={updateBannerAction.bind(null, id)} banner={banner} />
    </AdminPage>
  );
}
