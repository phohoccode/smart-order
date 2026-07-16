"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { appToast } from "@/lib/toast";
import {
  getPushStatusClient,
  subscribePushClient,
  unsubscribePushClient,
  type PushSubscriptionPayload,
} from "./push-api";

type PushPermission = "default" | "denied" | "granted" | "unsupported";

type NotificationPushContextValue = {
  disablePush: () => Promise<void>;
  enablePush: () => Promise<void>;
  hasCheckedStatus: boolean;
  isConfigured: boolean;
  isLoading: boolean;
  isSubscribed: boolean;
  isSupported: boolean;
  permission: PushPermission;
  refreshStatus: () => Promise<void>;
  statusError: string | null;
};

const NotificationPushContext =
  createContext<NotificationPushContextValue | null>(null);

function isPushSupported() {
  return (
    typeof window !== "undefined" &&
    "Notification" in window &&
    "serviceWorker" in navigator &&
    "PushManager" in window
  );
}

function getPermission(): PushPermission {
  if (!isPushSupported()) return "unsupported";
  return Notification.permission;
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = `${base64String}${padding}`
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let index = 0; index < rawData.length; index += 1) {
    outputArray[index] = rawData.charCodeAt(index);
  }

  return outputArray;
}

function toPayload(
  subscription: PushSubscription,
): PushSubscriptionPayload | null {
  const data = subscription.toJSON();
  const auth = data.keys?.auth;
  const p256dh = data.keys?.p256dh;
  if (!data.endpoint || !auth || !p256dh) return null;

  return {
    endpoint: data.endpoint,
    expirationTime: subscription.expirationTime,
    keys: { auth, p256dh },
  };
}

function getBrowserName() {
  const userAgent = navigator.userAgent;
  if (userAgent.includes("Edg/")) return "Edge";
  if (userAgent.includes("Firefox/")) return "Firefox";
  if (userAgent.includes("Chrome/")) return "Chrome";
  if (userAgent.includes("Safari/")) return "Safari";
  return "Browser";
}

async function getRegistration() {
  const existing = await navigator.serviceWorker.getRegistration("/");
  return existing ?? navigator.serviceWorker.register("/sw.js", { scope: "/" });
}

export function NotificationPushProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const [permission, setPermission] = useState<PushPermission>(() =>
    getPermission(),
  );
  const [isConfigured, setIsConfigured] = useState(false);
  const [hasCheckedStatus, setHasCheckedStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const previousAccessTokenRef = useRef<string | null>(null);

  const isSupported = permission !== "unsupported";

  const refreshStatus = useCallback(async () => {
    setPermission(getPermission());
    if (!isPushSupported() || !accessToken) return;

    setIsLoading(true);
    try {
      const registration = await getRegistration();
      const subscription = await registration.pushManager.getSubscription();
      const statusData = await getPushStatusClient({
        accessToken,
        endpoint: subscription?.endpoint,
      });
      const configured =
        statusData.configured ?? statusData.isConfigured ?? false;

      setHasCheckedStatus(true);
      setIsConfigured(configured);
      setIsSubscribed(Boolean(subscription && statusData.enabled));
      setPublicKey(statusData.publicKey);
      setStatusError(null);
    } catch (error) {
      setHasCheckedStatus(true);
      setIsSubscribed(false);
      setStatusError(
        error instanceof Error
          ? error.message
          : "Không thể kiểm tra cấu hình Web Push.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  const subscribeCurrentDevice = useCallback(
    async ({ prompt }: { prompt: boolean }) => {
      if (!accessToken || !isPushSupported()) return;

      setIsLoading(true);
      try {
        const registration = await getRegistration();
        const currentStatus = await getPushStatusClient({ accessToken });
        const configured =
          currentStatus.configured ?? currentStatus.isConfigured ?? false;
        setHasCheckedStatus(true);
        setIsConfigured(configured);
        setPublicKey(currentStatus.publicKey);
        setStatusError(null);

        if (!configured || !currentStatus.publicKey) {
          setIsSubscribed(false);
          return;
        }

        let nextPermission = Notification.permission;
        if (nextPermission === "default" && prompt) {
          nextPermission = await Notification.requestPermission();
          localStorage.setItem("smartorder.push.prompted", "true");
        }
        setPermission(nextPermission);

        if (nextPermission !== "granted") {
          setIsSubscribed(false);
          return;
        }

        const existing = await registration.pushManager.getSubscription();
        const subscription =
          existing ??
          (await registration.pushManager.subscribe({
            applicationServerKey: urlBase64ToUint8Array(currentStatus.publicKey),
            userVisibleOnly: true,
          }));
        const payload = toPayload(subscription);
        if (!payload) return;

        const nextStatus = await subscribePushClient({
          accessToken,
          browser: getBrowserName(),
          deviceName: navigator.platform || undefined,
          subscription: payload,
        });

        const nextConfigured =
          nextStatus.configured ?? nextStatus.isConfigured ?? false;
        setHasCheckedStatus(true);
        setIsSubscribed(nextStatus.enabled);
        setPublicKey(nextStatus.publicKey);
        setIsConfigured(nextConfigured);
      } finally {
        setIsLoading(false);
      }
    },
    [accessToken],
  );

  const enablePush = useCallback(async () => {
    try {
      await subscribeCurrentDevice({ prompt: true });
      if (Notification.permission === "granted") {
        appToast.success("Đã bật thông báo đẩy.");
      }
    } catch {
      appToast.error("Không thể bật thông báo đẩy.");
    }
  }, [subscribeCurrentDevice]);

  const disablePush = useCallback(async () => {
    if (!accessToken || !isPushSupported()) return;

    setIsLoading(true);
    try {
      const registration = await getRegistration();
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await unsubscribePushClient({
          accessToken,
          endpoint: subscription.endpoint,
        });
        await subscription.unsubscribe();
      }
      setIsSubscribed(false);
      appToast.success("Đã tắt thông báo đẩy.");
    } catch {
      appToast.error("Không thể tắt thông báo đẩy.");
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    const previousAccessToken = previousAccessTokenRef.current;
    previousAccessTokenRef.current = accessToken ?? null;

    if (
      previousAccessToken &&
      previousAccessToken !== accessToken &&
      isPushSupported()
    ) {
      void getRegistration()
        .then((registration) => registration.pushManager.getSubscription())
        .then(async (subscription) => {
          if (!subscription) return;
          await unsubscribePushClient({
            accessToken: previousAccessToken,
            endpoint: subscription.endpoint,
          }).catch(() => null);
          await subscription.unsubscribe().catch(() => null);
        });
    }

    if (status !== "authenticated" || !accessToken) {
      queueMicrotask(() => setIsSubscribed(false));
      return;
    }

    queueMicrotask(() => {
      void refreshStatus().then(() => {
        if (!isPushSupported()) return;
        const alreadyPrompted =
          localStorage.getItem("smartorder.push.prompted") === "true";
        if (Notification.permission === "granted") {
          void subscribeCurrentDevice({ prompt: false });
        } else if (Notification.permission === "default" && !alreadyPrompted) {
          void subscribeCurrentDevice({ prompt: true });
        }
      });
    });
  }, [accessToken, refreshStatus, status, subscribeCurrentDevice]);

  const value = useMemo<NotificationPushContextValue>(
    () => ({
      disablePush,
      enablePush,
      hasCheckedStatus,
      isConfigured: Boolean(isConfigured && publicKey),
      isLoading,
      isSubscribed,
      isSupported,
      permission,
      refreshStatus,
      statusError,
    }),
    [
      disablePush,
      enablePush,
      hasCheckedStatus,
      isConfigured,
      isLoading,
      isSubscribed,
      isSupported,
      permission,
      publicKey,
      refreshStatus,
      statusError,
    ],
  );

  return (
    <NotificationPushContext.Provider value={value}>
      {children}
    </NotificationPushContext.Provider>
  );
}

export function useNotificationPush() {
  const context = useContext(NotificationPushContext);
  if (!context) {
    throw new Error(
      "useNotificationPush must be used inside NotificationPushProvider.",
    );
  }
  return context;
}
