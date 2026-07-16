export function normalizeNotificationLinkUrl(value?: string | null) {
  const link = value?.trim();
  if (!link || !link.startsWith('/') || link.startsWith('//')) {
    return '/notifications';
  }

  return link;
}
