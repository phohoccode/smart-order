import { redirect } from 'next/navigation';
import { getAuthSession } from '@/lib/auth';
import { roleHomePath } from '@/lib/routes';

export async function requireCustomerSession(callbackUrl: string) {
  const session = await getAuthSession();

  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  if (session.user.role !== 'CUSTOMER') {
    redirect(roleHomePath[session.user.role]);
  }

  return session;
}
