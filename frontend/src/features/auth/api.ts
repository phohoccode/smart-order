import { apiFetch } from "@/lib/api";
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

export type ChangePasswordInput = {
  confirmPassword: string;
  currentPassword: string;
  newPassword: string;
};

export async function registerCustomer(data: RegisterCustomerInput) {
  return apiFetch<AuthUser>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function forgotPassword(data: ForgotPasswordInput) {
  return apiFetch<{ success: boolean; message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function resetPassword(data: ResetPasswordInput) {
  return apiFetch<{ success: boolean; message: string }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function changePassword(data: ChangePasswordInput, token: string) {
  return apiFetch<{ success: boolean; message: string }>("/auth/change-password", {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
}
