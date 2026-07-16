import { normalizeNotificationLinkUrl } from './notification-link';

describe('normalizeNotificationLinkUrl', () => {
  it.each(['https://evil.example/phishing', '//evil.example/phishing', ''])(
    'falls back for unsafe link %s',
    (link) => {
      expect(normalizeNotificationLinkUrl(link)).toBe('/notifications');
    },
  );

  it('keeps a same-origin relative path', () => {
    expect(normalizeNotificationLinkUrl('/orders/order-1?tab=payment')).toBe(
      '/orders/order-1?tab=payment',
    );
  });
});
