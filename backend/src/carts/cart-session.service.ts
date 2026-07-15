import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from 'node:crypto';

const CART_SESSION_VERSION = 'v1';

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
      throw new BadRequestException('Cart session is required.');
    }

    const [version, identifier, signature, extra] = normalized.split('.');
    if (
      version !== CART_SESSION_VERSION ||
      !identifier ||
      !signature ||
      extra !== undefined
    ) {
      throw new BadRequestException('Cart session is invalid or expired.');
    }

    const expected = this.sign(identifier);
    const actualBuffer = Buffer.from(signature, 'utf8');
    const expectedBuffer = Buffer.from(expected, 'utf8');
    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      throw new BadRequestException('Cart session is invalid or expired.');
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
}
