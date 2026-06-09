import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Customer } from './types';

export function CustomerProfileForm({
  customer,
  action,
  submitLabel = 'Save profile',
}: {
  customer: Customer;
  action: (formData: FormData) => Promise<void>;
  submitLabel?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Profile details</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <Input id="name" name="name" required defaultValue={customer.name} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <Input id="email" name="email" type="email" defaultValue={customer.email ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="phone">Phone</label>
            <Input id="phone" name="phone" defaultValue={customer.phone ?? ''} />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className="text-sm font-medium" htmlFor="note">Note</label>
            <Textarea id="note" name="note" defaultValue={customer.customerProfile?.note ?? ''} />
          </div>
          <div className="flex justify-end lg:col-span-2">
            <Button type="submit">{submitLabel}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}