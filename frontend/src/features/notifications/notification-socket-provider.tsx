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
import { io, type Socket } from "socket.io-client";
import { API_BASE_URL } from "@/lib/api";
import { appToast } from "@/lib/toast";
import type { NotificationItem, PaginatedNotifications } from "./api";
import {
  getMyNotificationsClient,
  markAllNotificationsReadClient,
  markNotificationReadClient,
} from "./client-api";

type NotificationContextValue = {
  items: NotificationItem[];
  isLoading: boolean;
  loadNotifications: (page?: number, limit?: number) => Promise<void>;
  markAllRead: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  meta: PaginatedNotifications["meta"];
  unread: number;
};

const NotificationSocketContext =
  createContext<NotificationContextValue | null>(null);

const defaultMeta: PaginatedNotifications["meta"] = {
  limit: 10,
  page: 1,
  total: 0,
  totalPages: 0,
};

function mergeNotification(
  items: NotificationItem[],
  notification: NotificationItem,
) {
  const existing = items.some((item) => item.id === notification.id);
  const next = existing
    ? items.map((item) => (item.id === notification.id ? notification : item))
    : [notification, ...items];

  return next.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

function countUnread(items: NotificationItem[]) {
  return items.filter((item) => !item.readAt).length;
}

export function NotificationSocketProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const userId = session?.user.id;
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);
  const [meta, setMeta] =
    useState<PaginatedNotifications["meta"]>(defaultMeta);
  const [isLoading, setIsLoading] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const currentPageRef = useRef(1);
  const currentLimitRef = useRef(10);

  const loadNotifications = useCallback(async (page = 1, limit = 10) => {
    currentPageRef.current = page;
    currentLimitRef.current = limit;
    setIsLoading(true);
    try {
      const data = await getMyNotificationsClient(page, limit);
      setItems(data.items);
      setUnread(data.unread);
      setMeta(data.meta);
    } catch (error) {
      appToast.error(
        error instanceof Error
          ? error.message
          : "Không thể tải thông báo.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status !== "authenticated" || !accessToken || !userId) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return;
    }

    void loadNotifications(currentPageRef.current, currentLimitRef.current);

    const socket = io(API_BASE_URL, {
      auth: { token: accessToken },
      reconnection: true,
      reconnectionAttempts: Infinity,
      transports: ["websocket"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      socket.emit("notification.join", { room: `user:${userId}` });
    });

    socket.io.on("reconnect", () => {
      void loadNotifications(currentPageRef.current, currentLimitRef.current);
    });

    socket.on("notification.created", (notification: NotificationItem) => {
      setItems((current) => {
        const exists = current.some((item) => item.id === notification.id);
        const next = mergeNotification(current, notification);
        if (!exists) {
          setUnread((unreadCount) => unreadCount + (notification.readAt ? 0 : 1));
        }
        return next;
      });
      setMeta((current) => ({
        ...current,
        total: current.total + 1,
        totalPages: Math.max(
          1,
          Math.ceil((current.total + 1) / current.limit),
        ),
      }));
      appToast.info(notification.title, notification.message);
    });

    socket.on("notification.updated", (notification: NotificationItem) => {
      setItems((current) => {
        const next = mergeNotification(current, notification);
        setUnread(countUnread(next));
        return next;
      });
    });

    socket.on("notification.read", (notification: NotificationItem) => {
      setItems((current) => mergeNotification(current, notification));
      setUnread((current) => Math.max(0, current - 1));
    });

    socket.on("notification.readAll", () => {
      const readAt = new Date().toISOString();
      setItems((current) =>
        current.map((item) => ({ ...item, readAt: item.readAt ?? readAt })),
      );
      setUnread(0);
    });

    socket.on("notification.deleted", (payload: { id: string }) => {
      setItems((current) => current.filter((item) => item.id !== payload.id));
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken, loadNotifications, status, userId]);

  const markRead = useCallback(async (id: string) => {
    const previousItems = items;
    const previousUnread = unread;
    const readAt = new Date().toISOString();

    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, readAt: item.readAt ?? readAt } : item,
      ),
    );
    setUnread((current) => Math.max(0, current - 1));

    try {
      await markNotificationReadClient(id);
    } catch (error) {
      setItems(previousItems);
      setUnread(previousUnread);
      appToast.error(
        error instanceof Error
          ? error.message
          : "Không thể cập nhật thông báo.",
      );
    }
  }, [items, unread]);

  const markAllRead = useCallback(async () => {
    const previousItems = items;
    const previousUnread = unread;
    const readAt = new Date().toISOString();

    setItems((current) =>
      current.map((item) => ({ ...item, readAt: item.readAt ?? readAt })),
    );
    setUnread(0);

    try {
      await markAllNotificationsReadClient();
    } catch (error) {
      setItems(previousItems);
      setUnread(previousUnread);
      appToast.error(
        error instanceof Error
          ? error.message
          : "Không thể cập nhật thông báo.",
      );
    }
  }, [items, unread]);

  const value = useMemo<NotificationContextValue>(
    () => ({
      items,
      isLoading,
      loadNotifications,
      markAllRead,
      markRead,
      meta,
      unread,
    }),
    [items, isLoading, loadNotifications, markAllRead, markRead, meta, unread],
  );

  return (
    <NotificationSocketContext.Provider value={value}>
      {children}
    </NotificationSocketContext.Provider>
  );
}

export function useNotificationSocket() {
  const context = useContext(NotificationSocketContext);
  if (!context) {
    throw new Error(
      "useNotificationSocket must be used inside NotificationSocketProvider.",
    );
  }
  return context;
}
