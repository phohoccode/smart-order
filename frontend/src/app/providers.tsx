"use client";

import { SessionProvider } from "next-auth/react";
import { NotificationPushProvider } from "@/features/notifications/notification-push-provider";
import { NotificationSocketProvider } from "@/features/notifications/notification-socket-provider";
import { RealtimeSocketProvider } from "@/features/realtime/realtime-socket-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <RealtimeSocketProvider>
        <NotificationPushProvider>
          <NotificationSocketProvider>{children}</NotificationSocketProvider>
        </NotificationPushProvider>
      </RealtimeSocketProvider>
    </SessionProvider>
  );
}
