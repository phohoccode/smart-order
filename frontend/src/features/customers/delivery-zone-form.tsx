import { SubmitButton } from '@/components/shared/loading-button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { DeliveryZone } from './types';

export function DeliveryZoneForm({
  zone,
  action,
}: {
  zone?: DeliveryZone;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <form action={action} className="grid gap-4 rounded-lg border p-4 lg:grid-cols-[1fr_180px_1fr_auto]">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={zone ? `name-${zone.id}` : 'name'}>Tên</label>
        <Input id={zone ? `name-${zone.id}` : 'name'} name="name" required defaultValue={zone?.name ?? ''} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={zone ? `deliveryFee-${zone.id}` : 'deliveryFee'}>Fee</label>
        <Input id={zone ? `deliveryFee-${zone.id}` : 'deliveryFee'} min="0" name="deliveryFee" required step="1000" type="number" defaultValue={zone?.deliveryFee ?? '0'} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor={zone ? `description-${zone.id}` : 'description'}>Description</label>
        <Textarea id={zone ? `description-${zone.id}` : 'description'} name="description" defaultValue={zone?.description ?? ''} />
      </div>
      <div className="flex flex-col justify-end gap-3">
        <label className="flex items-center gap-2 text-sm font-medium">
          <Checkbox name="isActive" defaultChecked={zone?.isActive ?? true} />
          Active
        </label>
        <SubmitButton loadingText={zone ? 'Đang lưu...' : 'Đang tạo...'} type="submit">{zone ? 'Lưu' : 'Tạo'}</SubmitButton>
      </div>
    </form>
  );
}

