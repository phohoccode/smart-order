import { UserRound } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function CustomersLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={2}
      description="Quản lý hồ sơ và trạng thái khách hàng."
      hasAction={false}
      icon={UserRound}
      minWidth={900}
      title="Khách hàng"
    />
  );
}
