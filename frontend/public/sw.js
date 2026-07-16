self.addEventListener("push", (event) => {
  event.waitUntil(handlePush(event));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(openNotificationUrl(event.notification.data?.url || "/"));
});

async function handlePush(event) {
  const payload = readPushPayload(event);
  const windowClients = await self.clients.matchAll({
    includeUncontrolled: true,
    type: "window",
  });
  const hasVisibleClient = windowClients.some(
    (client) => client.visibilityState === "visible",
  );

  if (hasVisibleClient) return;

  await self.registration.showNotification(payload.title, {
    badge: payload.badge,
    body: payload.body,
    data: { ...payload.data, url: payload.url },
    icon: payload.icon,
    renotify: false,
    tag: payload.tag,
  });
}

function readPushPayload(event) {
  try {
    return normalizePayload(event.data?.json());
  } catch {
    return normalizePayload(null);
  }
}

function normalizePayload(payload) {
  const value = payload && typeof payload === "object" ? payload : {};

  return {
    badge: typeof value.badge === "string" ? value.badge : "/web-app-manifest-192x192.png",
    body: typeof value.body === "string" ? value.body : "Bạn có thông báo mới.",
    data: value.data && typeof value.data === "object" ? value.data : {},
    icon: typeof value.icon === "string" ? value.icon : "/web-app-manifest-192x192.png",
    tag: typeof value.tag === "string" ? value.tag : "smartorder-notification",
    title: typeof value.title === "string" ? value.title : "SmartOrder",
    url: normalizeNavigationUrl(value.url),
  };
}

async function openNotificationUrl(url) {
  const targetUrl = new URL(normalizeNavigationUrl(url), self.location.origin).href;
  const windowClients = await self.clients.matchAll({
    includeUncontrolled: true,
    type: "window",
  });

  for (const client of windowClients) {
    if (new URL(client.url).href === targetUrl && "focus" in client) {
      return client.focus();
    }
  }

  if (self.clients.openWindow) {
    return self.clients.openWindow(targetUrl);
  }
}

function normalizeNavigationUrl(value) {
  if (typeof value !== "string") return "/notifications";

  try {
    const url = new URL(value, self.location.origin);
    if (url.origin !== self.location.origin) return "/notifications";
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/notifications";
  }
}
