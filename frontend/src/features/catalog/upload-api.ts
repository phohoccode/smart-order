import { getSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";

export function uploadImage(file: File, kind: "banner" | "product" = "product") {
  const formData = new FormData();
  formData.append("file", file);

  return getSession().then((session) =>
    apiFetch<{ imageUrl: string }>(`/uploads/${kind}-images`, {
      method: "POST",
      headers: session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : undefined,
      body: formData,
    }),
  );
}
