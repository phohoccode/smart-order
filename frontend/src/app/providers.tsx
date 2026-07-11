"use client";

import { SessionProvider } from "next-auth/react";
import { NotificationSocketProvider } from "@/features/notifications/notification-socket-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <NotificationSocketProvider>{children}</NotificationSocketProvider>
    </SessionProvider>
  );
}
