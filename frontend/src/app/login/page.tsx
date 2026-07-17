import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/login-form';
import { AuthFormSkeleton } from '@/components/shared/loading-skeletons';
import { getPublicSettings } from '@/features/settings/api';
import { getSystemDisplayName } from '@/features/settings/settings-ui';

export default async function LoginPage() {
  const settings = await getPublicSettings().catch(() => null);
  const systemName = getSystemDisplayName(settings);
  const storeDescription = settings?.storeDescription?.trim();

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--accent)_0%,var(--background)_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <Suspense fallback={<AuthFormSkeleton />}>
          <LoginForm
            storeDescription={storeDescription}
            systemName={systemName}
          />
        </Suspense>
      </div>
    </main>
  );
}
