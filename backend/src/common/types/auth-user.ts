import { UserRole } from '@prisma/client';

export type AuthUser = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  avatarUrl?: string | null;
  role: UserRole;
  isVip: boolean;
  permissions: string[];
};

export type JwtPayload = {
  sub: string;
  role: UserRole;
  permissions: string[];
};
