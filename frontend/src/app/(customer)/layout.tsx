import type { ReactNode } from 'react';
import { CustomerCartSync } from '@/components/layouts/customer-cart-sync';
import { CustomerBottomNav } from '@/components/layouts/customer-bottom-nav';
import { CustomerHeader } from '@/components/layouts/customer-header';
import { SiteFooter } from '@/components/shared/site-footer';
import { getFavoriteCount } from '@/features/favorites/api';
import { getPublicSettings } from '@/features/settings/api';
import { getSystemDisplayName } from '@/features/settings/settings-ui';
import { emptyCart, getCart } from '@/features/shop/api';
import { getCartDistinctItemCount } from '@/features/shop/cart-count';
import { getAuthSession } from '@/lib/auth';

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await getAuthSession();
  const canUseCustomerCart = !session || session.user.role === 'CUSTOMER';
  const canUseCustomerFavorites = session?.user.role === 'CUSTOMER';
  const [cart, settings, favorites] = await Promise.all([
    canUseCustomerCart ? getCart() : Promise.resolve(emptyCart),
    getPublicSettings().catch(() => null),
    canUseCustomerFavorites
      ? getFavoriteCount().catch(() => ({ count: 0 }))
      : Promise.resolve({ count: 0 }),
  ]);
  const systemName = getSystemDisplayName(settings);
  const aiEnabled = settings?.aiRecommendationEnabled ?? true;
  const cartItemCount = getCartDistinctItemCount(cart);

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader
        aiEnabled={aiEnabled}
        initialCartItemCount={cartItemCount}
        initialFavoriteCount={favorites.count}
        isSignedIn={Boolean(session)}
        systemName={systemName}
      />
      <CustomerCartSync />
      <main className="pb-24 md:pb-0">{children}</main>
      <SiteFooter settings={settings} />
      <CustomerBottomNav
        aiEnabled={aiEnabled}
        initialCartItemCount={cartItemCount}
        initialFavoriteCount={favorites.count}
      />
    </div>
  );
}
