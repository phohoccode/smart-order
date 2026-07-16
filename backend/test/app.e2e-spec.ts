/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';
import {
  getStorageToken,
  ThrottlerGuard,
  ThrottlerStorageService,
} from '@nestjs/throttler';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { MailService } from './../src/mail/mail.service';
import { NotificationPushService } from './../src/notifications/notification-push.service';
import { PrismaService } from './../src/prisma/prisma.service';

function responseData<T = unknown>(response: { body: unknown }): T {
  const body = response.body;

  if (body && typeof body === 'object' && 'data' in body) {
    const envelope = body as {
      data: unknown;
      meta?: unknown;
      [key: string]: unknown;
    };
    if (Array.isArray(envelope.data) && envelope.meta) {
      const excludedKeys = new Set([
        'data',
        'message',
        'path',
        'success',
        'timestamp',
      ]);
      const extras = Object.fromEntries(
        Object.entries(envelope).filter(([key]) => !excludedKeys.has(key)),
      );
      return { items: envelope.data, ...extras } as T;
    }
    return envelope.data as T;
  }

  return body as T;
}

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let mail: {
    sendStaffAccountCreated: jest.Mock;
  };
  let prisma: PrismaService;
  let throttlerStorage: ThrottlerStorageService;

  beforeAll(async () => {
    mail = { sendStaffAccountCreated: jest.fn() };
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(MailService)
      .useValue({
        sendOrderCancelled: jest.fn(),
        sendOrderCompleted: jest.fn(),
        sendOrderCreated: jest.fn(),
        sendPasswordReset: jest.fn(),
        sendPaymentSuccess: jest.fn(),
        sendStaffAccountCreated: mail.sendStaffAccountCreated,
      })
      .overrideProvider(NotificationPushService)
      .useValue({
        getStatus: jest.fn(),
        sendNotification: jest.fn(),
        subscribe: jest.fn(),
        unsubscribe: jest.fn(),
      })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    throttlerStorage = moduleFixture.get(getStorageToken());
    await app.init();
    await prisma.$transaction([
      prisma.setting.upsert({
        where: { key: 'manualQrBankCode' },
        update: { value: '970422' },
        create: { key: 'manualQrBankCode', value: '970422' },
      }),
      prisma.setting.upsert({
        where: { key: 'manualQrAccountNumber' },
        update: { value: '123456789' },
        create: { key: 'manualQrAccountNumber', value: '123456789' },
      }),
      prisma.setting.upsert({
        where: { key: 'manualQrAccountName' },
        update: { value: 'SMARTORDER TEST' },
        create: { key: 'manualQrAccountName', value: 'SMARTORDER TEST' },
      }),
    ]);
  });

  beforeEach(async () => {
    throttlerStorage.onApplicationShutdown();
    throttlerStorage.storage.clear();
    await prisma.customerAddress.updateMany({
      where: {
        addressLine: { startsWith: 'E2E ' },
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(),
        isDefault: false,
        defaultKey: null,
      },
    });
  });

  it('/ (GET)', async () => {
    const response = await request(app.getHttpServer()).get('/').expect(200);

    expect(responseData(response)).toEqual({
      name: 'SmartOrder API',
      status: 'ok',
    });
  });

  it('/health (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/health')
      .expect(200);
    const body = responseData(response);

    expect(body.status).toBe('ok');
    expect(body.service).toBe('smart-order-backend');
    expect(typeof body.timestamp).toBe('string');
  });

  it('issues isolated signed guest cart sessions', async () => {
    const firstSessionResponse = await request(app.getHttpServer())
      .post('/cart/session')
      .expect(201);
    const secondSessionResponse = await request(app.getHttpServer())
      .post('/cart/session')
      .expect(201);
    const firstToken = responseData<{ token: string }>(
      firstSessionResponse,
    ).token;
    const secondToken = responseData<{ token: string }>(
      secondSessionResponse,
    ).token;

    expect(firstToken).not.toBe(secondToken);
    expect(firstToken).toMatch(/^v1\./);

    const firstCartResponse = await request(app.getHttpServer())
      .get('/cart')
      .set('x-cart-session-id', firstToken)
      .expect(200);
    const repeatedCartResponse = await request(app.getHttpServer())
      .get('/cart')
      .set('x-cart-session-id', firstToken)
      .expect(200);

    expect(responseData<{ id: string }>(repeatedCartResponse).id).toBe(
      responseData<{ id: string }>(firstCartResponse).id,
    );

    const invalidSessionResponse = await request(app.getHttpServer())
      .get('/cart')
      .set('x-cart-session-id', 'v1.client-controlled.invalid')
      .expect(400);

    expect(invalidSessionResponse.body).toMatchObject({
      errorCode: 'CART_SESSION_INVALID',
      message: 'Cart session is invalid or expired.',
      statusCode: 400,
    });
  });

  it('/auth/login and /auth/me', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const loginBody = responseData(loginResponse);

    expect(loginBody.accessToken).toEqual(expect.any(String));
    expect(loginBody.user.email).toBe('admin@example.com');
    expect(loginBody.user.role).toBe('ADMIN');

    const meResponse = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${loginBody.accessToken}`)
      .expect(200);

    const meBody = responseData(meResponse);

    expect(meBody.email).toBe('admin@example.com');
    expect(meBody.role).toBe('ADMIN');
  });

  it('records staff attendance on staff login', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'staff@example.com', password: '123456' })
      .expect(201);

    const loginBody = responseData(loginResponse);

    expect(loginBody.user.email).toBe('staff@example.com');
    expect(loginBody.user.role).toBe('STAFF');

    const attendance = await prisma.staffAttendance.findFirst({
      where: {
        staffId: loginBody.user.id,
        shiftCode: 'default',
      },
      orderBy: { createdAt: 'desc' },
    });

    expect(attendance).not.toBeNull();
    expect(attendance?.checkInAt).toBeInstanceOf(Date);
  });

  it('blocks payment confirmation when staff has no order or POS permission', async () => {
    const adminLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const suffix = randomUUID();
    const staffResponse = await request(app.getHttpServer())
      .post('/staff')
      .set(
        'Authorization',
        `Bearer ${responseData<{ accessToken: string }>(adminLogin).accessToken}`,
      )
      .send({
        name: 'E2E Restricted Staff',
        email: `restricted-${suffix}@example.com`,
        phone: `098${Date.now().toString().slice(-7)}`,
        password: 'StrongPass123!',
      })
      .expect(201);
    const staff = responseData<{ email: string }>(staffResponse);
    const staffLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: staff.email, password: 'StrongPass123!' })
      .expect(201);
    const token = responseData<{ accessToken: string }>(staffLogin).accessToken;

    await request(app.getHttpServer())
      .post('/payments/cash')
      .set('Authorization', `Bearer ${token}`)
      .send({ orderId: 'not-accessible', cashReceived: 100_000 })
      .expect(403);
    await request(app.getHttpServer())
      .patch('/payments/not-accessible/confirm-manual')
      .set('Authorization', `Bearer ${token}`)
      .expect(403);
  });

  it('supports category and product CRUD', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const loginBody = responseData(loginResponse);
    const token = loginBody.accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `E2E Category ${suffix}` })
      .expect(201);

    const category = responseData(categoryResponse);
    expect(category.slug).toContain('e2e-category');

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: `E2E Product ${suffix}`,
        price: 12000,
        stock: 5,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);

    const product = responseData(productResponse);

    expect(product.slug).toContain('e2e-product');

    const listResponse = await request(app.getHttpServer())
      .get('/products')
      .set('Authorization', `Bearer ${token}`)
      .query({ search: suffix, page: 1, limit: 5 })
      .expect(200);

    const listBody = responseData(listResponse);
    expect(listBody.items.some((item) => item.id === product.id)).toBe(true);

    await request(app.getHttpServer())
      .patch(`/products/${product.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'INACTIVE' })
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/products/${product.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/categories/${category.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });

  it('supports staff management and attendance APIs', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const staffResponse = await request(app.getHttpServer())
      .post('/staff')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Staff ${suffix}`,
        email: `e2e-staff-${suffix}@example.com`,
        phone: `09${suffix.slice(-8)}`,
        password: 'StrongPass123!',
      })
      .expect(201);

    const staff = responseData(staffResponse);
    expect(staff.email).toBe(`e2e-staff-${suffix}@example.com`);

    const permissionsResponse = await request(app.getHttpServer())
      .get('/staff/permissions')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const permissions = responseData(permissionsResponse);
    expect(permissions.length).toBeGreaterThan(0);

    await request(app.getHttpServer())
      .patch(`/staff/${staff.id}/permissions`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ permissionIds: [permissions[0].id] })
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/staff/${staff.id}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'ACTIVE' })
      .expect(200);

    const staffLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: staff.email, password: 'StrongPass123!' })
      .expect(201);

    const staffToken = responseData(staffLoginResponse).accessToken;

    await request(app.getHttpServer())
      .get('/attendances/my')
      .set('Authorization', `Bearer ${staffToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .post('/attendances/check-in')
      .set('Authorization', `Bearer ${staffToken}`)
      .expect(201);

    const checkoutResponse = await request(app.getHttpServer())
      .post('/attendances/check-out')
      .set('Authorization', `Bearer ${staffToken}`)
      .expect(201);

    expect(responseData(checkoutResponse).status).toBe('CHECKED_OUT');

    await request(app.getHttpServer())
      .get('/attendances')
      .set('Authorization', `Bearer ${adminToken}`)
      .query({ staffId: staff.id })
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/staff/${staff.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('supports customer, VIP, delivery zone, and address APIs', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Zone ${suffix}`,
        deliveryFee: 15000,
        isActive: true,
      })
      .expect(201);

    const zone = responseData(zoneResponse);
    expect(zone.isActive).toBe(true);

    const customersResponse = await request(app.getHttpServer())
      .get('/customers')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const customers = responseData(customersResponse);
    expect(customers.length).toBeGreaterThan(0);

    const customerId = customers[0].id;

    await request(app.getHttpServer())
      .patch(`/customers/${customerId}/vip`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ isVip: true })
      .expect(200);

    await request(app.getHttpServer())
      .get(`/customers/${customerId}/orders`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);

    const customerToken = responseData(customerLoginResponse).accessToken;

    await request(app.getHttpServer())
      .patch('/customers/me')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ name: 'Customer User', note: `E2E note ${suffix}` })
      .expect(200);

    const addressResponse = await request(app.getHttpServer())
      .post('/addresses')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        receiverName: 'Customer User',
        phone: '0900000000',
        addressLine: `E2E address ${suffix}`,
        deliveryZoneId: zone.id,
        isDefault: true,
      })
      .expect(201);

    const address = responseData(addressResponse);
    expect(address.isDefault).toBe(true);

    const secondAddressResponse = await request(app.getHttpServer())
      .post('/addresses')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        receiverName: 'Customer User',
        phone: '0900000000',
        addressLine: `E2E second address ${suffix}`,
        deliveryZoneId: zone.id,
        isDefault: false,
      })
      .expect(201);
    const secondAddress = responseData(secondAddressResponse);

    const defaultResponses = await Promise.all([
      request(app.getHttpServer())
        .patch(`/addresses/${address.id}/default`)
        .set('Authorization', `Bearer ${customerToken}`),
      request(app.getHttpServer())
        .patch(`/addresses/${secondAddress.id}/default`)
        .set('Authorization', `Bearer ${customerToken}`),
    ]);
    expect(defaultResponses.map((response) => response.status)).toEqual([
      200, 200,
    ]);
    expect(
      await prisma.customerAddress.count({
        where: {
          customerId: address.customerId,
          deletedAt: null,
          isDefault: true,
        },
      }),
    ).toBe(1);

    await request(app.getHttpServer())
      .get('/addresses/my')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/addresses/${address.id}`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/addresses/${secondAddress.id}`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/delivery-zones/${zone.id}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ isActive: false })
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/delivery-zones/${zone.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('supports public product listing and guest cart APIs', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Public Category ${suffix}` })
      .expect(201);

    const category = responseData(categoryResponse);

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Public Product ${suffix}`,
        price: 25000,
        stock: 8,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);

    const product = responseData(productResponse);

    const publicProductsResponse = await request(app.getHttpServer())
      .get('/public/products')
      .query({ search: suffix })
      .expect(200);

    const publicProducts = responseData(publicProductsResponse);
    expect(publicProducts.items.some((item) => item.id === product.id)).toBe(
      true,
    );

    await request(app.getHttpServer())
      .get(`/public/products/${product.slug}`)
      .expect(200);

    await request(app.getHttpServer()).get('/public/categories').expect(200);

    const sessionResponse = await request(app.getHttpServer())
      .post('/cart/session')
      .expect(201);
    const sessionId = responseData<{ token: string }>(sessionResponse).token;

    const addResponse = await request(app.getHttpServer())
      .post('/cart/items')
      .set('x-cart-session-id', sessionId)
      .send({ productId: product.id, quantity: 2 })
      .expect(201);

    const addedCart = responseData(addResponse);
    expect(addedCart.itemCount).toBe(2);
    expect(addedCart.subtotal).toBe(50000);

    const itemId = addedCart.items[0].id;

    await request(app.getHttpServer())
      .patch(`/cart/items/${itemId}`)
      .set('x-cart-session-id', sessionId)
      .send({ quantity: 3 })
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/cart/items/${itemId}`)
      .set('x-cart-session-id', sessionId)
      .expect(200);

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('x-cart-session-id', sessionId)
      .expect(200);

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = responseData(customerLoginResponse).accessToken;
    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const mergeSessionResponse = await request(app.getHttpServer())
      .post('/cart/session')
      .expect(201);
    const mergeSessionId = responseData<{ token: string }>(
      mergeSessionResponse,
    ).token;
    await request(app.getHttpServer())
      .post('/cart/items')
      .set('x-cart-session-id', mergeSessionId)
      .send({ productId: product.id, quantity: 2 })
      .expect(201);

    const mergedResponses = await Promise.all(
      Array.from({ length: 2 }, () =>
        request(app.getHttpServer())
          .get('/cart')
          .set('Authorization', `Bearer ${customerToken}`)
          .set('x-cart-session-id', mergeSessionId)
          .expect(200),
      ),
    );
    for (const response of mergedResponses) {
      const mergedCart = responseData(response);
      expect(mergedCart.itemCount).toBe(2);
      expect(mergedCart.items).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ productId: product.id, quantity: 2 }),
        ]),
      );
    }

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/products/${product.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/categories/${category.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('supports checkout order creation and order operations', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Order Category ${suffix}` })
      .expect(201);
    const category = responseData(categoryResponse);

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Order Product ${suffix}`,
        price: 30000,
        stock: 10,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const product = responseData(productResponse);

    const secondProductResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Order Product Secondary ${suffix}`,
        price: 10000,
        stock: 10,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const secondProduct = responseData(secondProductResponse);

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Order Zone ${suffix}`,
        deliveryFee: 12000,
        isActive: true,
      })
      .expect(201);
    const zone = responseData(zoneResponse);

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = responseData(customerLoginResponse).accessToken;

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const addressResponse = await request(app.getHttpServer())
      .post('/addresses')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        receiverName: 'Customer User',
        phone: '0900000000',
        addressLine: `E2E order address ${suffix}`,
        deliveryZoneId: zone.id,
        isDefault: true,
      })
      .expect(201);
    const address = responseData(addressResponse);

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 2 })
      .expect(201);

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: secondProduct.id, quantity: 1 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Idempotency-Key', randomUUID())
      .send({
        deliveryAddressId: address.id,
        paymentMethod: 'CASH',
        note: `E2E order ${suffix}`,
      })
      .expect(201);
    const order = responseData(orderResponse);
    expect(Number(order.totalAmount)).toBe(82000);

    await request(app.getHttpServer())
      .get('/orders/my')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/orders/${order.id}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'CONFIRMED', note: 'E2E confirmed' })
      .expect(200);

    await request(app.getHttpServer())
      .post(`/orders/${order.id}/items/${order.items[0].id}/cancel`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'E2E item cancel' })
      .expect(201);

    await request(app.getHttpServer())
      .post(`/orders/${order.id}/cancel`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'E2E order cancel' })
      .expect(201);
  });

  it('supports manual QR confirmation and cash payment APIs', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Payment Category ${suffix}` })
      .expect(201);
    const category = responseData(categoryResponse);

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Payment Product ${suffix}`,
        price: 20000,
        stock: 10,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const product = responseData(productResponse);

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Payment Zone ${suffix}`,
        deliveryFee: 5000,
        isActive: true,
      })
      .expect(201);
    const zone = responseData(zoneResponse);

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = responseData(customerLoginResponse).accessToken;

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const addressResponse = await request(app.getHttpServer())
      .post('/addresses')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        receiverName: 'Customer User',
        phone: '0900000000',
        addressLine: `E2E payment address ${suffix}`,
        deliveryZoneId: zone.id,
        isDefault: true,
      })
      .expect(201);
    const address = responseData(addressResponse);

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 1 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Idempotency-Key', randomUUID())
      .send({ deliveryAddressId: address.id, paymentMethod: 'QR' })
      .expect(201);
    const order = responseData(orderResponse);

    const qrResponse = await request(app.getHttpServer())
      .post(`/payments/orders/${order.id}/manual-qr`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(201);
    const qrPayment = responseData(qrResponse);
    expect(qrPayment.status).toBe('PENDING');
    expect(qrPayment.qrCode).toEqual(expect.any(String));

    await request(app.getHttpServer())
      .get(`/payments/order/${order.id}`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const confirmedQrResponse = await request(app.getHttpServer())
      .patch(`/payments/${qrPayment.id}/confirm-manual`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(responseData(confirmedQrResponse).status).toBe('PAID');

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 1 })
      .expect(201);

    const cashOrderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Idempotency-Key', randomUUID())
      .send({
        deliveryAddressId: address.id,
        paymentMethod: 'CASH',
      })
      .expect(201);
    const cashOrder = responseData(cashOrderResponse);

    const cashResponse = await request(app.getHttpServer())
      .post('/payments/cash')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        orderId: cashOrder.id,
        cashReceived: Number(cashOrder.totalAmount) + 10000,
      })
      .expect(201);
    expect(responseData(cashResponse).status).toBe('PAID');
  });

  it('supports staff POS products and order creation', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E POS Category ${suffix}` })
      .expect(201);
    const category = responseData(categoryResponse);

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E POS Product ${suffix}`,
        price: 18000,
        stock: 10,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const product = responseData(productResponse);

    const staffLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'staff@example.com', password: '123456' })
      .expect(201);
    const staffBody = responseData(staffLoginResponse);

    await request(app.getHttpServer())
      .get('/staff/pos/products')
      .set('Authorization', `Bearer ${staffBody.accessToken}`)
      .query({ search: suffix })
      .expect(200);

    const cashOrderResponse = await request(app.getHttpServer())
      .post('/staff/pos/orders')
      .set('Authorization', `Bearer ${staffBody.accessToken}`)
      .send({
        items: [{ productId: product.id, quantity: 2 }],
        orderType: 'DINE_IN',
        paymentMethod: 'CASH',
        cashReceived: 50000,
        customerName: 'Walk-in customer',
      })
      .expect(201);
    const cashOrder = responseData(cashOrderResponse);
    expect(cashOrder.staffId).toBe(staffBody.user.id);
    expect(cashOrder.paymentStatus).toBe('PAID');
    expect(Number(cashOrder.changeAmount)).toBe(14000);
    expect(cashOrder.payments[0].status).toBe('PAID');

    const qrOrderResponse = await request(app.getHttpServer())
      .post('/staff/pos/orders')
      .set('Authorization', `Bearer ${staffBody.accessToken}`)
      .send({
        items: [{ productId: product.id, quantity: 1 }],
        orderType: 'PICKUP',
        paymentMethod: 'QR',
      })
      .expect(201);
    const qrOrder = responseData(qrOrderResponse);
    expect(qrOrder.paymentStatus).toBe('PENDING');
    expect(qrOrder.payments[0].method).toBe('QR');
    expect(qrOrder.payments[0].qrCode).toEqual(expect.any(String));
  });

  it('supports promotion CRUD, apply, VIP rules, and order usage', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = responseData(adminLoginResponse).accessToken;
    const suffix = Date.now().toString();

    const startDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const endDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const promotionResponse = await request(app.getHttpServer())
      .post('/promotions')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        code: `E2E${suffix}`,
        name: `E2E Promotion ${suffix}`,
        discountType: 'FIXED_AMOUNT',
        discountValue: 10000,
        minOrderValue: 20000,
        usageLimit: 5,
        startDate,
        endDate,
        isActive: true,
        vipOnly: false,
      })
      .expect(201);
    const promotion = responseData(promotionResponse);

    await request(app.getHttpServer())
      .get('/promotions')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/promotions/${promotion.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Promotion Updated ${suffix}` })
      .expect(200);

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Promo Category ${suffix}` })
      .expect(201);
    const category = responseData(categoryResponse);

    const productResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Promo Product ${suffix}`,
        price: 30000,
        stock: 10,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const product = responseData(productResponse);

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Promo Zone ${suffix}`,
        deliveryFee: 5000,
        isActive: true,
      })
      .expect(201);
    const zone = responseData(zoneResponse);

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = responseData(customerLoginResponse).accessToken;

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const applyResponse = await request(app.getHttpServer())
      .post('/promotions/apply')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ code: promotion.code, orderAmount: 35000 })
      .expect(201);
    expect(responseData(applyResponse).discountAmount).toBe(10000);

    const addressResponse = await request(app.getHttpServer())
      .post('/addresses')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        receiverName: 'Customer User',
        phone: '0900000000',
        addressLine: `E2E promo address ${suffix}`,
        deliveryZoneId: zone.id,
        isDefault: true,
      })
      .expect(201);
    const address = responseData(addressResponse);

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 1 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Idempotency-Key', randomUUID())
      .send({
        deliveryAddressId: address.id,
        paymentMethod: 'CASH',
        promotionCode: promotion.code,
      })
      .expect(201);
    const order = responseData(orderResponse);
    expect(Number(order.discountAmount)).toBe(10000);
    expect(Number(order.totalAmount)).toBe(25000);

    const updatedPromotionResponse = await request(app.getHttpServer())
      .get(`/promotions/${promotion.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(
      responseData(updatedPromotionResponse).usedCount,
    ).toBeGreaterThanOrEqual(1);
  });

  it('supports revenue dashboard endpoints', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const token = responseData(loginResponse).accessToken;

    const summaryResponse = await request(app.getHttpServer())
      .get('/revenue/summary')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    const summary = responseData(summaryResponse);
    expect(summary.totalRevenue).toEqual(expect.any(Number));
    expect(summary.totalOrders).toEqual(expect.any(Number));
    expect(summary.completedOrders).toEqual(expect.any(Number));
    expect(summary.cancelledOrders).toEqual(expect.any(Number));
    expect(summary.paidOrders).toEqual(expect.any(Number));
    expect(summary.averageOrderValue).toEqual(expect.any(Number));

    await request(app.getHttpServer())
      .get('/revenue/daily')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(app.getHttpServer())
      .get('/revenue/weekly')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(app.getHttpServer())
      .get('/revenue/monthly')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(app.getHttpServer())
      .get('/revenue/yearly')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(app.getHttpServer())
      .get('/revenue/top-products')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(app.getHttpServer())
      .get('/revenue/order-stats')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });

  it('recommends available products and stores AI recommendation logs', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const token = responseData(loginResponse).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `E2E AI Category ${suffix}` })
      .expect(201);
    const category = responseData(categoryResponse);

    const activeProductResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: `E2E AI Light Tea ${suffix}`,
        description: 'Light tea less sweet',
        price: 45000,
        stock: 8,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const activeProduct = responseData(activeProductResponse);

    const outOfStockResponse = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: `E2E AI Out Tea ${suffix}`,
        description: 'Light tea less sweet',
        price: 30000,
        stock: 0,
        categoryId: category.id,
        status: 'ACTIVE',
      })
      .expect(201);
    const outOfStockProduct = responseData(outOfStockResponse);

    const prompt = `light tea less sweet under 50000 ${suffix}`;
    const response = await request(app.getHttpServer())
      .post('/ai/recommend-products')
      .send({ message: prompt })
      .expect(201);

    const body = responseData(response);
    expect(body.reply).toEqual(expect.any(String));
    expect(body.products.map((product) => product.id)).toContain(
      activeProduct.id,
    );
    expect(body.products.map((product) => product.id)).not.toContain(
      outOfStockProduct.id,
    );

    const log = await prisma.aiRecommendationLog.findFirst({
      where: {
        promptHash: createHash('sha256').update(prompt).digest('hex'),
      },
      orderBy: { createdAt: 'desc' },
    });
    expect(log).not.toBeNull();
    expect(log?.prompt).not.toContain(suffix);
    expect(log?.expiresAt.getTime()).toBeGreaterThan(Date.now());
  });

  it('records audit logs and email logs for Phase 15 workflows', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const token = responseData(loginResponse).accessToken;
    const suffix = Date.now().toString();

    const staffResponse = await request(app.getHttpServer())
      .post('/staff')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: `E2E Audit Staff ${suffix}`,
        email: `audit-staff-${suffix}@example.com`,
        phone: `099${suffix.slice(-7)}`,
        password: 'StrongPass123!',
      })
      .expect(201);
    const staff = responseData(staffResponse);

    const auditResponse = await request(app.getHttpServer())
      .get('/audit-logs?action=STAFF_CREATED')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    const auditBody = responseData(auditResponse);
    expect(auditBody.items.some((item) => item.entityId === staff.id)).toBe(
      true,
    );

    expect(mail.sendStaffAccountCreated).toHaveBeenCalledWith(
      staff.email,
      expect.any(String),
      'StrongPass123!',
    );
  });

  afterAll(async () => {
    await app.close();
  });
});
