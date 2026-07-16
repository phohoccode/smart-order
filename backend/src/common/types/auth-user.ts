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
  accessTokenExpiresAt?: string;
  accessTokenId?: string;
};

export type JwtPayload = {
  exp?: number;
  jti: string;
  sub: string;
  role: UserRole;
  permissions: string[];
};
