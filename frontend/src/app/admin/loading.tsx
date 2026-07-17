import { AdminListLoading } from "@/components/admin/layout";

export default function AdminLoading() {
  return (
    <AdminListLoading
      columns={6}
      controls={3}
      description="Đang chuẩn bị dữ liệu quản trị."
      title="Đang tải"
    />
  );
}
