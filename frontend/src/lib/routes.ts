import type { UserRole } from '@/types/auth';

export const roleHomePath: Record<UserRole, string> = {
  ADMIN: '/admin/dashboard',
  STAFF: '/staff/orders',
  CUSTOMER: '/products',
};