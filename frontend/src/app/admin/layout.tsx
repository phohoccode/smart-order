import type { ReactNode } from 'react';
import { AdminHeader } from '@/components/layouts/admin-header';
import { AdminSidebar } from '@/components/layouts/admin-sidebar';
import { getAuthSession } from '@/lib/auth';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();

  return (
    <div className="min-h-screen bg-background lg:flex lg:h-screen lg:overflow-hidden">
      <AdminSidebar />
      <div className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <AdminHeader user={session?.user ?? null} />
        <main className="px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
