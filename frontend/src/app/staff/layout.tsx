import type { ReactNode } from 'react';
import { AdminHeader } from '@/components/layouts/admin-header';
import { StaffSidebar } from '@/components/layouts/staff-sidebar';
import { getAuthSession } from '@/lib/auth';

export default async function StaffLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();

  return (
    <div className="min-h-screen bg-background lg:flex">
      <StaffSidebar />
      <div className="min-w-0 flex-1">
        <AdminHeader description="Vận hành cửa hàng" title="Zones nhân viên" user={session?.user ?? null} />
        <main className="px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
