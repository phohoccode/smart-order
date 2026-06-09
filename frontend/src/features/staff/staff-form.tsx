import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { StaffUser } from './types';

export function StaffForm({
  staff,
  action,
}: {
  staff?: StaffUser;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Staff details</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <Input id="name" name="name" required defaultValue={staff?.name ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <Input id="email" name="email" type="email" defaultValue={staff?.email ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="phone">Phone</label>
            <Input id="phone" name="phone" defaultValue={staff?.phone ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">Password</label>
            <Input
              id="password"
              minLength={6}
              name="password"
              required={!staff}
              type="password"
              placeholder={staff ? 'Leave blank to keep current password' : ''}
            />
          </div>
          <div className="flex items-center justify-end gap-2 lg:col-span-2">
            <Link className={buttonVariants({ variant: 'outline' })} href="/admin/staff">Cancel</Link>
            <Button type="submit">Save staff</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
