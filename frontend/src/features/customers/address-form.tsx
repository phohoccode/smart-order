import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { CustomerAddress, DeliveryZone } from './types';

export function AddressForm({
  address,
  zones,
  action,
}: {
  address?: CustomerAddress;
  zones: DeliveryZone[];
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <form action={action} className="grid gap-4 rounded-lg border p-4 lg:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={address ? `receiverName-${address.id}` : 'receiverName'}>Receiver</label>
        <Input id={address ? `receiverName-${address.id}` : 'receiverName'} name="receiverName" required defaultValue={address?.receiverName ?? ''} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={address ? `phone-${address.id}` : 'phone'}>Phone</label>
        <Input id={address ? `phone-${address.id}` : 'phone'} name="phone" required defaultValue={address?.phone ?? ''} />
      </div>
      <div className="space-y-2 lg:col-span-2">
        <label className="text-sm font-medium" htmlFor={address ? `addressLine-${address.id}` : 'addressLine'}>Address</label>
        <Input id={address ? `addressLine-${address.id}` : 'addressLine'} name="addressLine" required defaultValue={address?.addressLine ?? ''} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={address ? `deliveryZoneId-${address.id}` : 'deliveryZoneId'}>Delivery zone</label>
        <select
          className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          defaultValue={address?.deliveryZoneId ?? zones[0]?.id ?? ''}
          id={address ? `deliveryZoneId-${address.id}` : 'deliveryZoneId'}
          name="deliveryZoneId"
          required
        >
          {zones.map((zone) => (
            <option key={zone.id} value={zone.id}>{zone.name} - {Number(zone.deliveryFee).toLocaleString()} VND</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={address ? `note-${address.id}` : 'note'}>Note</label>
        <Textarea id={address ? `note-${address.id}` : 'note'} name="note" defaultValue={address?.note ?? ''} />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium lg:col-span-2">
        <Checkbox name="isDefault" defaultChecked={address?.isDefault ?? false} />
        Default address
      </label>
      <div className="flex justify-end lg:col-span-2">
        <Button disabled={!zones.length} type="submit">{address ? 'Update address' : 'Add address'}</Button>
      </div>
    </form>
  );
}