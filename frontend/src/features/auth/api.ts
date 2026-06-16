import { API_BASE_URL, createApiRequestError } from "@/lib/api";
import type { AuthUser } from "@/types/auth";

export type RegisterCustomerInput = {
  confirmPassword: string;
  email: string;
  name: string;
  password: string;
  phone: string;
};

export async function registerCustomer(data: RegisterCustomerInput) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return response.json() as Promise<AuthUser>;
}
