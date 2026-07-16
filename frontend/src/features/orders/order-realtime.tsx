"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import type { Socket } from "socket.io-client";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { getOrderStatusLabel } from "@/constants/labels";
import { useRealtimeSocket } from "@/features/realtime/realtime-socket-provider";
import { appToast } from "@/lib/toast";
import {
  getMyOrderClient,
  getOrderClient,
  getPaginatedMyOrdersClient,
  getPaginatedOrdersClient,
} from "./client-api";
import { OrderDetail, OrderTable } from "./order-ui";
import type { Order, OrderRealtimePayload, PaginatedOrders } from "./types";

type OrderRealtimeEvent = "order.created" | "order.updated";

type OrderRealtimeMode = "admin" | "customer" | "kitchen" | "staff";

const orderRealtimeEvents: OrderRealtimeEvent[] = [
  "order.created",
  "order.updated",
];

type UseOrderRealtimeOptions = {
  onEvent?: (event: OrderRealtimePayload, eventName: OrderRealtimeEvent) => void;
  onReconnect?: () => void;
  rooms?: string[];
};

type OrderServerToClientEvents = {
  "order.created": (payload: OrderRealtimePayload) => void;
  "order.updated": (payload: OrderRealtimePayload) => void;
};

type OrderClientToServerEvents = {
  "order.join": (payload: { room: string }) => void;
  "order.leave": (payload: { room: string }) => void;
};

function useOrderRealtime({
  onEvent,
  onReconnect,
  rooms = [],
}: UseOrderRealtimeOptions) {
  const socket = useRealtimeSocket("orders") as Socket<
    OrderServerToClientEvents,
    OrderClientToServerEvents
  > | null;
  const onEventRef = useRef(onEvent);
  const onReconnectRef = useRef(onReconnect);
  const roomsRef = useRef(rooms);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    onReconnectRef.current = onReconnect;
  }, [onReconnect]);

  useEffect(() => {
    roomsRef.current = rooms;
  }, [rooms]);

  useEffect(() => {
    if (!socket) return;

    const joinRooms = () => {
      for (const room of roomsRef.current) {
        if (room.startsWith("order:")) {
          socket.emit("order.join", { room });
        }
      }
    };

    const handleReconnect = () => {
      joinRooms();
      onReconnectRef.current?.();
    };

    const handlers = orderRealtimeEvents.map((eventName) => {
      const handler = (event: OrderRealtimePayload) => {
        onEventRef.current?.(event, eventName);
      };
      return { eventName, handler };
    });

    socket.on("connect", joinRooms);
    socket.io.on("reconnect", handleReconnect);
    handlers.forEach(({ eventName, handler }) => {
      socket.on(eventName, handler);
    });
    if (socket.connected) joinRooms();

    return () => {
      socket.off("connect", joinRooms);
      socket.io.off("reconnect", handleReconnect);
      handlers.forEach(({ eventName, handler }) => {
        socket.off(eventName, handler);
      });
      for (const room of roomsRef.current) {
        if (room.startsWith("order:")) {
          socket.emit("order.leave", { room });
        }
      }
    };
  }, [socket]);
}

function useDebouncedCallback(callback: () => void, delayMs = 150) {
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  return useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(callback, delayMs);
  }, [callback, delayMs]);
}

async function withRetry<T>(task: () => Promise<T>, retries = 2) {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) =>
          window.setTimeout(resolve, 250 * (attempt + 1)),
        );
      }
    }
  }

  throw lastError;
}

function applyOrderEventToList(
  current: PaginatedOrders,
  event: OrderRealtimePayload,
): PaginatedOrders {
  let matched = false;
  const items = current.items.map((order) => {
    if (order.id !== event.orderId) return order;
    matched = true;
    return {
      ...order,
      paymentStatus: event.paymentStatus,
      status: event.status,
    };
  });

  return matched ? { ...current, items } : current;
}

export function OrderRealtimeList({
  basePath,
  emptyText,
  initialOrders,
  limitOptions,
  mode,
  query,
  showCustomer = false,
}: {
  basePath: string;
  emptyText?: string;
  initialOrders: PaginatedOrders;
  limitOptions: number[];
  mode: OrderRealtimeMode;
  query: {
    limit: number;
    page: number;
    search?: string;
    status?: string;
  };
  showCustomer?: boolean;
}) {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;
  const [orders, setOrders] = useState(initialOrders);
  const [isLoading, setIsLoading] = useState(false);

  const loadOrders = useCallback(async () => {
    if (!accessToken) return;
    setIsLoading(true);
    try {
      const data = await withRetry(() =>
        mode === "customer"
          ? getPaginatedMyOrdersClient({
              accessToken,
              limit: query.limit,
              page: query.page,
            })
          : getPaginatedOrdersClient({
              accessToken,
              limit: query.limit,
              page: query.page,
              search: query.search,
              status: query.status,
            }),
      );
      if (data) setOrders(data);
    } catch {
      appToast.error("Không thể đồng bộ danh sách đơn hàng.");
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, mode, query.limit, query.page, query.search, query.status]);
  const scheduleLoadOrders = useDebouncedCallback(loadOrders);
  const rooms =
    mode === "admin"
      ? ["admin:orders"]
      : mode === "kitchen"
        ? ["kitchen:orders"]
        : mode === "staff"
        ? ["staff:orders"]
        : [];

  useOrderRealtime({
    rooms,
    onEvent: (event) => {
      setOrders((current) => applyOrderEventToList(current, event));
      scheduleLoadOrders();
    },
    onReconnect: loadOrders,
  });

  return (
    <>
      <OrderTable
        emptyText={emptyText}
        orders={orders.items}
        basePath={basePath}
        showCustomer={showCustomer}
      />
      {mode === "admin" ? (
        <AdminPagination
          itemLabel="đơn hàng"
          limit={orders.meta.limit}
          limitOptions={limitOptions}
          page={orders.meta.page}
          total={orders.meta.total}
          totalPages={orders.meta.totalPages}
        />
      ) : (
        <CustomerPagination
          isLoading={isLoading}
          itemLabel="đơn hàng"
          limit={orders.meta.limit}
          limitOptions={limitOptions}
          page={orders.meta.page}
          total={orders.meta.total}
          totalPages={orders.meta.totalPages}
        />
      )}
    </>
  );
}

export function OrderRealtimeDetail({
  customerCancelEnabled = true,
  initialOrder,
  mode,
  staffMode = false,
}: {
  customerCancelEnabled?: boolean;
  initialOrder: Order;
  mode: OrderRealtimeMode;
  staffMode?: boolean;
}) {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;
  const [order, setOrder] = useState(initialOrder);
  const currentStatusRef = useRef(initialOrder.status);

  const loadOrder = useCallback(async () => {
    if (!accessToken) return;
    const data = await withRetry(() =>
      mode === "customer"
        ? getMyOrderClient({
            accessToken,
            orderId: initialOrder.id,
          })
        : getOrderClient({
            accessToken,
            orderId: initialOrder.id,
          }),
    ).catch(() => {
      appToast.error("Không thể đồng bộ chi tiết đơn hàng.");
      return null;
    });
    if (data) setOrder(data);
  }, [accessToken, initialOrder.id, mode]);
  const scheduleLoadOrder = useDebouncedCallback(loadOrder);

  useOrderRealtime({
    rooms: [`order:${initialOrder.id}`],
    onEvent: (event) => {
      if (event.orderId !== initialOrder.id) return;
      const statusChanged = currentStatusRef.current !== event.status;
      currentStatusRef.current = event.status;
      setOrder((current) => ({
        ...current,
        paymentStatus: event.paymentStatus,
        status: event.status,
      }));
      scheduleLoadOrder();

      if (statusChanged) {
        appToast.info(
          `Đơn hàng đã chuyển sang ${getOrderStatusLabel(event.status)}.`,
        );
      }
    },
    onReconnect: loadOrder,
  });

  return (
    <OrderDetail
      customerCancelEnabled={customerCancelEnabled}
      onOptimisticStatusChange={(status) =>
        setOrder((current) => {
          currentStatusRef.current = status;
          return { ...current, status };
        })
      }
      order={order}
      staffMode={staffMode}
    />
  );
}

export function OrdersRealtimeSubscriber({
  rooms,
}: {
  rooms: string[];
}) {
  useOrderRealtime({ rooms });
  return null;
}
