import { ImagePlus } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewBannerLoading() {
  return (
    <AdminFormLoading
      description="Tạo banner mới cho trang chủ."
      fields={5}
      icon={ImagePlus}
      sidebarCards={2}
      title="Banner mới"
    />
  );
}
