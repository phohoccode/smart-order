import { API_BASE_URL, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type {
  PaginatedStaffAttendance,
  PaginatedStaffUser,
  Permission,
  StaffAttendance,
  StaffUser,
  UserStatus,
} from './types';

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return readApiResponse<T>(response);
}

export function getStaff(status?: string) {
  const query = status ? `?status=${encodeURIComponent(status)}` : '';
  return request<StaffUser[]>(`/staff${query}`);
}

export function getPaginatedStaff({
  limit = 10,
  page = 1,
  search,
  status,
}: {
  limit?: number;
  page?: number;
  search?: string;
  status?: string;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  if (search) params.set('search', search);
  if (status) params.set('status', status);

  return request<PaginatedStaffUser>(`/staff?${params.toString()}`);
}

export function getStaffMember(id: string) {
  return request<StaffUser>(`/staff/${id}`);
}

export function getPermission() {
  return request<Permission[]>('/staff/permissions');
}

export function createStaff(data: unknown) {
  return request<StaffUser>('/staff', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateStaff(id: string, data: unknown) {
  return request<StaffUser>(`/staff/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export function deleteStaff(id: string) {
  return request<StaffUser>(`/staff/${id}`, { method: 'DELETE' });
}

export function updateStaffStatus(id: string, status: UserStatus) {
  return request<StaffUser>(`/staff/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateStaffPermission(id: string, permissionIds: string[]) {
  return request<StaffUser>(`/staff/${id}/permissions`, {
    method: 'PATCH',
    body: JSON.stringify({ permissionIds }),
  });
}

export function getAttendances(staffId?: string) {
  const query = staffId ? `?staffId=${encodeURIComponent(staffId)}` : '';
  return request<StaffAttendance[]>(`/attendances${query}`);
}

export function getPaginatedMyAttendances({
  limit = 10,
  page = 1,
}: {
  limit?: number;
  page?: number;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  return request<PaginatedStaffAttendance>(`/attendances/my?${params.toString()}`);
}

export async function getMyAttendances() {
  const data = await getPaginatedMyAttendances({ limit: 100, page: 1 });
  return data.items;
}

export function checkIn() {
  return request<StaffAttendance>('/attendances/check-in', { method: 'POST' });
}

export function checkOut() {
  return request<StaffAttendance>('/attendances/check-out', { method: 'POST' });
}

