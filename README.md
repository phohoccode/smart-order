# SmartOrder

SmartOrder là hệ thống đặt món và quản lý bán hàng gồm:

- `frontend/`: ứng dụng Next.js cho khách hàng, nhân viên và admin.
- `backend/`: API NestJS, Prisma và MySQL.
- `docs/`: tài liệu mô tả hệ thống và kế hoạch phát triển.

## Yêu Cầu

- Node.js 20.x. Khuyến nghị chuẩn bị kế hoạch nâng lên Node.js 22 trước năm 2027 vì AWS SDK đã cảnh báo yêu cầu mới.
- npm
- MySQL 8 hoặc MariaDB tương thích Prisma

## Cài Đặt Nhanh

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run db:generate
npx prisma migrate deploy
npm run db:seed
npm run start:dev
```

API mặc định chạy tại `http://localhost:3001`.

Swagger mặc định bật ngoài production tại `http://localhost:3001/api/docs`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend mặc định chạy tại `http://localhost:3000`.

## Kiểm Tra Release

```bash
cd backend
npm run build
npm run lint
npm test
npm run test:e2e
```

```bash
cd frontend
npm run build
npm run lint
```

## Tài Khoản Demo Sau Khi Seed

Mật khẩu mặc định trong seed: `123456`.

- Admin: `admin@example.com`
- Nhân viên: `staff@example.com`
- Khách hàng: `customer@example.com`

## Biến Môi Trường Quan Trọng

Backend:

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `REFRESH_TOKEN_EXPIRES_IN_DAYS`
- `FRONTEND_URL`
- `R2_*`
- `PAYOS_*`
- `SMTP_*`

Frontend:

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_SITE_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Không commit file `.env` thật.

## Production Checklist

- Dùng HTTPS và domain thật cho frontend/backend.
- Đặt secret dài, ngẫu nhiên cho `JWT_SECRET` và `NEXTAUTH_SECRET`.
- Không dùng wildcard CORS trong production.
- Chạy `npx prisma migrate deploy` trước khi start backend.
- Cấu hình SMTP, R2/storage và PayOS nếu bật các tính năng tương ứng.
- Bật backup MySQL, log ứng dụng và monitoring.
- Kiểm tra Swagger chỉ bật khi cần qua `ENABLE_SWAGGER`.

## PayOS Production

SmartOrder dùng SDK chính thức `@payos/node` ở backend. Khi bật thanh toán PayOS, cần cấu hình:

- `PAYOS_CLIENT_ID`
- `PAYOS_API_KEY`
- `PAYOS_CHECKSUM_KEY`
- `PAYOS_RETURN_URL`
- `PAYOS_CANCEL_URL`
- `PAYOS_WEBHOOK_URL`
- `PAYOS_PAYMENT_EXPIRES_IN_MINUTES`

Local có thể dùng URL `http://localhost:3000/payment/success`, `http://localhost:3000/payment/cancel` và tunnel HTTPS cho webhook. Production phải dùng domain HTTPS thật và credential PayOS production.
