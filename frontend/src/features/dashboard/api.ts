import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { DashboardOverview } from "./types";

export async function getDashboardOverview() {
  const session = await getAuthSession();

  return apiFetch<DashboardOverview>("/dashboard/overview", {
    headers: {
      ...(session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : {}),
    },
  });
}
