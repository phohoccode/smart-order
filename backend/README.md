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
