'use client';

import { LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';

export function SignOutButton({ compact = false }: { compact?: boolean }) {
  return (
    <Button
      className={compact ? 'size-9 p-0' : undefined}
      onClick={() => void signOut({ callbackUrl: '/login' })}
      type="button"
      variant="outline"
    >
      <LogOut className="size-4" />
      {compact ? <span className="sr-only">Đăng xuất</span> : <span>Đăng xuất</span>}
    </Button>
  );
}
