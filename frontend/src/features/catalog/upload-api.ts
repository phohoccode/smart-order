import { getSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";

export function uploadProductImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return getSession().then((session) =>
    apiFetch<{ imageUrl: string }>("/uploads/product-images", {
      method: "POST",
      headers: session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : undefined,
      body: formData,
    }),
  );
}
