import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { createHmac } from 'node:crypto';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer()).get('/').expect(200).expect({
      name: 'SmartOrder API',
      status: 'ok',
    });
  });

  it('/health (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/health')
      .expect(200);
    const body = response.body as {
      status: string;
      service: string;
      timestamp: string;
    };

    expect(body.status).toBe('ok');
    expect(body.service).toBe('smart-order-backend');
    expect(typeof body.timestamp).toBe('string');
  });

  it('/auth/login and /auth/me', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const loginBody = loginResponse.body as {
      accessToken: string;
      user: { email: string; role: string };
    };

    expect(loginBody.accessToken).toEqual(expect.any(String));
    expect(loginBody.user.email).toBe('admin@example.com');
    expect(loginBody.user.role).toBe('ADMIN');

    const meResponse = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${loginBody.accessToken}`)
      .expect(200);

    const meBody = meResponse.body as { email: string; role: string };

    expect(meBody.email).toBe('admin@example.com');
    expect(meBody.role).toBe('ADMIN');
  });

  it('records staff attendance on staff login', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'staff@example.com', password: '123456' })
      .expect(201);

    const loginBody = loginResponse.body as {
      user: { id: string; email: string; role: string };
    };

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

  it('supports category and product CRUD', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);

    const loginBody = loginResponse.body as { accessToken: string };
    const token = loginBody.accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `E2E Category ${suffix}` })
      .expect(201);

    const category = categoryResponse.body as { id: string; slug: string };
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

    const product = productResponse.body as { id: string; slug: string };
    expect(product.slug).toContain('e2e-product');

    const listResponse = await request(app.getHttpServer())
      .get('/products')
      .query({ search: suffix, page: 1, limit: 5 })
      .expect(200);

    const listBody = listResponse.body as { items: Array<{ id: string }> };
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

    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
    const suffix = Date.now().toString();

    const staffResponse = await request(app.getHttpServer())
      .post('/staff')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Staff ${suffix}`,
        email: `e2e-staff-${suffix}@example.com`,
        phone: `09${suffix.slice(-8)}`,
        password: '123456',
      })
      .expect(201);

    const staff = staffResponse.body as { id: string; email: string };
    expect(staff.email).toBe(`e2e-staff-${suffix}@example.com`);

    const permissionsResponse = await request(app.getHttpServer())
      .get('/staff/permissions')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const permissions = permissionsResponse.body as Array<{ id: string }>;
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
      .send({ identifier: staff.email, password: '123456' })
      .expect(201);

    const staffToken = (staffLoginResponse.body as { accessToken: string })
      .accessToken;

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

    expect((checkoutResponse.body as { status: string }).status).toBe(
      'CHECKED_OUT',
    );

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

    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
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

    const zone = zoneResponse.body as { id: string; isActive: boolean };
    expect(zone.isActive).toBe(true);

    const customersResponse = await request(app.getHttpServer())
      .get('/customers')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    const customers = customersResponse.body as Array<{ id: string }>;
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

    const customerToken = (
      customerLoginResponse.body as { accessToken: string }
    ).accessToken;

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

    const address = addressResponse.body as { id: string; isDefault: boolean };
    expect(address.isDefault).toBe(true);

    await request(app.getHttpServer())
      .get('/addresses/my')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/addresses/${address.id}/default`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/addresses/${address.id}`)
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

    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Public Category ${suffix}` })
      .expect(201);

    const category = categoryResponse.body as { id: string };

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

    const product = productResponse.body as { id: string; slug: string };

    const publicProductsResponse = await request(app.getHttpServer())
      .get('/public/products')
      .query({ search: suffix })
      .expect(200);

    const publicProducts = publicProductsResponse.body as {
      items: Array<{ id: string }>;
    };
    expect(publicProducts.items.some((item) => item.id === product.id)).toBe(
      true,
    );

    await request(app.getHttpServer())
      .get(`/public/products/${product.slug}`)
      .expect(200);

    await request(app.getHttpServer()).get('/public/categories').expect(200);

    const sessionId = `e2e-cart-${suffix}`;

    const addResponse = await request(app.getHttpServer())
      .post('/cart/items')
      .set('x-cart-session-id', sessionId)
      .send({ productId: product.id, quantity: 2 })
      .expect(201);

    const addedCart = addResponse.body as {
      items: Array<{ id: string; quantity: number }>;
      itemCount: number;
      subtotal: number;
    };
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
    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Order Category ${suffix}` })
      .expect(201);
    const category = categoryResponse.body as { id: string };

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
    const product = productResponse.body as { id: string };

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Order Zone ${suffix}`,
        deliveryFee: 12000,
        isActive: true,
      })
      .expect(201);
    const zone = zoneResponse.body as { id: string };

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = (
      customerLoginResponse.body as { accessToken: string }
    ).accessToken;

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
    const address = addressResponse.body as { id: string };

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 2 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        deliveryAddressId: address.id,
        paymentMethod: 'CASH',
        note: `E2E order ${suffix}`,
      })
      .expect(201);
    const order = orderResponse.body as {
      id: string;
      totalAmount: string;
      items: Array<{ id: string }>;
    };
    expect(Number(order.totalAmount)).toBe(72000);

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

  it('supports QR, webhook, and cash payment APIs', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E Payment Category ${suffix}` })
      .expect(201);
    const category = categoryResponse.body as { id: string };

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
    const product = productResponse.body as { id: string };

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Payment Zone ${suffix}`,
        deliveryFee: 5000,
        isActive: true,
      })
      .expect(201);
    const zone = zoneResponse.body as { id: string };

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = (
      customerLoginResponse.body as { accessToken: string }
    ).accessToken;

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
    const address = addressResponse.body as { id: string };

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 1 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ deliveryAddressId: address.id, paymentMethod: 'QR' })
      .expect(201);
    const order = orderResponse.body as { id: string; totalAmount: string };

    const qrResponse = await request(app.getHttpServer())
      .post('/payments/create-qr')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ orderId: order.id })
      .expect(201);
    const qrPayment = qrResponse.body as {
      providerRef: string;
      status: string;
      qrCodeUrl: string;
    };
    expect(qrPayment.status).toBe('PENDING');
    expect(qrPayment.qrCodeUrl).toEqual(expect.any(String));

    await request(app.getHttpServer())
      .get(`/payments/order/${order.id}`)
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const cashResponse = await request(app.getHttpServer())
      .post('/payments/cash')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        orderId: order.id,
        cashReceived: Number(order.totalAmount) + 10000,
      })
      .expect(201);
    expect((cashResponse.body as { status: string }).status).toBe('PAID');

    const transactionId = `txn-${suffix}`;
    const webhookAmount = Number(order.totalAmount);
    const checksumPayload = `${qrPayment.providerRef}|${transactionId}|PAID|${webhookAmount}`;
    const checksum = createHmac('sha256', process.env.PAYOS_CHECKSUM_KEY ?? '')
      .update(checksumPayload)
      .digest('hex');

    const webhookResponse = await request(app.getHttpServer())
      .post('/payments/payos/webhook')
      .send({
        providerRef: qrPayment.providerRef,
        transactionId,
        status: 'PAID',
        amount: webhookAmount,
        checksum,
      })
      .expect(201);
    expect((webhookResponse.body as { status: string }).status).toBe('PAID');
  });

  it('supports staff POS products and order creation', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: `E2E POS Category ${suffix}` })
      .expect(201);
    const category = categoryResponse.body as { id: string };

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
    const product = productResponse.body as { id: string };

    const staffLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'staff@example.com', password: '123456' })
      .expect(201);
    const staffBody = staffLoginResponse.body as {
      accessToken: string;
      user: { id: string };
    };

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
    const cashOrder = cashOrderResponse.body as {
      staffId: string;
      paymentStatus: string;
      cashReceived: string;
      changeAmount: string;
      payments: Array<{ method: string; status: string }>;
    };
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
    const qrOrder = qrOrderResponse.body as {
      paymentStatus: string;
      payments: Array<{ method: string; status: string; qrCodeUrl: string }>;
    };
    expect(qrOrder.paymentStatus).toBe('PENDING');
    expect(qrOrder.payments[0].method).toBe('QR');
    expect(qrOrder.payments[0].qrCodeUrl).toEqual(expect.any(String));
  });

  it('supports promotion CRUD, apply, VIP rules, and order usage', async () => {
    const adminLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const adminToken = (adminLoginResponse.body as { accessToken: string })
      .accessToken;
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
    const promotion = promotionResponse.body as { id: string; code: string };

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
    const category = categoryResponse.body as { id: string };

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
    const product = productResponse.body as { id: string };

    const zoneResponse = await request(app.getHttpServer())
      .post('/delivery-zones')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `E2E Promo Zone ${suffix}`,
        deliveryFee: 5000,
        isActive: true,
      })
      .expect(201);
    const zone = zoneResponse.body as { id: string };

    const customerLoginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'customer@example.com', password: '123456' })
      .expect(201);
    const customerToken = (
      customerLoginResponse.body as { accessToken: string }
    ).accessToken;

    await request(app.getHttpServer())
      .delete('/cart/clear')
      .set('Authorization', `Bearer ${customerToken}`)
      .expect(200);

    const applyResponse = await request(app.getHttpServer())
      .post('/promotions/apply')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ code: promotion.code, orderAmount: 35000 })
      .expect(201);
    expect(
      (applyResponse.body as { discountAmount: number }).discountAmount,
    ).toBe(10000);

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
    const address = addressResponse.body as { id: string };

    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ productId: product.id, quantity: 1 })
      .expect(201);

    const orderResponse = await request(app.getHttpServer())
      .post('/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        deliveryAddressId: address.id,
        paymentMethod: 'CASH',
        promotionCode: promotion.code,
      })
      .expect(201);
    const order = orderResponse.body as {
      discountAmount: string;
      totalAmount: string;
    };
    expect(Number(order.discountAmount)).toBe(10000);
    expect(Number(order.totalAmount)).toBe(25000);

    const updatedPromotionResponse = await request(app.getHttpServer())
      .get(`/promotions/${promotion.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    expect(
      (updatedPromotionResponse.body as { usedCount: number }).usedCount,
    ).toBeGreaterThanOrEqual(1);
  });

  it('supports revenue dashboard endpoints', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const token = (loginResponse.body as { accessToken: string }).accessToken;

    const summaryResponse = await request(app.getHttpServer())
      .get('/revenue/summary')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    const summary = summaryResponse.body as {
      totalRevenue: number;
      totalOrders: number;
      completedOrders: number;
      cancelledOrders: number;
      paidOrders: number;
      averageOrderValue: number;
    };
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
    const token = (loginResponse.body as { accessToken: string }).accessToken;
    const suffix = Date.now().toString();

    const categoryResponse = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `E2E AI Category ${suffix}` })
      .expect(201);
    const category = categoryResponse.body as { id: string };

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
    const activeProduct = activeProductResponse.body as { id: string };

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
    const outOfStockProduct = outOfStockResponse.body as { id: string };

    const response = await request(app.getHttpServer())
      .post('/ai/recommend-products')
      .send({ message: `light tea less sweet under 50000 ${suffix}` })
      .expect(201);

    const body = response.body as {
      reply: string;
      products: Array<{ id: string; name: string; price: number }>;
    };
    expect(body.reply).toEqual(expect.any(String));
    expect(body.products.map((product) => product.id)).toContain(
      activeProduct.id,
    );
    expect(body.products.map((product) => product.id)).not.toContain(
      outOfStockProduct.id,
    );

    const log = await prisma.aiRecommendationLog.findFirst({
      where: { prompt: { contains: suffix } },
      orderBy: { createdAt: 'desc' },
    });
    expect(log).not.toBeNull();
  });

  it('records audit logs and email logs for Phase 15 workflows', async () => {
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'admin@example.com', password: '123456' })
      .expect(201);
    const token = (loginResponse.body as { accessToken: string }).accessToken;
    const suffix = Date.now().toString();

    const staffResponse = await request(app.getHttpServer())
      .post('/staff')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: `E2E Audit Staff ${suffix}`,
        email: `audit-staff-${suffix}@example.com`,
        phone: `099${suffix.slice(-7)}`,
        password: '123456',
      })
      .expect(201);
    const staff = staffResponse.body as { id: string; email: string };

    const auditResponse = await request(app.getHttpServer())
      .get('/audit-logs?action=STAFF_CREATED')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    const auditBody = auditResponse.body as {
      items: Array<{ entityId: string; action: string }>;
    };
    expect(auditBody.items.some((item) => item.entityId === staff.id)).toBe(
      true,
    );

    const emailLog = await prisma.emailLog.findFirst({
      where: { to: staff.email, subject: { contains: 'staff account' } },
      orderBy: { createdAt: 'desc' },
    });
    expect(emailLog).not.toBeNull();
    expect(['SENT', 'SKIPPED', 'FAILED']).toContain(emailLog?.status);
  });

  afterEach(async () => {
    await app.close();
  });
});
