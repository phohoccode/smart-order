import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/login-form';
import { getPublicSettings } from '@/features/settings/api';
import { getSystemDisplayName } from '@/features/settings/settings-ui';

export default async function LoginPage() {
  const settings = await getPublicSettings().catch(() => null);
  const systemName = getSystemDisplayName(settings);
  const storeDescription = settings?.storeDescription?.trim();

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--accent)_0%,var(--background)_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <Suspense fallback={<LoginSkeleton />}>
          <LoginForm
            storeDescription={storeDescription}
            systemName={systemName}
          />
        </Suspense>
      </div>
    </main>
  );
}

function LoginSkeleton() {
  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-orange-950/10 lg:grid-cols-[1fr_480px]">
      <div className="hidden bg-accent/60 p-8 lg:block">
        <div className="h-8 w-40 animate-pulse rounded bg-muted" />
        <div className="mt-16 space-y-3">
          <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="h-8 w-32 animate-pulse rounded bg-muted" />
        <div className="h-10 animate-pulse rounded bg-muted" />
        <div className="h-10 animate-pulse rounded bg-muted" />
        <div className="h-11 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
