import { API_BASE_URL, createApiRequestError, readApiResponse } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type {
  Customer,
  CustomerAddress,
  CustomerOrder,
  DeliveryZone,
  PaginatedCustomer,
  PaginatedCustomerAddress,
  PaginatedDeliveryZone,
} from "./types";

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<T>(response);
}

export function getCustomers(vip?: string) {
  const query = vip ? `?vip=${encodeURIComponent(vip)}` : "";
  return request<Customer[]>(`/customers${query}`);
}

export function getPaginatedCustomers({
  limit = 10,
  page = 1,
  search,
  vip,
}: {
  limit?: number;
  page?: number;
  search?: string;
  vip?: string;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  if (search) params.set("search", search);
  if (vip) params.set("vip", vip);

  return request<PaginatedCustomer>(`/customers?${params.toString()}`);
}

export function getCustomer(id: string) {
  return request<Customer>(`/customers/${id}`);
}

export function getCustomerOrder(id: string) {
  return request<CustomerOrder[]>(`/customers/${id}/orders`);
}

export function updateCustomer(id: string, data: unknown) {
  return request<Customer>(`/customers/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function updateCustomerVip(id: string, isVip: boolean) {
  return request<Customer>(`/customers/${id}/vip`, {
    method: "PATCH",
    body: JSON.stringify({ isVip }),
  });
}

export function getMyProfile() {
  return request<Customer>("/customers/me");
}

export function updateMyProfile(data: unknown) {
  return request<Customer>("/customers/me", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function getDeliveryZones(active = "true") {
  const query = active ? `?active=${encodeURIComponent(active)}` : "";
  return request<DeliveryZone[]>(`/delivery-zones${query}`);
}

export function getPaginatedDeliveryZones({
  active,
  limit = 10,
  page = 1,
}: {
  active?: string;
  limit?: number;
  page?: number;
}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  if (active) params.set("active", active);

  return request<PaginatedDeliveryZone>(`/delivery-zones?${params.toString()}`);
}

export function getDeliveryZone(id: string) {
  return request<DeliveryZone>(`/delivery-zones/${id}`);
}

export function createDeliveryZone(data: unknown) {
  return request<DeliveryZone>("/delivery-zones", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateDeliveryZone(id: string, data: unknown) {
  return request<DeliveryZone>(`/delivery-zones/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function updateDeliveryZoneStatus(id: string, isActive: boolean) {
  return request<DeliveryZone>(`/delivery-zones/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ isActive }),
  });
}

export function deleteDeliveryZone(id: string) {
  return request<DeliveryZone>(`/delivery-zones/${id}`, { method: "DELETE" });
}

export function getPaginatedMyAddresses({
  limit = 5,
  page = 1,
}: {
  limit?: number;
  page?: number;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  return request<PaginatedCustomerAddress>(
    `/addresses/my?${params.toString()}`,
  );
}

export async function getMyAddresses() {
  const data = await getPaginatedMyAddresses({ limit: 50, page: 1 });
  return data.items;
}

export function createAddress(data: unknown) {
  return request<CustomerAddress>("/addresses", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateAddress(id: string, data: unknown) {
  return request<CustomerAddress>(`/addresses/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteAddress(id: string) {
  return request<CustomerAddress>(`/addresses/${id}`, { method: "DELETE" });
}

export function setDefaultAddress(id: string) {
  return request<CustomerAddress>(`/addresses/${id}/default`, {
    method: "PATCH",
  });
}
