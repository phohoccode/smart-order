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
import {
  formatNotificationMessage,
  formatNotificationTitle,
} from "@/constants/labels";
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

type NotificationDeletedPayload = {
  id: string;
};

type NotificationReadAllPayload = {
  role: string;
  updated: number;
  userId: string;
};

type NotificationServerToClientEvents = {
  "notification.created": (payload: NotificationItem) => void;
  "notification.deleted": (payload: NotificationDeletedPayload) => void;
  "notification.read": (payload: NotificationItem) => void;
  "notification.readAll": (payload: NotificationReadAllPayload) => void;
  "notification.updated": (payload: NotificationItem) => void;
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

function getUnreadDelta(
  previous: NotificationItem | undefined,
  next: NotificationItem,
) {
  if (!previous) return next.readAt ? 0 : 1;
  if (!previous.readAt && next.readAt) return -1;
  if (previous.readAt && !next.readAt) return 1;
  return 0;
}

export function NotificationSocketProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);
  const [meta, setMeta] =
    useState<PaginatedNotifications["meta"]>(defaultMeta);
  const [isLoading, setIsLoading] = useState(false);
  const socketRef = useRef<Socket<NotificationServerToClientEvents> | null>(
    null,
  );
  const currentPageRef = useRef(1);
  const currentLimitRef = useRef(10);
  const knownNotificationIdsRef = useRef<Set<string>>(new Set());

  const loadNotifications = useCallback(async (page = 1, limit = 10) => {
    currentPageRef.current = page;
    currentLimitRef.current = limit;
    setIsLoading(true);
    try {
      const data = await getMyNotificationsClient(page, limit);
      setItems(data.items);
      knownNotificationIdsRef.current = new Set(
        data.items.map((item) => item.id),
      );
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
    if (status !== "authenticated" || !accessToken) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return;
    }

    void loadNotifications(currentPageRef.current, currentLimitRef.current);

    const socket: Socket<NotificationServerToClientEvents> = io(API_BASE_URL, {
      auth: { token: accessToken },
      reconnection: true,
      reconnectionAttempts: 10,
      transports: ["websocket"],
    });

    socketRef.current = socket;

    const handleReconnect = () => {
      void loadNotifications(currentPageRef.current, currentLimitRef.current);
    };

    const handleNotificationCreated = (notification: NotificationItem) => {
      const isKnown = knownNotificationIdsRef.current.has(notification.id);
      knownNotificationIdsRef.current.add(notification.id);

      setItems((current) => {
        const previous = current.find((item) => item.id === notification.id);
        const next = mergeNotification(current, notification);
        setUnread((count) =>
          Math.max(0, count + getUnreadDelta(previous, notification)),
        );
        return next;
      });

      if (!isKnown) {
        setMeta((current) => ({
          ...current,
          total: current.total + 1,
          totalPages: Math.max(
            1,
            Math.ceil((current.total + 1) / current.limit),
          ),
        }));
        appToast.info(
          formatNotificationTitle(notification.title),
          formatNotificationMessage(notification.message),
        );
      }
    };

    const handleNotificationUpdated = (notification: NotificationItem) => {
      knownNotificationIdsRef.current.add(notification.id);
      setItems((current) => {
        const previous = current.find((item) => item.id === notification.id);
        const next = mergeNotification(current, notification);
        setUnread((count) =>
          Math.max(0, count + getUnreadDelta(previous, notification)),
        );
        return next;
      });
    };

    const handleNotificationRead = (notification: NotificationItem) => {
      knownNotificationIdsRef.current.add(notification.id);
      setItems((current) => {
        const previous = current.find((item) => item.id === notification.id);
        const next = mergeNotification(current, notification);
        setUnread((count) =>
          Math.max(0, count + getUnreadDelta(previous, notification)),
        );
        return next;
      });
    };

    const handleNotificationReadAll = () => {
      const readAt = new Date().toISOString();
      setItems((current) =>
        current.map((item) => ({ ...item, readAt: item.readAt ?? readAt })),
      );
      setUnread(0);
    };

    const handleNotificationDeleted = (payload: NotificationDeletedPayload) => {
      knownNotificationIdsRef.current.delete(payload.id);
      setItems((current) => {
        const previous = current.find((item) => item.id === payload.id);
        const next = current.filter((item) => item.id !== payload.id);
        if (previous && !previous.readAt) {
          setUnread((count) => Math.max(0, count - 1));
        }
        return next;
      });
      setMeta((current) => {
        const total = Math.max(0, current.total - 1);
        return {
          ...current,
          total,
          totalPages: Math.ceil(total / current.limit),
        };
      });
    };

    socket.io.on("reconnect", handleReconnect);
    socket.on("notification.created", handleNotificationCreated);
    socket.on("notification.updated", handleNotificationUpdated);
    socket.on("notification.read", handleNotificationRead);
    socket.on("notification.readAll", handleNotificationReadAll);
    socket.on("notification.deleted", handleNotificationDeleted);

    return () => {
      socket.io.off("reconnect", handleReconnect);
      socket.off("notification.created", handleNotificationCreated);
      socket.off("notification.updated", handleNotificationUpdated);
      socket.off("notification.read", handleNotificationRead);
      socket.off("notification.readAll", handleNotificationReadAll);
      socket.off("notification.deleted", handleNotificationDeleted);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken, loadNotifications, status]);

  const markRead = useCallback(async (id: string) => {
    const previousItems = items;
    const previousUnread = unread;
    const readAt = new Date().toISOString();
    const previous = items.find((item) => item.id === id);

    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, readAt: item.readAt ?? readAt } : item,
      ),
    );
    if (previous && !previous.readAt) {
      setUnread((current) => Math.max(0, current - 1));
    }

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
