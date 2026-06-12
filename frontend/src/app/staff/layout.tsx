import type { ReactNode } from "react";

import { StaffHeader } from "@/components/layouts/staff-header";
import { StaffSidebar } from "@/components/layouts/staff-sidebar";
import { getAuthSession } from "@/lib/auth";

export default async function StaffLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAuthSession();
  const permissions = session?.user.permissions ?? [];

  return (
    <div className="h-screen overflow-hidden bg-background">
      <div className="lg:fixed lg:inset-y-0 lg:left-0 lg:z-30">
        <StaffSidebar permissions={permissions} />
      </div>
      <div className="flex h-screen min-w-0 flex-col lg:pl-60">
        <StaffHeader permissions={permissions} user={session?.user ?? null} />
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
