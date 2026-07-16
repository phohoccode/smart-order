"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { Manager, type Socket } from "socket.io-client";
import { API_BASE_URL } from "@/lib/api";

export type RealtimeNamespace = "notifications" | "orders" | "payments";

type RealtimeSockets = Record<RealtimeNamespace, Socket>;

type RealtimeConnection = {
  manager: Manager;
  sockets: RealtimeSockets;
};

const RealtimeSocketContext = createContext<RealtimeSockets | null>(null);

function createRealtimeConnection(accessToken: string): RealtimeConnection {
  // Namespace sockets share this Manager and therefore one WebSocket transport.
  const manager = new Manager(API_BASE_URL, {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 10,
    transports: ["websocket"],
  });

  return {
    manager,
    sockets: {
      notifications: manager.socket("/", { auth: { token: accessToken } }),
      orders: manager.socket("/orders", { auth: { token: accessToken } }),
      payments: manager.socket("/payments", { auth: { token: accessToken } }),
    },
  };
}

export function RealtimeSocketProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const connection = useMemo(
    () =>
      status === "authenticated" && accessToken
        ? createRealtimeConnection(accessToken)
        : null,
    [accessToken, status],
  );

  useEffect(() => {
    if (!connection) return;

    Object.values(connection.sockets).forEach((socket) => socket.connect());

    return () => {
      Object.values(connection.sockets).forEach((socket) => socket.disconnect());
      connection.manager.removeAllListeners();
    };
  }, [connection]);

  return (
    <RealtimeSocketContext.Provider value={connection?.sockets ?? null}>
      {children}
    </RealtimeSocketContext.Provider>
  );
}

export function useRealtimeSocket(namespace: RealtimeNamespace) {
  const sockets = useContext(RealtimeSocketContext);
  return sockets?.[namespace] ?? null;
}
