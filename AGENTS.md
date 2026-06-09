# AGENTS.md

## 1. Tổng quan dự án

SmartOrder là hệ thống bán hàng, đặt món và thanh toán QR cho mô hình đồ ăn/đồ uống. Dự án phục vụ ba nhóm người dùng chính:

- Admin: quản trị hệ thống, sản phẩm, danh mục, nhân viên, khách hàng, khu vực giao hàng, khuyến mãi, đơn hàng và báo cáo.
- Staff/Nhân viên: xử lý đơn hàng, chấm công, vận hành POS tại quầy và xác nhận thanh toán.
- Customer/Khách hàng: xem sản phẩm, thêm vào giỏ hàng, đặt hàng, thanh toán, theo dõi đơn và xem lịch sử.

Repo hiện được tổ chức dạng monorepo đơn giản, tách `frontend/`, `backend/` và `docs/`.

## 2. Công nghệ sử dụng

- Frontend: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Base UI, lucide-react.
- UI/font: Plus Jakarta Sans qua `next/font/google`, biến CSS `--font-plus-jakarta-sans`, `font-sans` trỏ về biến này.
- Auth frontend: NextAuth Credentials Provider, JWT session, token backend được lưu trong session.
- Gọi API frontend: `fetch` server-side trong các feature API và `axios` instance tại `frontend/src/lib/api.ts`.
- Backend: NestJS 11, TypeScript, REST API.
- Database/ORM: MySQL/MariaDB qua Prisma 7, `@prisma/adapter-mariadb`.
- Storage: Cloudflare R2 qua AWS S3 SDK cho upload ảnh sản phẩm.
- Payment: PayOS/QR payment module có endpoint tạo QR, cash payment và webhook PayOS.
- Validation: NestJS global `ValidationPipe` với `whitelist` và `transform`; DTO dùng `class-validator`.
- Chart/table/form libraries: Recharts, TanStack Table, React Hook Form, Zod đã có trong dependencies.

## 3. Cấu trúc thư mục

- `frontend/`: ứng dụng Next.js.
- `frontend/src/app/`: App Router pages/layouts. Có route public `/`, route auth `/login`, route customer group `(customer)`, route `/admin`, route `/staff`, API route NextAuth.
- `frontend/src/components/ui/`: shadcn/ui components như button, card, input, table, dialog, sheet, badge, avatar, separator.
- `frontend/src/components/layouts/`: layout/header/sidebar dùng lại cho admin, staff, customer.
- `frontend/src/components/shared/`: component dùng chung như `PageHeader`, `DataTable`, `EmptyState`, `LoadingState`, `StatusBadge`, `ConfirmDialog`.
- `frontend/src/features/`: logic UI/API theo domain: `catalog`, `shop`, `orders`, `payments`, `pos`, `staff`, `customers`, `promotions`.
- `backend/`: API NestJS.
- `backend/src/`: module NestJS chính.
- `backend/src/prisma/prisma.service.ts`: PrismaService dùng `PrismaMariaDb` adapter và yêu cầu `DATABASE_URL`.
- `backend/prisma/schema.prisma`: schema database chính.
- `backend/prisma/seed.ts`: seed dữ liệu mẫu.
- `docs/`: tài liệu mô tả hệ thống, kế hoạch phát triển, prompt vận hành và yêu cầu sửa lỗi.

## 4. Tiến độ hiện tại

Đã có:

- Khởi tạo frontend Next.js, Tailwind CSS, shadcn/ui và font Plus Jakarta Sans.
- Khởi tạo backend NestJS, Prisma, MySQL/MariaDB adapter.
- Schema Prisma khá đầy đủ cho user, permission, category, product, product image, cart, order, payment, promotion, attendance, audit log, email log, AI log.
- Auth backend `POST /auth/login`, JWT strategy, role guard, permission guard.
- NextAuth Credentials Provider gọi backend `/auth/login`.
- Middleware/proxy frontend bảo vệ `/admin`, `/staff`, `/products`, `/cart`, `/orders`, `/history`, `/profile`, `/ai`.
- Layout admin/staff/customer.
- Module category/product/admin catalog.
- Public catalog: `/public/products`, `/public/products/:slug`, `/public/categories`.
- Cart API: `/cart`, `/cart/items`, update/remove/clear item, hỗ trợ customer hoặc guest session qua `x-cart-session-id`.
- Order API cho customer và admin/staff, gồm tạo đơn, xem đơn, đổi trạng thái, huỷ đơn, huỷ item.
- Payment API: tạo QR, xem payment theo order, cash payment, PayOS webhook.
- Upload ảnh sản phẩm lên Cloudflare R2 qua `POST /uploads/product-images`.
- Staff, attendance, staff POS, customers, addresses, delivery zones, promotions có module/page tương ứng.
- Trang chủ `/` đã là landing page public.

Chưa hoàn chỉnh hoặc cần xác minh:

- Dashboard/revenue frontend còn placeholder; chưa thấy backend module `revenue`.
- AI frontend `/ai` còn placeholder; chưa thấy backend module `ai`.
- Email/audit log có model trong Prisma nhưng chưa thấy module mail/audit-log hoàn chỉnh.
- `docs/README.md` còn mô tả phase 1 cũ, chưa phản ánh đầy đủ code hiện tại.
- TODO: cần xác minh toàn bộ luồng UI bằng browser với backend/database thật.

## 5. Quy tắc phát triển chung

- Không dùng mock data nếu API thật đã tồn tại.
- Không hardcode URL, API key, token, password, database URL hoặc secret.
- Không ghi secret thật vào tài liệu, log hoặc code.
- Không lưu file ảnh trực tiếp vào MySQL; database chỉ lưu URL ảnh.
- Ảnh sản phẩm dùng `ProductImage.imageUrl`.
- Không xoá cứng dữ liệu quan trọng nếu domain đang dùng soft delete hoặc lịch sử: đơn hàng, payment, audit log, order history, attendance.
- Khi sửa `schema.prisma`, phải nói rõ cần chạy `npm run db:generate`, `npm run db:migrate` hoặc lệnh Prisma phù hợp.
- Khi sửa backend, phải kiểm tra DTO, validation, guard, role/permission.
- Khi sửa frontend, phải có loading/error/empty state khi phù hợp.
- Giữ UI đồng bộ Tailwind/shadcn hiện có: `bg-background`, `text-foreground`, `border`, `bg-card`, `rounded-lg/xl`, spacing container `max-w-7xl px-4 sm:px-6`.
- Không thay đổi kiến trúc lớn nếu task không yêu cầu.

## 6. Quy tắc frontend

- Framework: Next.js App Router trong `frontend/src/app`.
- Root layout: `frontend/src/app/layout.tsx`.
- Global CSS/theme: `frontend/src/app/globals.css`.
- Tailwind config: `frontend/tailwind.config.ts`.
- Font: Plus Jakarta Sans, biến `--font-plus-jakarta-sans`, gắn trên `body` và `font-sans`.
- shadcn/ui nằm trong `frontend/src/components/ui`; ưu tiên tái sử dụng trước khi tạo component mới.
- Layout:
  - Customer: `frontend/src/app/(customer)/layout.tsx`, dùng `CustomerHeader`.
  - Admin: `frontend/src/app/admin/layout.tsx`, dùng `AdminSidebar` và `AdminHeader`.
  - Staff: `frontend/src/app/staff/layout.tsx`, dùng `StaffSidebar` và `AdminHeader`.
- Gọi API:
  - Server-side feature APIs thường dùng `fetch` với `API_BASE_URL` và token từ `getAuthSession`.
  - Client upload ảnh dùng `getSession()` và `fetch` multipart tới backend.
- Auth:
  - `frontend/src/lib/auth.ts` cấu hình NextAuth.
  - `frontend/src/proxy.ts` kiểm tra route protected và role.
- Form/search hiện có nhiều form server action hoặc submit query params. Khi yêu cầu UX không reload, cần chuyển sang client component/router.
- Product image:
  - `ProductImageUpload` upload tới `/uploads/product-images`.
  - Component dùng `next/image` với `unoptimized`.
  - Nếu bỏ `unoptimized` hoặc cần tối ưu ảnh remote, phải cấu hình `remotePatterns` trong `frontend/next.config.ts`.
- Không tự ý đổi route hiện có: `/products`, `/cart`, `/orders`, `/history`, `/profile`, `/ai`, `/admin/*`, `/staff/*`, `/login`.

## 7. Quy tắc backend

- Backend dùng NestJS module/controller/service pattern.
- Module chính khai báo trong `backend/src/app.module.ts`.
- PrismaService nằm ở `backend/src/prisma/prisma.service.ts`.
- Validation global nằm ở `backend/src/main.ts`.
- Auth:
  - `JwtAuthGuard`: xác thực JWT.
  - `OptionalJwtAuthGuard`: cho cart/public-like flow cần user optional.
  - `RolesGuard`: kiểm tra `@Roles(...)`.
  - `PermissionsGuard`: kiểm tra `@Permissions(...)`.
  - `CurrentUser` decorator lấy user từ request.
- Controller nên khai báo endpoint rõ ràng, service xử lý nghiệp vụ.
- DTO nằm trong thư mục `dto/` của từng module và cần class-validator.
- Response/error hiện dùng exception chuẩn NestJS như `BadRequestException`, `ForbiddenException`, `NotFoundException`.
- CORS lấy origin từ `FRONTEND_URL`, mặc định `http://localhost:3000`.

## 8. Database và Prisma

Các enum chính:

- `UserRole`: `ADMIN`, `STAFF`, `CUSTOMER`.
- `UserStatus`: `ACTIVE`, `INACTIVE`, `LOCKED`.
- `ProductStatus`: `ACTIVE`, `INACTIVE`, `OUT_OF_STOCK`, `DELETED`.
- `OrderType`: `DELIVERY`, `PICKUP`, `DINE_IN`.
- `OrderStatus`: `PENDING`, `CONFIRMED`, `PREPARING`, `READY`, `DELIVERING`, `COMPLETED`, `CANCELLED`.
- `PaymentMethod`: `CASH`, `QR`, `PAYOS`.
- `PaymentStatus`: `UNPAID`, `PENDING`, `PAID`, `FAILED`, `CANCELLED`, `REFUNDED`.
- `DiscountType`: `PERCENT`, `FIXED_AMOUNT`.
- `AttendanceStatus`: `CHECKED_IN`, `CHECKED_OUT`.

Model quan trọng:

- `User`: tài khoản, role, status, VIP, quan hệ customer/staff/order/cart/permission.
- `Permission`, `RolePermission`, `UserPermission`: RBAC và permission chi tiết.
- `CustomerProfile`, `CustomerAddress`, `DeliveryZone`: dữ liệu khách hàng và giao hàng.
- `Category`, `Product`, `ProductImage`: catalog. Ảnh lưu tại `ProductImage.imageUrl`, không lưu binary trong DB.
- `Cart`, `CartItem`: giỏ hàng cho customer hoặc guest session.
- `Order`, `OrderItem`, `OrderHistory`: đơn hàng, item, lịch sử trạng thái/hành động.
- `Payment`, `PaymentLog`: thanh toán, QR/cash/PayOS và log webhook/event.
- `Promotion`, `PromotionUsage`: mã giảm giá và lịch sử sử dụng.
- `StaffAttendance`: chấm công nhân viên.
- `AuditLog`, `EmailLog`, `AiRecommendationLog`: model đã có cho log/audit/email/AI.

Lưu ý Prisma 7 trong repo dùng `@prisma/adapter-mariadb`; `DATABASE_URL` không nằm trực tiếp trong `schema.prisma` mà adapter đọc từ env trong code.

## 9. Upload ảnh và Cloudflare R2

Trạng thái hiện tại:

- Đã có module upload: `backend/src/uploads`.
- API upload ảnh: `POST /uploads/product-images`.
- Guard: yêu cầu JWT, role `ADMIN` hoặc `STAFF`, permission `products:manage`.
- Backend nhận multipart field `file`, memory storage, giới hạn 5MB.
- MIME cho phép: jpg/jpeg/png/webp.
- `R2Service` upload vào Cloudflare R2 qua S3-compatible API.
- Key ảnh dạng `product-images/{year}/{uuid}.{ext}`.
- Response trả `{ key, imageUrl }`.
- Frontend `ProductImageUpload` nhận `imageUrl` và gửi cùng form tạo/sửa product.

Env cần có, chỉ ghi tên biến:

- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `R2_PUBLIC_BASE_URL`

Bucket trong `backend/.env.example` là `smart-order-product-images`. Không thấy bucket `smartorder-files` trong code hiện tại.

Quy trình đúng:

frontend chọn ảnh -> backend upload lên R2 -> backend trả `imageUrl` -> frontend lưu `imageUrl` khi tạo/sửa sản phẩm -> database lưu URL tại `ProductImage.imageUrl`.

## 10. Thanh toán PayOS

Trạng thái hiện tại:

- Module payment nằm tại `backend/src/payments`.
- Endpoint:
  - `POST /payments/create-qr`
  - `GET /payments/order/:orderId`
  - `POST /payments/cash`
  - `POST /payments/payos/webhook`
- `createQrPayment` tạo payment provider `PAYOS`, method `QR`, status `PENDING`, tạo `providerRef`, `transactionId`, `checkoutUrl`, `qrCodeUrl`.
- QR hiện dùng URL `api.qrserver.com` để render QR từ payload.
- Webhook PayOS cập nhật `Payment.status`, `Payment.transactionId`, `paidAt`, ghi `PaymentLog`, rồi cập nhật `Order.paymentStatus`.
- Checksum dùng `PAYOS_CHECKSUM_KEY`; nếu env chưa có thì service bỏ qua verify.
- Cash payment chỉ cho `ADMIN` hoặc `STAFF`, cập nhật `cashReceived`, `changeAmount`, `paymentStatus = PAID`.

Env cần có:

- `PAYOS_CLIENT_ID`
- `PAYOS_API_KEY`
- `PAYOS_CHECKSUM_KEY`
- `PAYMENT_RETURN_URL`
- `PAYMENT_CANCEL_URL`

TODO: cần xác minh mức độ tích hợp PayOS thật vì hiện logic tạo QR/checkoutUrl có phần mô phỏng và chưa thấy SDK PayOS riêng.

## 11. Lệnh chạy dự án

Frontend:

```bash
cd frontend
npm install
npm run dev
npm run build
npm run lint
```

Backend:

```bash
cd backend
npm install
npm run start:dev
npm run build
npm run lint
npm run test
```

Prisma/backend database:

```bash
cd backend
npm run db:format
npm run db:generate
npm run db:migrate
npm run db:seed
```

Ghi chú:

- `npm run db:migrate` hiện chạy `prisma migrate dev --name init`; nếu tạo migration mới, cần cân nhắc đổi tên migration hoặc chạy lệnh Prisma thủ công phù hợp.
- Frontend mặc định chạy `http://localhost:3000`.
- Backend mặc định chạy `http://localhost:3001`.

## 12. Biến môi trường

Frontend `.env.example`:

- `NEXTAUTH_URL`: URL frontend.
- `NEXTAUTH_SECRET`: secret NextAuth, không commit giá trị thật.
- `NEXT_PUBLIC_API_URL`: URL backend public cho frontend.

Backend `.env.example`:

- `DATABASE_URL`: chuỗi kết nối MySQL/MariaDB.
- `JWT_SECRET`: secret ký JWT.
- `JWT_EXPIRES_IN`: thời hạn JWT.
- `FRONTEND_URL`: origin frontend cho CORS và payment fallback.
- `PORT`: port backend.
- `R2_ACCOUNT_ID`: Cloudflare account id.
- `R2_ACCESS_KEY_ID`: access key R2.
- `R2_SECRET_ACCESS_KEY`: secret key R2.
- `R2_BUCKET_NAME`: tên bucket R2.
- `R2_PUBLIC_BASE_URL`: public base URL/CDN cho ảnh.
- `PAYOS_CLIENT_ID`: client id PayOS.
- `PAYOS_API_KEY`: API key PayOS.
- `PAYOS_CHECKSUM_KEY`: key xác minh webhook PayOS.
- `PAYMENT_RETURN_URL`: URL quay về sau thanh toán.
- `PAYMENT_CANCEL_URL`: URL huỷ thanh toán.

Không ghi giá trị thật của bất kỳ biến nào vào tài liệu hoặc code.

## 13. Quy tắc kiểm tra trước khi báo hoàn thành

Một task chỉ nên báo hoàn thành khi:

- Đã đọc file liên quan trước khi sửa.
- Không còn lỗi TypeScript rõ ràng.
- Build/lint/test đã chạy nếu có thể; nếu không chạy được phải nêu lý do.
- Frontend gọi đúng endpoint backend.
- Có loading/error/empty state khi task ảnh hưởng UI async.
- Không phá route, auth, guard, layout hoặc component đang dùng.
- Không làm mất dữ liệu cũ hoặc đổi schema ngoài phạm vi.
- Nếu sửa Prisma, đã nói rõ lệnh generate/migrate/seed cần chạy.
- Có liệt kê file đã tạo/sửa và cách kiểm tra thủ công.

## 14. Các vấn đề/khoản nợ kỹ thuật hiện tại

- `docs/README.md` còn mô tả phase 1 và nói schema chi tiết chưa có, không còn khớp hoàn toàn với code hiện tại.
- Dashboard admin còn card/biểu đồ placeholder.
- Trang `/admin/revenue` còn placeholder; chưa thấy backend revenue module.
- Trang `/ai` còn placeholder; chưa thấy backend AI module dù có model `AiRecommendationLog`.
- Chưa thấy module mail/audit-log hoàn chỉnh dù schema có `EmailLog` và `AuditLog`.
- `frontend/next.config.ts` chưa cấu hình `images.remotePatterns`; hiện upload preview/product image có chỗ dùng `next/image unoptimized` hoặc `<img>`.
- Product listing customer đang dùng form submit query params; nếu cần UX không reload cần chuyển sang client filter.
- Product card add-to-cart hiện dùng server action submit và text `Add`; chưa có trạng thái client-side `Adding.../Added`.
- `PAYOS_CLIENT_ID` và `PAYOS_API_KEY` có trong env example nhưng service hiện chủ yếu dùng checksum và QR mô phỏng; TODO: cần xác minh khi tích hợp PayOS production.
- Seed có dữ liệu mẫu cho admin/staff/customer/category/product/delivery zone/promotion/permission; không ghi thông tin nhạy cảm từ seed vào tài liệu vận hành công khai.

## 15. Hướng dẫn cho Codex ở các lần làm sau

- Trước khi code, đọc `AGENTS.md` và các file liên quan trực tiếp.
- Trước khi sửa, tìm route/module/component/service hiện có để tránh tạo trùng.
- Không làm lại từ đầu nếu chức năng đã có.
- Ưu tiên sửa nhỏ, đúng trọng tâm task.
- Nếu thấy docs và code lệch nhau, ưu tiên code hiện tại và ghi TODO cần xác minh.
- Không tự ý đổi route, model, enum, endpoint hoặc permission.
- Không dùng mock data khi API thật đã tồn tại.
- Sau khi sửa, chạy lệnh kiểm tra phù hợp và tóm tắt file đã sửa.
