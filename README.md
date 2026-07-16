# SmartOrder

SmartOrder là hệ thống đặt món và quản lý bán hàng gồm:

- `frontend/`: ứng dụng Next.js cho customer, staff và admin.
- `backend/`: REST API NestJS, Prisma và MySQL/MariaDB.
- Realtime: Socket.IO cho đơn hàng, thanh toán và thông báo.
- Tích hợp: PayOS, Cloudflare R2, SMTP và Web Push.

## Chức Năng Chính

### Customer

- Đăng ký, đăng nhập, quên/đổi mật khẩu và quản lý hồ sơ.
- Xem, tìm kiếm, lọc sản phẩm; yêu thích và quản lý giỏ hàng.
- Checkout, thanh toán tiền mặt, QR thủ công hoặc PayOS.
- Theo dõi đơn hàng và thanh toán realtime.
- Quản lý địa chỉ, thông báo và đánh giá sản phẩm đã mua.

### Staff

- POS tại quầy, quản lý đơn và màn hình bếp.
- Xác nhận thanh toán, cập nhật trạng thái đơn realtime.
- Quản lý sản phẩm, khuyến mãi, khách hàng và chấm công theo quyền.

### Admin

- Dashboard, doanh thu, sản phẩm, danh mục và banner.
- Đơn hàng, thanh toán, khuyến mãi và khu vực giao hàng.
- Khách hàng, nhân viên, phân quyền, audit log và cài đặt hệ thống.

## Yêu Cầu

- Node.js 20.x hoặc 22.x; khuyến nghị Node.js 22 LTS.
- npm.
- MySQL 8 hoặc MariaDB tương thích Prisma.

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

Trên Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

API mặc định: `http://localhost:3001`

Swagger mặc định ngoài production: `http://localhost:3001/api/docs`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Trên Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Frontend mặc định: `http://localhost:3000`

## Tài Khoản Demo Sau Khi Seed

Mật khẩu mặc định: `123456`

- Admin: `admin@example.com`
- Nhân viên: `staff@example.com`
- Khách hàng: `customer@example.com`

## Nghiệp Vụ Đánh Giá Sản Phẩm

Customer chỉ có thể đánh giá món thuộc đơn hàng của chính họ khi:

- Đơn hàng có trạng thái `COMPLETED`.
- Order item có trạng thái `ACTIVE`.
- Sản phẩm chưa được đánh giá trong đơn đó.

Request tạo đánh giá:

```http
POST /reviews
Authorization: Bearer <access-token>
Content-Type: application/json
```

```json
{
  "orderId": "order_id",
  "orderItemId": "order_item_id",
  "rating": 5,
  "comment": "Món ăn ngon và giao đúng giờ."
}
```

Backend suy ra `productId` từ `orderItemId`; client không được tự quyết định sản phẩm cần đánh giá. Database giữ unique `(orderId, productId)` để ngăn gửi trùng và request đồng thời.

Sau khi đánh giá thành công, form của đúng món đó chuyển sang trạng thái `Đã đánh giá`. Response chi tiết đơn trả kèm review để trạng thái vẫn chính xác sau khi tải lại trang.

## Nghiệp Vụ Tồn Kho POS

Nguồn tồn kho chính thức là trường `Product.stock` trong database.

- `stock <= 0`: hiển thị `Hết hàng` và không thể chọn.
- Sản phẩm đã chọn: hiển thị `Đã chọn xN`.
- Tồn kho từ 1 đến 5: hiển thị `Chỉ còn N`.
- Quantity không thể vượt tồn kho; giảm từ 1 xuống 0 sẽ xóa dòng khỏi giỏ.
- DTO chỉ nhận quantity nguyên, tối thiểu 1 và tối đa 50 dòng sản phẩm.
- Backend trừ kho bằng điều kiện atomic `stock >= quantity` trong transaction để chống oversell.

Các endpoint POS chính:

```text
GET  /staff/pos/products
POST /staff/pos/products/availability
POST /staff/pos/orders
```

Khi backend phát hiện tồn kho thay đổi, frontend lấy snapshot mới qua endpoint availability rồi loại sản phẩm hết hàng hoặc giảm quantity về mức hợp lệ. Sau khi tạo đơn thành công, giỏ POS được xóa và dữ liệu `/staff/pos` được revalidate.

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
- `VAPID_PUBLIC_KEY`
- `VAPID_PRIVATE_KEY`
- `VAPID_SUBJECT`

Frontend:

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_SITE_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Không commit file `.env` thật.

## Kiểm Tra Release

Backend:

```bash
cd backend
npm run build
npm run lint
npm test
npm run test:e2e
```

Frontend:

```bash
cd frontend
npm run build
npm run lint
```

## PayOS Production

SmartOrder dùng SDK chính thức `@payos/node`. Khi bật PayOS cần cấu hình:

- `PAYOS_CLIENT_ID`
- `PAYOS_API_KEY`
- `PAYOS_CHECKSUM_KEY`
- `PAYOS_RETURN_URL`
- `PAYOS_CANCEL_URL`
- `PAYOS_WEBHOOK_URL`
- `PAYOS_PAYMENT_EXPIRES_IN_MINUTES`

Local có thể dùng URL `http://localhost:3000/payment/success`, `http://localhost:3000/payment/cancel` và HTTPS tunnel cho webhook. Production phải dùng domain HTTPS và credential PayOS production.

## Production Checklist

- Dùng HTTPS và domain thật cho frontend/backend.
- Dùng secret dài, ngẫu nhiên cho JWT, NextAuth và VAPID.
- Không dùng wildcard CORS trong production.
- Chạy `npx prisma migrate deploy` trước khi start backend.
- Cấu hình SMTP, R2, PayOS và Web Push nếu bật tính năng tương ứng.
- Bật backup database, application log và monitoring.
- Chỉ bật Swagger khi cần qua `ENABLE_SWAGGER=true`.
