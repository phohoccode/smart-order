import { API_BASE_URL, createApiRequestError, readApiResponse } from "@/lib/api";
import type { AuthUser } from "@/types/auth";

export type RegisterCustomerInput = {
  confirmPassword: string;
  email: string;
  name: string;
  password: string;
  phone: string;
};

export type ForgotPasswordInput = {
  email: string;
};

export type ResetPasswordInput = {
  confirmPassword: string;
  password: string;
  token: string;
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

  return readApiResponse<AuthUser>(response);
}

export async function forgotPassword(data: ForgotPasswordInput) {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<{ success: boolean; message: string }>(response);
}

export async function resetPassword(data: ResetPasswordInput) {
  const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<{ success: boolean; message: string }>(response);
}
