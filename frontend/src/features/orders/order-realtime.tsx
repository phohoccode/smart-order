"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { io, type Socket } from "socket.io-client";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { getOrderStatusLabel } from "@/constants/labels";
import { API_BASE_URL } from "@/lib/api";
import { appToast } from "@/lib/toast";
import {
  getMyOrderClient,
  getOrderClient,
  getPaginatedMyOrdersClient,
  getPaginatedOrdersClient,
} from "./client-api";
import { OrderDetail, OrderTable } from "./order-ui";
import type { Order, OrderRealtimePayload, PaginatedOrders } from "./types";

type OrderRealtimeEvent =
  | "order.created"
  | "order.updated"
  | "order.status.changed";

type OrderRealtimeMode = "admin" | "customer" | "staff";

type UseOrderRealtimeOptions = {
  onEvent?: (event: OrderRealtimePayload, eventName: OrderRealtimeEvent) => void;
  onReconnect?: () => void;
  rooms?: string[];
};

function useOrderRealtime({
  onEvent,
  onReconnect,
  rooms = [],
}: UseOrderRealtimeOptions) {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const socketRef = useRef<Socket | null>(null);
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
    if (status !== "authenticated" || !accessToken) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return;
    }

    const socket = io(`${API_BASE_URL}/orders`, {
      auth: { token: accessToken },
      reconnection: true,
      reconnectionAttempts: 10,
      transports: ["websocket"],
    });
    socketRef.current = socket;

    const joinRooms = () => {
      for (const room of roomsRef.current) {
        socket.emit("order.join", { room });
      }
    };

    const handleReconnect = () => {
      joinRooms();
      onReconnectRef.current?.();
    };

    const handleCreated = (event: OrderRealtimePayload) => {
      onEventRef.current?.(event, "order.created");
    };
    const handleUpdated = (event: OrderRealtimePayload) => {
      onEventRef.current?.(event, "order.updated");
    };
    const handleStatusChanged = (event: OrderRealtimePayload) => {
      onEventRef.current?.(event, "order.status.changed");
    };

    socket.on("connect", joinRooms);
    socket.io.on("reconnect", handleReconnect);
    socket.on("order.created", handleCreated);
    socket.on("order.updated", handleUpdated);
    socket.on("order.status.changed", handleStatusChanged);

    return () => {
      socket.off("connect", joinRooms);
      socket.io.off("reconnect", handleReconnect);
      socket.off("order.created", handleCreated);
      socket.off("order.updated", handleUpdated);
      socket.off("order.status.changed", handleStatusChanged);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken, status]);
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
      const data =
        mode === "customer"
          ? await getPaginatedMyOrdersClient({
              accessToken,
              limit: query.limit,
              page: query.page,
            })
          : await getPaginatedOrdersClient({
              accessToken,
              limit: query.limit,
              page: query.page,
              search: query.search,
              status: query.status,
            });
      if (data) setOrders(data);
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, mode, query.limit, query.page, query.search, query.status]);
  const scheduleLoadOrders = useDebouncedCallback(loadOrders);
  const rooms =
    mode === "admin"
      ? ["admin:orders"]
      : mode === "staff"
        ? ["staff:orders"]
        : [];

  useOrderRealtime({
    rooms,
    onEvent: () => {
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

  const loadOrder = useCallback(async () => {
    if (!accessToken) return;
    const data =
      mode === "customer"
        ? await getMyOrderClient({
            accessToken,
            orderId: initialOrder.id,
          })
        : await getOrderClient({
            accessToken,
            orderId: initialOrder.id,
          });
    if (data) setOrder(data);
  }, [accessToken, initialOrder.id, mode]);
  const scheduleLoadOrder = useDebouncedCallback(loadOrder);

  useOrderRealtime({
    rooms: [`order:${initialOrder.id}`],
    onEvent: (event, eventName) => {
      if (event.orderId !== initialOrder.id) return;
      setOrder((current) => ({
        ...current,
        paymentStatus: event.paymentStatus,
        status: event.status,
      }));
      scheduleLoadOrder();

      if (eventName === "order.status.changed") {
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
