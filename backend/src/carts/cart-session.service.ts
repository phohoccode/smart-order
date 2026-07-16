import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from 'node:crypto';

const CART_SESSION_VERSION = 'v1';

export const CART_SESSION_ERROR_CODE = {
  INVALID: 'CART_SESSION_INVALID',
  REQUIRED: 'CART_SESSION_REQUIRED',
} as const;

@Injectable()
export class CartSessionService {
  constructor(private readonly config: ConfigService) {}

  issueToken() {
    const identifier = randomBytes(32).toString('base64url');
    const signature = this.sign(identifier);
    return `${CART_SESSION_VERSION}.${identifier}.${signature}`;
  }

  verifyAndHash(token: string | undefined) {
    const normalized = token?.trim();
    if (!normalized) {
      throw new BadRequestException({
        errorCode: CART_SESSION_ERROR_CODE.REQUIRED,
        message: 'Cart session is required.',
      });
    }

    const [version, identifier, signature, extra] = normalized.split('.');
    if (
      version !== CART_SESSION_VERSION ||
      !identifier ||
      !signature ||
      extra !== undefined
    ) {
      throw this.invalidSessionException();
    }

    const expected = this.sign(identifier);
    const actualBuffer = Buffer.from(signature, 'utf8');
    const expectedBuffer = Buffer.from(expected, 'utf8');
    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      throw this.invalidSessionException();
    }

    return createHash('sha256').update(normalized).digest('hex');
  }

  private sign(identifier: string) {
    return createHmac(
      'sha256',
      this.config.getOrThrow<string>('CART_SESSION_SECRET'),
    )
      .update(`${CART_SESSION_VERSION}.${identifier}`)
      .digest('base64url');
  }

  private invalidSessionException() {
    return new BadRequestException({
      errorCode: CART_SESSION_ERROR_CODE.INVALID,
      message: 'Cart session is invalid or expired.',
    });
  }
}
