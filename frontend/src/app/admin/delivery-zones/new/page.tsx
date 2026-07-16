import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { createDeliveryZoneAction } from "@/features/customers/actions";
import { DeliveryZoneForm } from "@/features/customers/delivery-zone-form";

export default function NewDeliveryZonePage() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo khu vực giao hàng mới và thiết lập phạm vi phục vụ."
        title="Khu vực giao hàng mới"
      />
      <DeliveryZoneForm
        action={createDeliveryZoneAction}
        successRedirect="/admin/delivery-zones"
      />
    </AdminPage>
  );
}
