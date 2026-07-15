import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';
import { ANY_PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { PermissionsGuard } from './permissions.guard';

function context(permissions: string[]) {
  return {
    getClass: () => class TestController {},
    getHandler: () => () => undefined,
    switchToHttp: () => ({
      getRequest: () => ({
        user: { role: UserRole.STAFF, permissions },
      }),
    }),
  } as unknown as ExecutionContext;
}

describe('PermissionsGuard any-permission policy', () => {
  it.each([['orders:manage'], ['pos:use']])(
    'allows payment management with %s',
    (permission) => {
      const reflector = {
        getAllAndOverride: jest.fn((key: string) =>
          key === ANY_PERMISSIONS_KEY
            ? ['orders:manage', 'pos:use']
            : undefined,
        ),
      } as unknown as Reflector;

      expect(
        new PermissionsGuard(reflector).canActivate(context([permission])),
      ).toBe(true);
    },
  );

  it('rejects staff without either payment-related permission', () => {
    const reflector = {
      getAllAndOverride: jest.fn((key: string) =>
        key === ANY_PERMISSIONS_KEY ? ['orders:manage', 'pos:use'] : undefined,
      ),
    } as unknown as Reflector;

    expect(new PermissionsGuard(reflector).canActivate(context([]))).toBe(
      false,
    );
  });
});
