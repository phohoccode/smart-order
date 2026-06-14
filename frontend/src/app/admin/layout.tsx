import type { Metadata } from "next";
import type { ReactNode } from 'react';
import { AdminHeader } from '@/components/layouts/admin-header';
import { AdminSidebar } from '@/components/layouts/admin-sidebar';
import { getPublicSettings } from '@/features/settings/api';
import { getSystemDisplayName } from '@/features/settings/settings-ui';
import { getAuthSession } from '@/lib/auth';

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata("Không gian quản trị", "Khu vực quản trị nội bộ của hệ thống.");

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const [session, settings] = await Promise.all([
    getAuthSession(),
    getPublicSettings().catch(() => null),
  ]);
  const systemName = getSystemDisplayName(settings);

  return (
    <div className="min-h-screen bg-background lg:flex lg:h-screen lg:overflow-hidden">
      <AdminSidebar systemName={systemName} />
      <div className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <AdminHeader systemName={systemName} user={session?.user ?? null} />
        <main className="px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}

