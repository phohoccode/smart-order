import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'node:async_hooks';

export type RequestAuditContext = {
  ipAddress?: string;
  userAgent?: string;
};

@Injectable()
export class RequestContextService {
  private readonly storage = new AsyncLocalStorage<RequestAuditContext>();

  run<T>(context: RequestAuditContext, callback: () => T): T {
    return this.storage.run(context, callback);
  }

  get() {
    return this.storage.getStore();
  }
}
