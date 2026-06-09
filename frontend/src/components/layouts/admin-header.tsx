import type { UserRole } from '@/types/auth';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { SignOutButton } from './sign-out-button';

type HeaderUser = {
  name?: string | null;
  role: UserRole;
};

export function AdminHeader({
  user,
  title = 'Admin workspace',
  description = 'System management',
}: {
  user?: HeaderUser | null;
  title?: string;
  description?: string;
}) {
  const initials = user?.name
    ?.split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <div className="flex items-center gap-3">
        {user ? <Badge variant="secondary">{user.role}</Badge> : null}
        <Avatar className="size-9">
          <AvatarFallback>{initials || 'U'}</AvatarFallback>
        </Avatar>
        <SignOutButton compact />
      </div>
    </header>
  );
}