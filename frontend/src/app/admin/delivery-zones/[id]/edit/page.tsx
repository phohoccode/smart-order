import { notFound } from "next/navigation";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import {
  deleteDeliveryZoneAction,
  updateDeliveryZoneAction,
} from "@/features/customers/actions";
import { getDeliveryZone } from "@/features/customers/api";
import { DeliveryZoneForm } from "@/features/customers/delivery-zone-form";

export default async function EditDeliveryZonePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const zone = await getDeliveryZone(id).catch(() => null);

  if (!zone) notFound();

  return (
    <AdminPage>
      <AdminPageHeader
        description="Cập nhật phạm vi, phí giao hàng và trạng thái phục vụ."
        title="Sửa khu vực giao hàng"
      />
      <DeliveryZoneForm
        action={updateDeliveryZoneAction.bind(null, id)}
        deleteAction={deleteDeliveryZoneAction.bind(null, id)}
        zone={zone}
      />
    </AdminPage>
  );
}
