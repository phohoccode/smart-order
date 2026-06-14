import type { Metadata } from "next";
import type { ReactNode } from "react";

import { StaffHeader } from "@/components/layouts/staff-header";
import { StaffSidebar } from "@/components/layouts/staff-sidebar";
import { getPublicSettings } from "@/features/settings/api";
import { getSystemDisplayName } from "@/features/settings/settings-ui";
import { getAuthSession } from "@/lib/auth";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata("Khu nhân viên", "Khu vực nhân viên nội bộ của hệ thống.");

export default async function StaffLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [session, settings] = await Promise.all([
    getAuthSession(),
    getPublicSettings().catch(() => null),
  ]);
  const permissions = session?.user.permissions ?? [];
  const systemName = getSystemDisplayName(settings);

  return (
    <div className="h-screen overflow-hidden bg-background">
      <div className="lg:fixed lg:inset-y-0 lg:left-0 lg:z-30">
        <StaffSidebar permissions={permissions} systemName={systemName} />
      </div>
      <div className="flex h-screen min-w-0 flex-col lg:pl-60">
        <StaffHeader
          permissions={permissions}
          systemName={systemName}
          user={session?.user ?? null}
        />
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}

