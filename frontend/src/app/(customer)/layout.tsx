import type { ReactNode } from 'react';
import { CustomerHeader } from '@/components/layouts/customer-header';
import { getAuthSession } from '@/lib/auth';

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader isSignedIn={Boolean(session)} />
      <main>{children}</main>
    </div>
  );
}