# SmartOrder Backend

Backend SmartOrder dùng NestJS, Prisma, MySQL, JWT auth, RBAC, upload R2, email SMTP và payment webhook.

## Cài Đặt

```bash
npm install
cp .env.example .env
npm run db:generate
npx prisma migrate deploy
npm run db:seed
```

Trên Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Chạy Local

```bash
npm run start:dev
```

API mặc định: `http://localhost:3001`

Swagger mặc định bật ngoài production: `http://localhost:3001/api/docs`

## Database

```bash
npm run db:generate
npx prisma migrate deploy
npm run db:seed
```

Seed tạo tài khoản demo với mật khẩu `123456`:

- `admin@example.com`
- `staff@example.com`
- `customer@example.com`

## Kiểm Tra

```bash
npm run build
npm run lint
npm test
npm run test:e2e
```

## Production

- Cấu hình `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, `R2_*`, `PAYOS_*`, `SMTP_*`.
- Giữ `JWT_EXPIRES_IN` ngắn, ví dụ `15m`.
- Dùng refresh token rotation qua bảng `refresh_tokens`.
- Chạy migration bằng `npx prisma migrate deploy`.
- Không dùng `FRONTEND_URL=*` trong production.
- Chỉ bật Swagger khi cần bằng `ENABLE_SWAGGER=true`.

## PayOS

Backend dùng SDK chính thức `@payos/node` để tạo payment link và xác minh webhook.

Biến môi trường cần cấu hình:

- `PAYOS_CLIENT_ID`
- `PAYOS_API_KEY`
- `PAYOS_CHECKSUM_KEY`
- `PAYOS_RETURN_URL`, ví dụ `http://localhost:3000/payment/success`
- `PAYOS_CANCEL_URL`, ví dụ `http://localhost:3000/payment/cancel`
- `PAYOS_WEBHOOK_URL`, ví dụ `http://localhost:3001/payments/payos/webhook`
- `PAYOS_PAYMENT_EXPIRES_IN_MINUTES`, mặc định nên để `15`

Sandbox/local:

1. Lấy thông tin kênh thanh toán trong PayOS sandbox/test.
2. Điền `PAYOS_CLIENT_ID`, `PAYOS_API_KEY`, `PAYOS_CHECKSUM_KEY`.
3. Nếu test webhook từ internet, dùng HTTPS tunnel và đặt `PAYOS_WEBHOOK_URL` theo tunnel đó.
4. Đăng ký webhook trong PayOS dashboard hoặc gọi confirm webhook theo tài liệu PayOS.
5. Bật `qrPaymentEnabled` hoặc `payosPaymentEnabled` trong cấu hình hệ thống.

Production:

1. Đổi toàn bộ URL PayOS sang domain HTTPS thật.
2. Dùng credential PayOS production.
3. Đăng ký webhook production: `https://api.example.com/payments/payos/webhook`.
4. Chạy `npx prisma migrate deploy` trước khi start backend.
5. Không dùng lại credential sandbox trên production.
