import { CalendarClock } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function AttendancesLoading() {
  return (
    <AdminListLoading
      columns={6}
      controls={3}
      description="Theo dõi lịch sử chấm công của nhân viên."
      hasAction={false}
      icon={CalendarClock}
      title="Chấm công nhân viên"
    />
  );
}
