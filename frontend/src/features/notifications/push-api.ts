import { apiFetch } from "@/lib/api";

export type PushStatus = {
  configured?: boolean;
  enabled: boolean;
  isConfigured: boolean;
  publicKey: string | null;
  subscriptions?: number;
};

export type PushSubscriptionPayload = {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    auth: string;
    p256dh: string;
  };
};

function authHeaders(accessToken: string) {
  return { Authorization: `Bearer ${accessToken}` };
}

export function getPushStatusClient({
  accessToken,
  endpoint,
}: {
  accessToken: string;
  endpoint?: string;
}) {
  const query = endpoint
    ? `?endpoint=${encodeURIComponent(endpoint)}`
    : "";

  return apiFetch<PushStatus>(`/notifications/push/status${query}`, {
    headers: authHeaders(accessToken),
  });
}

export function subscribePushClient({
  accessToken,
  browser,
  deviceName,
  subscription,
}: {
  accessToken: string;
  browser?: string;
  deviceName?: string;
  subscription: PushSubscriptionPayload;
}) {
  return apiFetch<PushStatus>("/notifications/push/subscribe", {
    body: JSON.stringify({
      ...subscription,
      browser,
      deviceName,
    }),
    headers: authHeaders(accessToken),
    method: "POST",
  });
}

export function unsubscribePushClient({
  accessToken,
  endpoint,
}: {
  accessToken: string;
  endpoint: string;
}) {
  return apiFetch<{ enabled: boolean }>("/notifications/push/unsubscribe", {
    body: JSON.stringify({ endpoint }),
    headers: authHeaders(accessToken),
    method: "DELETE",
  });
}
