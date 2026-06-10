import type { ReactNode } from 'react';
import { CustomerBottomNav } from '@/components/layouts/customer-bottom-nav';
import { CustomerHeader } from '@/components/layouts/customer-header';
import { emptyCart, getCart } from '@/features/shop/api';
import { getAuthSession } from '@/lib/auth';

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();
  const canUseCustomerCart = !session || session.user.role === 'CUSTOMER';
  const cart = canUseCustomerCart ? await getCart() : emptyCart;

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader initialCartCount={cart.itemCount} isSignedIn={Boolean(session)} />
      <main className="pb-24 md:pb-0">{children}</main>
      <CustomerBottomNav initialCartCount={cart.itemCount} />
    </div>
  );
}
