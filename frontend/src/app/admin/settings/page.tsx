import { Settings } from "lucide-react";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { Badge } from "@/components/ui/badge";
import { SettingsForm } from "@/features/settings/settings-form";
import { getSettings } from "@/features/settings/api";
import { getAuthSession } from "@/lib/auth";

export default async function Page() {
  const session = await getAuthSession();
  let initialSettings = undefined;
  let initialError: string | null = null;

  if (!session?.accessToken) {
    initialError =
      "Bạn cần đăng nhập bằng tài khoản quản trị để xem cài đặt.";
  } else {
    try {
      initialSettings = await getSettings(session.accessToken);
    } catch (error) {
      initialError =
        error instanceof Error
          ? error.message
          : "Không thể tải cài đặt hệ thống.";
    }
  }

  return (
    <AdminPage>
      <AdminPageHeader
        actions={<Badge variant="secondary">Quản trị hệ thống</Badge>}
        description="Quản lý thông tin cửa hàng, đơn hàng, giao hàng, thanh toán và cấu hình hệ thống."
        icon={Settings}
        title="Cài đặt"
      />
      <SettingsForm
        initialError={initialError}
        initialSettings={initialSettings}
      />
    </AdminPage>
  );
}
