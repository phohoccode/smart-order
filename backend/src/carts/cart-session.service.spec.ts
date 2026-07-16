import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CartSessionService } from './cart-session.service';

describe('CartSessionService', () => {
  const service = new CartSessionService(
    new ConfigService({ CART_SESSION_SECRET: 'test-cart-secret' }),
  );

  it('issues a signed token and resolves it to a stable database hash', () => {
    const token = service.issueToken();

    expect(token).toMatch(/^v1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
    expect(service.verifyAndHash(token)).toMatch(/^[a-f0-9]{64}$/);
    expect(service.verifyAndHash(token)).toBe(service.verifyAndHash(token));
  });

  it('rejects a client-forged session identifier', () => {
    expect.assertions(2);

    try {
      service.verifyAndHash('v1.client-controlled.invalid');
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toEqual({
        errorCode: 'CART_SESSION_INVALID',
        message: 'Cart session is invalid or expired.',
      });
    }
  });
});
