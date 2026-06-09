export type UserRole = 'ADMIN' | 'STAFF' | 'CUSTOMER';

export type AuthUser = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  role: UserRole;
  isVip: boolean;
  permissions: string[];
};

export type LoginResponse = {
  user: AuthUser;
  accessToken: string;
};