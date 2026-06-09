import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import {
  createDeliveryZoneAction,
  deleteDeliveryZoneAction,
  updateDeliveryZoneAction,
  updateDeliveryZoneStatusAction,
} from '@/features/customers/actions';
import { getDeliveryZones } from '@/features/customers/api';
import { DeliveryZoneForm } from '@/features/customers/delivery-zone-form';

export default async function AdminDeliveryZonesPage() {
  const zones = await getDeliveryZones();

  return (
    <div className="space-y-6">
      <PageHeader description="Manage allowed delivery areas and delivery fees." title="Delivery zones" />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">New delivery zone</h2>
        <DeliveryZoneForm action={createDeliveryZoneAction} />
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Zones</h2>
        <div className="space-y-3">
          {zones.map((zone) => (
            <div className="space-y-3 rounded-lg border p-4" key={zone.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-medium">{zone.name}</div>
                  <div className="text-sm text-muted-foreground">{Number(zone.deliveryFee).toLocaleString()} VND</div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge tone={zone.isActive ? 'success' : 'neutral'}>{zone.isActive ? 'Active' : 'Inactive'}</StatusBadge>
                  <form action={updateDeliveryZoneStatusAction.bind(null, zone.id, !zone.isActive)}>
                    <Button size="sm" type="submit" variant="outline">{zone.isActive ? 'Disable' : 'Enable'}</Button>
                  </form>
                  <form action={deleteDeliveryZoneAction.bind(null, zone.id)}>
                    <Button size="sm" type="submit" variant="outline">Delete</Button>
                  </form>
                </div>
              </div>
              <DeliveryZoneForm zone={zone} action={updateDeliveryZoneAction.bind(null, zone.id)} />
            </div>
          ))}
          {!zones.length ? <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">No delivery zones found.</div> : null}
        </div>
      </section>
    </div>
  );
}