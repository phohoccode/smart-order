import { DefaultSession } from 'next-auth';
import { UserRole } from './auth';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    user: DefaultSession['user'] & {
      id: string;
      role: UserRole;
      avatarUrl?: string | null;
      isVip: boolean;
      permissions: string[];
    };
  }

  interface User {
    id: string;
    role: UserRole;
    avatarUrl?: string | null;
    isVip: boolean;
    permissions: string[];
    accessToken: string;
    accessTokenExpiresAt: string;
    refreshToken: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: UserRole;
    avatarUrl?: string | null;
    isVip?: boolean;
    permissions?: string[];
    accessToken?: string;
    accessTokenExpiresAt?: string;
    refreshToken?: string;
    authError?: string;
  }
}
