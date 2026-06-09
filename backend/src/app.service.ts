import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      name: 'SmartOrder API',
      status: 'ok',
    };
  }

  getHealth() {
    return {
      status: 'ok',
      service: 'smart-order-backend',
      timestamp: new Date().toISOString(),
    };
  }
}
