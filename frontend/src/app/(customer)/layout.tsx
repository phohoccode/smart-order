import type { ReactNode } from 'react';
import { CustomerCartSync } from '@/components/layouts/customer-cart-sync';
import { CustomerBottomNav } from '@/components/layouts/customer-bottom-nav';
import { CustomerHeader } from '@/components/layouts/customer-header';
import { SiteFooter } from '@/components/shared/site-footer';
import { getPublicSettings } from '@/features/settings/api';
import { getSystemDisplayName } from '@/features/settings/settings-ui';
import { emptyCart, getCart } from '@/features/shop/api';
import { getCartDistinctItemCount } from '@/features/shop/cart-count';
import { getAuthSession } from '@/lib/auth';

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();
  const canUseCustomerCart = !session || session.user.role === 'CUSTOMER';
  const [cart, settings] = await Promise.all([
    canUseCustomerCart ? getCart() : Promise.resolve(emptyCart),
    getPublicSettings().catch(() => null),
  ]);
  const systemName = getSystemDisplayName(settings);
  const aiEnabled = settings?.aiRecommendationEnabled ?? true;
  const cartItemCount = getCartDistinctItemCount(cart);

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader
        aiEnabled={aiEnabled}
        initialCartItemCount={cartItemCount}
        isSignedIn={Boolean(session)}
        systemName={systemName}
      />
      <CustomerCartSync />
      <main className="pb-24 md:pb-0">{children}</main>
      <SiteFooter settings={settings} />
      <CustomerBottomNav aiEnabled={aiEnabled} initialCartItemCount={cartItemCount} />
    </div>
  );
}
