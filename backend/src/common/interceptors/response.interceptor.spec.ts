import { CallHandler, ExecutionContext } from '@nestjs/common';
import { firstValueFrom, of } from 'rxjs';
import { ResponseInterceptor } from './response.interceptor';

function executionContext(method = 'GET'): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ method, originalUrl: '/test', url: '/test' }),
    }),
  } as unknown as ExecutionContext;
}

describe('ResponseInterceptor', () => {
  const interceptor = new ResponseInterceptor<unknown>();

  it('keeps detail objects that contain an items relation intact', async () => {
    const order = {
      id: 'order-1',
      items: [{ id: 'item-1' }],
      totalAmount: 100,
    };
    const next: CallHandler = { handle: () => of(order) };

    const response = await firstValueFrom(
      interceptor.intercept(executionContext(), next),
    );

    expect(response.data).toEqual(order);
    expect(response.meta).toBeUndefined();
  });

  it('normalizes a paginated collection into data and meta', async () => {
    const next: CallHandler = {
      handle: () =>
        of({
          items: [{ id: 'product-1' }],
          meta: { page: 1, limit: 10, total: 11, totalPages: 2 },
        }),
    };

    const response = await firstValueFrom(
      interceptor.intercept(executionContext(), next),
    );

    expect(response.data).toEqual([{ id: 'product-1' }]);
    expect(response.meta).toMatchObject({
      page: 1,
      limit: 10,
      total: 11,
      totalItems: 11,
      totalPages: 2,
      hasNext: true,
      hasPrevious: false,
    });
  });
});
