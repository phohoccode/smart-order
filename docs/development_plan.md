# Kế hoạch phát triển chi tiết hệ thống bán hàng, đặt món và thanh toán QR

> Tài liệu này được xây dựng dựa trên file mô tả hệ thống gốc: `mo-ta-he-thong-quan-ly-ban-hang-nextjs-nestjs.md`.
>
> Mục tiêu của tài liệu là chia hệ thống thành từng giai đoạn phát triển rõ ràng, từ bước khởi tạo dự án, thiết kế cơ sở dữ liệu, xây dựng backend, xây dựng frontend, thiết kế UI, tích hợp thanh toán QR, thống kê doanh thu và AI tư vấn khách hàng.

---

## 1. Mục tiêu hệ thống

Hệ thống được xây dựng cho mô hình bán hàng, đặt món và thanh toán bằng mã QR. Hệ thống gồm ba nhóm người dùng chính:

- **Admin**: quản lý toàn bộ hệ thống.
- **Nhân viên**: xử lý đơn hàng, đặt món tại chỗ và chấm công.
- **Khách hàng**: xem món, đặt hàng, thanh toán, theo dõi đơn hàng và sử dụng AI tư vấn chọn món.

Hệ thống cần đáp ứng các nhóm chức năng chính:

- Quản lý đăng nhập và phân quyền.
- Quản lý sản phẩm, danh mục.
- Quản lý nhân viên, quyền hạn và chấm công.
- Quản lý khách hàng, khách hàng VIP và địa chỉ giao hàng.
- Quản lý khu vực giao hàng được phép.
- Quản lý giỏ hàng, đơn hàng, lịch sử đơn hàng.
- Quản lý đặt món tại chỗ cho nhân viên.
- Thanh toán bằng mã QR hoặc tiền mặt.
- Tính tiền thối lại khi khách đưa tiền mặt.
- Quản lý khuyến mãi.
- Quản lý doanh thu theo ngày, tuần, tháng, năm.
- Tích hợp AI tư vấn khách hàng chọn món.
- Gửi email thông báo khi cần.

---

## 2. Công nghệ sử dụng

### 2.1. Frontend

```txt
Next.js
TypeScript
Tailwind CSS
shadcn/ui
NextAuth.js
TanStack Table
React Hook Form
Zod
Recharts
lucide-react
Axios hoặc Fetch API
```

### 2.2. Backend

```txt
NestJS
TypeScript
Prisma
MySQL
JWT
RBAC
REST API
PayOS hoặc QR Payment
Nodemailer
AI API
```

### 2.3. Kiến trúc xác thực đề xuất

Dùng **NextAuth.js** ở frontend để quản lý session (phiên đăng nhập), nhưng backend NestJS vẫn là nơi kiểm tra tài khoản, mật khẩu, vai trò và quyền hạn.

Luồng đề xuất:

```txt
Người dùng đăng nhập
      |
      v
NextAuth Credentials Provider
      |
      v
Gọi API NestJS: POST /auth/login
      |
      v
NestJS kiểm tra user trong MySQL
      |
      v
NestJS trả về user + accessToken
      |
      v
NextAuth lưu accessToken vào JWT session
      |
      v
Frontend dùng accessToken gọi API backend
```

---

## 3. Quy ước phát triển

### 3.1. Tên project đề xuất

Có thể đặt tên project là:

```txt
food-ordering-system
```

Hoặc nếu muốn dùng tên thương hiệu riêng:

```txt
phodev-food-order
```

### 3.2. Cấu trúc repo đề xuất

Khuyến nghị dùng dạng tách frontend và backend trong cùng một thư mục gốc:

```txt
food-ordering-system/
├── frontend/
├── backend/
├── docs/
│   ├── mo-ta-he-thong-goc.md
│   └── ke-hoach-phat-trien-chi-tiet.md
└── docker-compose.yml
```

### 3.3. Nguyên tắc phát triển

- Mỗi phase chỉ làm một nhóm chức năng rõ ràng.
- Hoàn thành backend trước, sau đó mới nối frontend.
- Database phải được thiết kế và migrate trước khi xây UI.
- Mọi chức năng quan trọng đều phải có API, DTO, validation và phân quyền.
- Không xoá cứng dữ liệu quan trọng như đơn hàng, lịch sử huỷ món, thanh toán.
- Các hành động quan trọng cần lưu lịch sử vào bảng `order_histories` hoặc `audit_logs`.

---

# PHẦN A. THIẾT KẾ CƠ SỞ DỮ LIỆU

## 4. Thiết kế database tổng quan

### 4.1. Nhóm bảng người dùng và phân quyền

```txt
users
roles
permissions
role_permissions
user_permissions
staff_attendances
```

### 4.2. Nhóm bảng sản phẩm

```txt
categories
products
product_images
```

### 4.3. Nhóm bảng khách hàng và giao hàng

```txt
customer_profiles
customer_addresses
delivery_zones
```

### 4.4. Nhóm bảng giỏ hàng và đơn hàng

```txt
carts
cart_items
orders
order_items
order_histories
```

### 4.5. Nhóm bảng thanh toán

```txt
payments
payment_logs
```

### 4.6. Nhóm bảng khuyến mãi

```txt
promotions
promotion_usages
```

### 4.7. Nhóm bảng hệ thống

```txt
audit_logs
email_logs
ai_recommendation_logs
```

---

## 5. Enum cần có

```prisma
enum UserRole {
  ADMIN
  STAFF
  CUSTOMER
}

enum UserStatus {
  ACTIVE
  INACTIVE
  LOCKED
}

enum ProductStatus {
  ACTIVE
  INACTIVE
  OUT_OF_STOCK
  DELETED
}

enum OrderType {
  DELIVERY
  PICKUP
  DINE_IN
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PREPARING
  READY
  DELIVERING
  COMPLETED
  CANCELLED
}

enum OrderItemStatus {
  ACTIVE
  CANCELLED
}

enum PaymentMethod {
  CASH
  QR
  PAYOS
}

enum PaymentStatus {
  UNPAID
  PENDING
  PAID
  FAILED
  CANCELLED
  REFUNDED
}

enum DiscountType {
  PERCENT
  FIXED_AMOUNT
}

enum AttendanceStatus {
  CHECKED_IN
  CHECKED_OUT
}
```

---

## 6. Prisma schema đề xuất

> Schema bên dưới là bản thiết kế nền tảng. Khi code thực tế có thể tách, bổ sung index, unique constraint (ràng buộc duy nhất), soft delete (xoá mềm) và quan hệ chi tiết hơn.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  ADMIN
  STAFF
  CUSTOMER
}

enum UserStatus {
  ACTIVE
  INACTIVE
  LOCKED
}

enum ProductStatus {
  ACTIVE
  INACTIVE
  OUT_OF_STOCK
  DELETED
}

enum OrderType {
  DELIVERY
  PICKUP
  DINE_IN
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PREPARING
  READY
  DELIVERING
  COMPLETED
  CANCELLED
}

enum OrderItemStatus {
  ACTIVE
  CANCELLED
}

enum PaymentMethod {
  CASH
  QR
  PAYOS
}

enum PaymentStatus {
  UNPAID
  PENDING
  PAID
  FAILED
  CANCELLED
  REFUNDED
}

enum DiscountType {
  PERCENT
  FIXED_AMOUNT
}

enum AttendanceStatus {
  CHECKED_IN
  CHECKED_OUT
}

model User {
  id           String     @id @default(cuid())
  name         String
  email        String?    @unique
  phone        String?    @unique
  passwordHash String?
  role         UserRole   @default(CUSTOMER)
  status       UserStatus @default(ACTIVE)
  isVip        Boolean    @default(false)

  customerProfile CustomerProfile?
  addresses       CustomerAddress[]
  attendances     StaffAttendance[]
  orders          Order[] @relation("CustomerOrders")
  handledOrders   Order[] @relation("StaffOrders")
  auditLogs       AuditLog[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model Permission {
  id          String @id @default(cuid())
  code        String @unique
  name        String
  description String?

  rolePermissions RolePermission[]
  userPermissions UserPermission[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model RolePermission {
  id         String     @id @default(cuid())
  role       UserRole
  permission Permission @relation(fields: [permissionId], references: [id])
  permissionId String

  createdAt DateTime @default(now())

  @@unique([role, permissionId])
}

model UserPermission {
  id           String     @id @default(cuid())
  user         User       @relation(fields: [userId], references: [id])
  userId       String
  permission   Permission @relation(fields: [permissionId], references: [id])
  permissionId String

  createdAt DateTime @default(now())

  @@unique([userId, permissionId])
}

model CustomerProfile {
  id          String @id @default(cuid())
  user        User   @relation(fields: [userId], references: [id])
  userId      String @unique
  note        String?
  totalSpent  Decimal @default(0) @db.Decimal(12, 2)
  totalOrders Int     @default(0)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model DeliveryZone {
  id          String  @id @default(cuid())
  name        String
  description String?
  deliveryFee Decimal @default(0) @db.Decimal(12, 2)
  isActive    Boolean @default(true)

  addresses CustomerAddress[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model CustomerAddress {
  id             String       @id @default(cuid())
  customer       User         @relation(fields: [customerId], references: [id])
  customerId     String
  receiverName   String
  phone          String
  addressLine    String
  note           String?
  isDefault      Boolean      @default(false)

  deliveryZone   DeliveryZone @relation(fields: [deliveryZoneId], references: [id])
  deliveryZoneId String

  orders Order[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model Category {
  id          String  @id @default(cuid())
  name        String
  slug        String  @unique
  description String?
  isActive    Boolean @default(true)

  products Product[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model Product {
  id          String        @id @default(cuid())
  name        String
  slug        String        @unique
  description String?
  price       Decimal       @db.Decimal(12, 2)
  status      ProductStatus @default(ACTIVE)
  stock       Int           @default(0)
  isFeatured  Boolean       @default(false)

  category   Category @relation(fields: [categoryId], references: [id])
  categoryId String

  images     ProductImage[]
  cartItems  CartItem[]
  orderItems OrderItem[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model ProductImage {
  id        String  @id @default(cuid())
  product   Product @relation(fields: [productId], references: [id])
  productId String
  imageUrl  String
  alt       String?
  sortOrder Int     @default(0)

  createdAt DateTime @default(now())
}

model Cart {
  id         String @id @default(cuid())
  customerId String?
  sessionId  String?

  items CartItem[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([customerId])
  @@index([sessionId])
}

model CartItem {
  id        String  @id @default(cuid())
  cart      Cart    @relation(fields: [cartId], references: [id])
  cartId    String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  quantity  Int     @default(1)
  price     Decimal @db.Decimal(12, 2)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([cartId, productId])
}

model Order {
  id              String        @id @default(cuid())
  orderCode       String        @unique
  orderType       OrderType     @default(DELIVERY)
  status          OrderStatus   @default(PENDING)

  customer        User?         @relation("CustomerOrders", fields: [customerId], references: [id])
  customerId      String?

  staff           User?         @relation("StaffOrders", fields: [staffId], references: [id])
  staffId         String?

  deliveryAddress CustomerAddress? @relation(fields: [deliveryAddressId], references: [id])
  deliveryAddressId String?

  customerName    String?
  customerPhone   String?
  note            String?

  subtotalAmount  Decimal @db.Decimal(12, 2)
  discountAmount  Decimal @default(0) @db.Decimal(12, 2)
  deliveryFee     Decimal @default(0) @db.Decimal(12, 2)
  totalAmount     Decimal @db.Decimal(12, 2)

  cashReceived    Decimal? @db.Decimal(12, 2)
  changeAmount    Decimal? @db.Decimal(12, 2)

  items           OrderItem[]
  payments        Payment[]
  histories       OrderHistory[]
  promotionUsages PromotionUsage[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  cancelledAt DateTime?
}

model OrderItem {
  id           String          @id @default(cuid())
  order        Order           @relation(fields: [orderId], references: [id])
  orderId      String
  product      Product         @relation(fields: [productId], references: [id])
  productId    String
  productName  String
  price        Decimal         @db.Decimal(12, 2)
  quantity     Int
  status       OrderItemStatus @default(ACTIVE)

  cancelledAt  DateTime?
  cancelReason String?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model OrderHistory {
  id        String  @id @default(cuid())
  order     Order   @relation(fields: [orderId], references: [id])
  orderId   String
  actorId   String?
  action    String
  oldStatus String?
  newStatus String?
  note      String?

  createdAt DateTime @default(now())
}

model Payment {
  id             String        @id @default(cuid())
  order          Order         @relation(fields: [orderId], references: [id])
  orderId        String
  provider       String?
  method         PaymentMethod
  status         PaymentStatus @default(UNPAID)
  amount         Decimal       @db.Decimal(12, 2)
  qrCodeUrl      String?
  checkoutUrl    String?
  transactionId  String?
  providerRef    String?
  paidAt         DateTime?

  logs PaymentLog[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model PaymentLog {
  id        String  @id @default(cuid())
  payment   Payment @relation(fields: [paymentId], references: [id])
  paymentId String
  eventType String
  payload   Json?
  createdAt DateTime @default(now())
}

model Promotion {
  id            String       @id @default(cuid())
  code          String       @unique
  name          String
  description   String?
  discountType  DiscountType
  discountValue Decimal      @db.Decimal(12, 2)
  minOrderValue Decimal?     @db.Decimal(12, 2)
  usageLimit    Int?
  usedCount     Int          @default(0)
  startDate     DateTime
  endDate       DateTime
  isActive      Boolean      @default(true)

  usages PromotionUsage[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  deletedAt DateTime?
}

model PromotionUsage {
  id          String    @id @default(cuid())
  promotion   Promotion @relation(fields: [promotionId], references: [id])
  promotionId String
  order       Order     @relation(fields: [orderId], references: [id])
  orderId     String
  customerId  String?
  discountAmount Decimal @db.Decimal(12, 2)

  createdAt DateTime @default(now())
}

model StaffAttendance {
  id             String           @id @default(cuid())
  staff          User             @relation(fields: [staffId], references: [id])
  staffId        String
  checkInAt      DateTime
  checkOutAt     DateTime?
  workingMinutes Int?
  status         AttendanceStatus @default(CHECKED_IN)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model AuditLog {
  id        String @id @default(cuid())
  actor     User?  @relation(fields: [actorId], references: [id])
  actorId   String?
  action    String
  entity    String
  entityId  String?
  oldValue  Json?
  newValue  Json?
  ipAddress String?

  createdAt DateTime @default(now())
}

model EmailLog {
  id        String @id @default(cuid())
  to        String
  subject   String
  status    String
  error     String?
  createdAt DateTime @default(now())
}

model AiRecommendationLog {
  id         String @id @default(cuid())
  customerId String?
  prompt     String
  response   Json?
  createdAt  DateTime @default(now())
}
```

---

# PHẦN B. KẾ HOẠCH PHÁT TRIỂN THEO GIAI ĐOẠN

## Phase 0. Chuẩn bị yêu cầu và môi trường

### Mục tiêu

Chuẩn bị đầy đủ tài liệu, môi trường code, database và công cụ trước khi xây dựng hệ thống.

### Công việc cần làm

#### Tài liệu

- Đặt file mô tả hệ thống gốc vào thư mục `docs/`.
- Đặt file kế hoạch phát triển này vào thư mục `docs/`.
- Chốt tên dự án.
- Chốt các vai trò: `ADMIN`, `STAFF`, `CUSTOMER`.
- Chốt trạng thái đơn hàng.
- Chốt phương thức thanh toán: `CASH`, `QR`, `PAYOS`.

#### Công cụ cần cài

```txt
Node.js
npm
MySQL
VS Code
Git
Postman hoặc Bruno
```

#### Kiểm tra môi trường

```bash
node -v
npm -v
git --version
mysql --version
```

### Kết quả cần có

- Đã có thư mục dự án.
- Đã có file mô tả hệ thống.
- Đã có file kế hoạch phát triển.
- Đã sẵn sàng khởi tạo frontend và backend.

### Checklist hoàn thành

```txt
[ ] Tạo thư mục project
[ ] Tạo thư mục docs
[ ] Lưu file mô tả gốc
[ ] Lưu file kế hoạch phát triển
[ ] Kiểm tra Node.js
[ ] Kiểm tra MySQL
[ ] Kiểm tra Git
```

---

## Phase 1. Khởi tạo dự án frontend và backend

### Mục tiêu

Tạo project Next.js cho frontend và NestJS cho backend.

---

### 1.1. Khởi tạo thư mục gốc

```bash
mkdir food-ordering-system
cd food-ordering-system
mkdir docs
```

---

### 1.2. Khởi tạo frontend Next.js

```bash
npx create-next-app@latest frontend
```

Gợi ý khi CLI hỏi:

```txt
TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
src/ directory: No hoặc Yes đều được
App Router: Yes
Import alias: Yes
```

Cài thư viện frontend:

```bash
cd frontend

npm install next-auth
npm install axios
npm install @tanstack/react-table
npm install react-hook-form zod @hookform/resolvers
npm install recharts
npm install lucide-react
npm install date-fns
npm install clsx tailwind-merge
```

Cài shadcn/ui:

```bash
npx shadcn@latest init
```

Cài các component UI cần dùng:

```bash
npx shadcn@latest add button input card dialog dropdown-menu table badge form select textarea toast sheet separator tabs alert avatar checkbox calendar popover command
```

---

### 1.3. Khởi tạo backend NestJS

```bash
cd ..
npm i -g @nestjs/cli
nest new backend
```

Cài thư viện backend:

```bash
cd backend

npm install @prisma/client
npm install prisma --save-dev
npm install @nestjs/config
npm install @nestjs/jwt passport passport-jwt
npm install bcrypt
npm install class-validator class-transformer
npm install nodemailer
npm install axios
```

Cài type cho dev:

```bash
npm install -D @types/bcrypt @types/passport-jwt @types/nodemailer
```

---

### 1.4. Khởi tạo Prisma

```bash
npx prisma init
```

Trong file `.env` backend:

```env
DATABASE_URL="mysql://root:password@localhost:3306/food_ordering_db"
JWT_SECRET="change_me"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:3000"
```

Tạo database MySQL:

```sql
CREATE DATABASE food_ordering_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

### 1.5. Cấu trúc thư mục sau Phase 1

```txt
food-ordering-system/
├── frontend/
├── backend/
└── docs/
```

### Kết quả cần có

- Chạy được frontend.
- Chạy được backend.
- Prisma đã được init.
- MySQL đã có database rỗng.

### Lệnh kiểm tra

Frontend:

```bash
cd frontend
npm run dev
```

Backend:

```bash
cd backend
npm run start:dev
```

### Checklist hoàn thành

```txt
[ ] Tạo project Next.js
[ ] Cài Tailwind CSS
[ ] Cài shadcn/ui
[ ] Cài NextAuth
[ ] Cài TanStack Table
[ ] Tạo project NestJS
[ ] Cài Prisma
[ ] Cài JWT, bcrypt, validation
[ ] Tạo database MySQL
[ ] Chạy frontend thành công
[ ] Chạy backend thành công
```

---

## Phase 2. Thiết kế database và Prisma migration

### Mục tiêu

Viết schema Prisma hoàn chỉnh cho hệ thống.

### Backend cần làm

- Copy schema đề xuất ở phần trên vào `backend/prisma/schema.prisma`.
- Kiểm tra lại quan hệ giữa các bảng.
- Chạy format Prisma.
- Tạo migration đầu tiên.
- Tạo PrismaService trong NestJS.
- Tạo seed dữ liệu ban đầu.

### Lệnh thực hiện

```bash
cd backend
npx prisma format
npx prisma migrate dev --name init
npx prisma generate
```

Tạo PrismaService:

```bash
nest g module prisma
nest g service prisma
```

### Seed dữ liệu ban đầu cần có

- Admin mặc định.
- Một số quyền mặc định.
- Một số danh mục sản phẩm.
- Một số sản phẩm mẫu.
- Một số khu vực giao hàng mẫu.

### Dữ liệu seed đề xuất

```txt
Admin:
email: admin@example.com
password: 123456

Categories:
- Trà sữa
- Cà phê
- Đồ ăn nhẹ
- Combo

Delivery zones:
- Quận trung tâm
- Khu vực gần cửa hàng
```

### Frontend cần làm

Phase này chưa cần UI hoàn chỉnh. Chỉ cần chuẩn bị cấu trúc gọi API:

```txt
frontend/lib/api.ts
frontend/types/
```

### UI cần chuẩn bị

Chưa cần làm giao diện chi tiết. Chỉ cần trang test kết nối API nếu muốn:

```txt
/app/test-api
```

### API cần kiểm tra

```txt
GET /health
```

### Checklist hoàn thành

```txt
[ ] Viết schema.prisma
[ ] Tạo migration init
[ ] Tạo PrismaService
[ ] Tạo seed admin
[ ] Tạo seed category
[ ] Tạo seed product
[ ] Tạo seed delivery zone
[ ] Kiểm tra database bằng Prisma Studio
```

### Lệnh mở Prisma Studio

```bash
npx prisma studio
```

---

## Phase 3. Xây dựng Auth, NextAuth, RBAC và layout bảo vệ route

### Mục tiêu

Xây dựng đăng nhập, session, JWT và phân quyền cho Admin, Nhân viên, Khách hàng.

---

### Backend cần làm

Tạo module:

```bash
nest g module auth
nest g controller auth
nest g service auth

nest g module users
nest g controller users
nest g service users
```

Chức năng backend:

- `POST /auth/login`
- `GET /auth/me`
- Hash password bằng bcrypt.
- Kiểm tra user đang `ACTIVE`.
- Trả về access token.
- Tạo `JwtAuthGuard`.
- Tạo `RolesGuard`.
- Tạo decorator `@Roles()`.
- Tạo decorator `@CurrentUser()`.
- Tạo `PermissionsGuard` nếu cần phân quyền chi tiết.
- Tự động ghi nhận chấm công khi nhân viên đăng nhập.

### API backend cần có

```txt
POST /auth/login
GET  /auth/me
POST /auth/logout
GET  /users/me
```

### DTO backend cần có

```txt
LoginDto
CreateUserDto
UpdateUserDto
```

### Frontend cần làm

Tạo cấu trúc NextAuth:

```txt
frontend/app/api/auth/[...nextauth]/route.ts
frontend/lib/auth.ts
frontend/lib/api.ts
frontend/middleware.ts
```

Cấu hình NextAuth:

- Credentials Provider.
- Gọi `POST /auth/login`.
- Lưu `accessToken`, `role`, `userId`, `name`, `email`.
- Redirect theo role.

### UI cần làm

#### Trang đăng nhập

```txt
/app/login
```

Giao diện gồm:

- Card đăng nhập.
- Input email hoặc phone.
- Input password.
- Button đăng nhập.
- Hiển thị lỗi đăng nhập.
- Điều hướng theo vai trò.

#### Layout bảo vệ route

```txt
/app/admin/layout.tsx
/app/staff/layout.tsx
/app/(customer)/layout.tsx
```

### Điều hướng theo vai trò

```txt
ADMIN    -> /admin/dashboard
STAFF    -> /staff/orders
CUSTOMER -> /products
```

### Checklist hoàn thành

```txt
[ ] Backend login API
[ ] Backend me API
[ ] JWT Guard
[ ] Roles Guard
[ ] Decorator CurrentUser
[ ] Decorator Roles
[ ] NextAuth Credentials Provider
[ ] Trang login UI
[ ] Middleware bảo vệ route
[ ] Redirect theo role
[ ] Nhân viên đăng nhập có ghi nhận chấm công
```

---

## Phase 4. Xây dựng UI foundation, layout, sidebar và dashboard khung

### Mục tiêu

Xây dựng nền giao diện chung trước khi làm từng chức năng.

### Frontend cần làm

Tạo các layout chính:

```txt
AdminLayout
StaffLayout
CustomerLayout
AuthLayout
```

### Component dùng chung

```txt
components/layouts/admin-sidebar.tsx
components/layouts/admin-header.tsx
components/layouts/staff-sidebar.tsx
components/layouts/customer-header.tsx
components/shared/page-header.tsx
components/shared/data-table.tsx
components/shared/confirm-dialog.tsx
components/shared/status-badge.tsx
components/shared/loading-state.tsx
components/shared/empty-state.tsx
```

### Sidebar Admin

Menu admin:

```txt
Dashboard
Sản phẩm
Nhân viên
Khách hàng
Doanh thu
Khu vực giao hàng
Khuyến mãi
Đơn hàng
Cài đặt
```

Icon gợi ý:

```txt
Dashboard: LayoutDashboard
Sản phẩm: Package
Nhân viên: Users
Khách hàng: UserRound
Doanh thu: ChartColumn
Khu vực giao hàng: MapPin
Khuyến mãi: TicketPercent
Đơn hàng: ShoppingCart
Cài đặt: Settings
```

### Sidebar Nhân viên

```txt
Đơn hàng
Đặt tại chỗ
Chấm công
```

### Header khách hàng

```txt
Logo
Danh sách sản phẩm
Giỏ hàng
Đơn hàng
Lịch sử mua hàng
Tài khoản
AI tư vấn
```

### Backend cần làm

Phase này backend chỉ cần bảo đảm API `/auth/me` hoạt động tốt để frontend hiển thị thông tin người dùng.

### Checklist hoàn thành

```txt
[ ] Admin layout
[ ] Staff layout
[ ] Customer layout
[ ] Sidebar admin
[ ] Sidebar staff
[ ] Header customer
[ ] Component PageHeader
[ ] Component DataTable dùng chung
[ ] Component ConfirmDialog
[ ] Component StatusBadge
[ ] Responsive mobile cơ bản
```

---

## Phase 5. Quản lý danh mục và sản phẩm

### Mục tiêu

Xây dựng CRUD danh mục và sản phẩm cho admin.

---

### Backend cần làm

Tạo module:

```bash
nest g module categories
nest g controller categories
nest g service categories

nest g module products
nest g controller products
nest g service products
```

### API category

```txt
GET    /categories
POST   /categories
GET    /categories/:id
PATCH  /categories/:id
DELETE /categories/:id
```

### API product

```txt
GET    /products
POST   /products
GET    /products/:id
PATCH  /products/:id
DELETE /products/:id
PATCH  /products/:id/status
```

### Query sản phẩm cần hỗ trợ

```txt
search
categoryId
status
page
limit
sortBy
sortOrder
```

### Backend nghiệp vụ cần có

- Tạo slug tự động từ tên sản phẩm.
- Không xoá cứng sản phẩm, dùng `deletedAt` hoặc status `DELETED`.
- Kiểm tra giá không âm.
- Kiểm tra tồn kho không âm.
- Trả về danh sách có phân trang.
- Chỉ admin hoặc nhân viên có quyền mới được thêm/sửa/xoá.

### Frontend cần làm

Trang admin:

```txt
/admin/categories
/admin/products
/admin/products/new
/admin/products/[id]/edit
```

### UI trang sản phẩm

Các thành phần UI:

- Page title.
- Button thêm sản phẩm.
- Ô tìm kiếm.
- Select lọc danh mục.
- Select lọc trạng thái.
- Data table.
- Dropdown action: xem, sửa, xoá, đổi trạng thái.
- Dialog xác nhận xoá.
- Form thêm/sửa sản phẩm.

### Form sản phẩm

Trường cần có:

```txt
Tên sản phẩm
Slug
Danh mục
Mô tả
Giá
Tồn kho
Trạng thái
Hình ảnh
Sản phẩm nổi bật
```

### shadcn/ui component cần dùng

```txt
Button
Input
Textarea
Select
Form
Dialog
DropdownMenu
Table
Badge
Card
```

### Checklist hoàn thành

```txt
[ ] API CRUD category
[ ] API CRUD product
[ ] Validate DTO
[ ] Phân quyền admin/staff
[ ] Trang danh sách category
[ ] Trang danh sách product
[ ] Form thêm sản phẩm
[ ] Form sửa sản phẩm
[ ] Xoá mềm sản phẩm
[ ] Tìm kiếm, lọc, phân trang
```

---

## Phase 5.1. Bổ sung upload ảnh sản phẩm bằng Cloudflare R2

### Mục tiêu

Bổ sung chức năng upload ảnh sản phẩm lên Cloudflare R2. Database không lưu trực tiếp file ảnh, chỉ lưu URL ảnh vào trường `imageUrl` hoặc bảng `product_images`.

### Backend cần làm

- Cài `@aws-sdk/client-s3` và `multer`.
- Tạo module `uploads`.
- Tạo `R2Service` để upload ảnh lên Cloudflare R2.
- Tạo API `POST /uploads/product-images`.
- Chỉ cho phép upload `jpg`, `jpeg`, `png`, `webp`.
- Giới hạn dung lượng ảnh, ví dụ tối đa 5MB.
- Sau khi upload thành công, trả về `imageUrl`.

### Frontend cần làm

- Bổ sung upload ảnh trong form thêm/sửa sản phẩm.
- Hiển thị preview ảnh.
- Khi upload thành công, lưu `imageUrl`.
- Khi tạo/sửa sản phẩm, gửi `imageUrl` hoặc danh sách `images` lên backend.

### Database

- Không lưu file ảnh trực tiếp vào MySQL.
- Chỉ lưu URL ảnh trong `Product.imageUrl` hoặc `ProductImage.imageUrl`.

### Checklist

[ ] Cấu hình Cloudflare R2  
[ ] Thêm biến môi trường R2  
[ ] Tạo uploads module  
[ ] Tạo API upload ảnh sản phẩm  
[ ] Upload ảnh lên R2 thành công  
[ ] Lưu URL ảnh vào database  
[ ] Hiển thị ảnh sản phẩm từ R2 trên frontend

## Phase 6. Quản lý nhân viên, quyền hạn và chấm công

### Mục tiêu

Admin quản lý nhân viên, cấp quyền và xem lịch sử chấm công.

---

### Backend cần làm

Tạo module:

```bash
nest g module staff
nest g controller staff
nest g service staff

nest g module attendances
nest g controller attendances
nest g service attendances
```

### API staff

```txt
GET    /staff
POST   /staff
GET    /staff/:id
PATCH  /staff/:id
DELETE /staff/:id
PATCH  /staff/:id/status
PATCH  /staff/:id/permissions
```

### API attendance

```txt
GET  /attendances
GET  /attendances/my
POST /attendances/check-in
POST /attendances/check-out
```

### Nghiệp vụ chấm công

- Khi staff đăng nhập thành công, tự tạo bản ghi check-in nếu chưa có ca đang mở trong ngày.
- Khi staff đăng xuất hoặc bấm kết thúc ca, cập nhật check-out.
- Tính tổng phút làm việc.
- Admin xem được lịch sử chấm công.
- Staff chỉ xem được lịch sử của chính mình.

### Frontend cần làm

Trang admin:

```txt
/admin/staff
/admin/staff/new
/admin/staff/[id]/edit
/admin/staff/[id]/permissions
/admin/staff/attendances
```

Trang nhân viên:

```txt
/staff/attendance
```

### UI trang quản lý nhân viên

- Data table nhân viên.
- Bộ lọc trạng thái.
- Button thêm nhân viên.
- Form thêm/sửa nhân viên.
- Dialog khoá/mở tài khoản.
- Trang cấp quyền dạng checkbox group.

### Permission đề xuất

```txt
product.read
product.create
product.update
product.delete

order.read
order.update
order.cancel_item

pos.create_order

customer.read
customer.update

revenue.read
```

### Checklist hoàn thành

```txt
[ ] API CRUD staff
[ ] API cấp quyền nhân viên
[ ] API chấm công
[ ] Tự check-in khi staff login
[ ] UI danh sách nhân viên
[ ] UI form nhân viên
[ ] UI phân quyền
[ ] UI lịch sử chấm công
[ ] Staff xem chấm công cá nhân
```

---

## Phase 7. Quản lý khách hàng, VIP, địa chỉ giao hàng và khu vực giao hàng

### Mục tiêu

Xây dựng nhóm chức năng quản lý khách hàng và địa chỉ giao hàng.

---

### Backend cần làm

Tạo module:

```bash
nest g module customers
nest g controller customers
nest g service customers

nest g module delivery-zones
nest g controller delivery-zones
nest g service delivery-zones

nest g module addresses
nest g controller addresses
nest g service addresses
```

### API customer

```txt
GET   /customers
GET   /customers/:id
PATCH /customers/:id
PATCH /customers/:id/vip
GET   /customers/:id/orders
```

### API delivery zone

```txt
GET    /delivery-zones
POST   /delivery-zones
GET    /delivery-zones/:id
PATCH  /delivery-zones/:id
DELETE /delivery-zones/:id
PATCH  /delivery-zones/:id/status
```

### API address

```txt
GET    /addresses/my
POST   /addresses
PATCH  /addresses/:id
DELETE /addresses/:id
PATCH  /addresses/:id/default
```

### Nghiệp vụ cần có

- Khách đăng nhập phải chọn địa chỉ trước khi đặt hàng.
- Địa chỉ phải thuộc khu vực giao hàng đang active.
- Mỗi khách có thể có nhiều địa chỉ.
- Chỉ một địa chỉ mặc định.
- Admin có thể đánh dấu khách hàng VIP.
- Khách VIP có thể được áp dụng khuyến mãi riêng trong phase khuyến mãi.

### Frontend cần làm

Trang admin:

```txt
/admin/customers
/admin/customers/[id]
/admin/delivery-zones
```

Trang khách hàng:

```txt
/profile
/profile/addresses
```

### UI cần làm

#### Admin customers

- Bảng khách hàng.
- Lọc khách VIP.
- Xem tổng đơn hàng.
- Xem tổng chi tiêu.
- Toggle VIP.
- Xem lịch sử mua hàng.

#### Delivery zones

- Bảng khu vực giao hàng.
- Form thêm/sửa khu vực.
- Bật/tắt khu vực.
- Nhập phí giao hàng.

#### Customer profile

- Form thông tin cá nhân.
- Danh sách địa chỉ.
- Form thêm địa chỉ.
- Chọn địa chỉ mặc định.

### Checklist hoàn thành

```txt
[ ] API customer
[ ] API VIP customer
[ ] API delivery zone
[ ] API address
[ ] UI quản lý khách hàng
[ ] UI chi tiết khách hàng
[ ] UI quản lý khu vực giao hàng
[ ] UI khách hàng sửa thông tin
[ ] UI khách hàng quản lý địa chỉ
[ ] Bắt buộc chọn địa chỉ khi đặt hàng
```

---

## Phase 8. Trang danh sách sản phẩm khách hàng và giỏ hàng

### Mục tiêu

Khách hàng xem sản phẩm, thêm vào giỏ hàng và thay đổi số lượng.

---

### Backend cần làm

Tạo module:

```bash
nest g module carts
nest g controller carts
nest g service carts
```

### API public products

```txt
GET /public/products
GET /public/products/:slug
GET /public/categories
```

### API cart

```txt
GET    /cart
POST   /cart/items
PATCH  /cart/items/:id
DELETE /cart/items/:id
DELETE /cart/clear
```

### Nghiệp vụ giỏ hàng

- Khách đăng nhập: cart gắn với `customerId`.
- Khách chưa đăng nhập: cart gắn với `sessionId`.
- Khi đăng nhập có thể merge cart session vào cart user.
- Không cho thêm sản phẩm inactive hoặc out of stock.
- Tăng giảm số lượng phải kiểm tra tồn kho.

### Frontend cần làm

Trang khách hàng:

```txt
/products
/products/[slug]
/cart
```

### UI sản phẩm

- Grid sản phẩm.
- Card sản phẩm.
- Ảnh sản phẩm.
- Giá.
- Trạng thái còn hàng/hết hàng.
- Button thêm vào giỏ.
- Bộ lọc danh mục.
- Tìm kiếm sản phẩm.

### UI giỏ hàng

- Danh sách sản phẩm.
- Button tăng/giảm số lượng.
- Button xoá item.
- Tổng tiền tạm tính.
- Button tiếp tục đặt hàng.
- Empty state nếu giỏ hàng rỗng.

### Checklist hoàn thành

```txt
[ ] API public products
[ ] API cart
[ ] Cart cho khách đăng nhập
[ ] Cart cho khách chưa đăng nhập
[ ] Merge cart sau đăng nhập
[ ] UI danh sách sản phẩm
[ ] UI chi tiết sản phẩm
[ ] UI giỏ hàng
[ ] Tăng/giảm số lượng
[ ] Xoá item khỏi giỏ
```

---

## Phase 9. Đặt hàng, đơn hàng và lịch sử đơn hàng

### Mục tiêu

Khách hàng tạo đơn hàng, theo dõi đơn hàng, huỷ đơn và xem lịch sử mua hàng.

---

### Backend cần làm

Tạo module:

```bash
nest g module orders
nest g controller orders
nest g service orders
```

### API order cho khách hàng

```txt
POST /orders
GET  /orders/my
GET  /orders/my/:id
POST /orders/:id/cancel
```

### API order cho admin/staff

```txt
GET   /orders
GET   /orders/:id
PATCH /orders/:id/status
POST  /orders/:id/cancel
POST  /orders/:id/items/:itemId/cancel
```

### Nghiệp vụ tạo đơn hàng

- Lấy sản phẩm từ giỏ hàng.
- Kiểm tra giá sản phẩm tại thời điểm đặt.
- Snapshot tên sản phẩm và giá vào `order_items`.
- Kiểm tra địa chỉ giao hàng.
- Kiểm tra khu vực giao hàng active.
- Tính tổng tiền.
- Áp dụng phí giao hàng.
- Tạo `order_histories`.
- Clear cart sau khi tạo đơn thành công.

### Trạng thái đơn hàng

```txt
PENDING     -> Chờ xác nhận
CONFIRMED   -> Đã xác nhận
PREPARING   -> Đang chuẩn bị
READY       -> Sẵn sàng giao / nhận
DELIVERING  -> Đang giao
COMPLETED   -> Hoàn thành
CANCELLED   -> Đã huỷ
```

### UI khách hàng

```txt
/checkout
/orders
/orders/[id]
/history
```

### UI admin/staff

```txt
/admin/orders
/admin/orders/[id]
/staff/orders
/staff/orders/[id]
```

### UI cần làm

#### Checkout

- Hiển thị sản phẩm.
- Chọn địa chỉ giao hàng.
- Hiển thị phí giao hàng.
- Nhập ghi chú.
- Chọn phương thức thanh toán.
- Button đặt hàng.

#### Theo dõi đơn hàng

- Timeline trạng thái đơn.
- Danh sách sản phẩm.
- Tổng tiền.
- Địa chỉ giao hàng.
- Nút huỷ nếu còn được huỷ.

#### Staff order management

- Danh sách đơn mới.
- Cập nhật trạng thái.
- Huỷ từng sản phẩm trong đơn.
- Lưu lý do huỷ.

### Checklist hoàn thành

```txt
[ ] API tạo đơn hàng
[ ] API đơn hàng của tôi
[ ] API chi tiết đơn hàng
[ ] API huỷ đơn
[ ] API cập nhật trạng thái đơn
[ ] API huỷ sản phẩm trong đơn
[ ] Lưu lịch sử đơn hàng
[ ] UI checkout
[ ] UI theo dõi đơn hàng
[ ] UI lịch sử mua hàng
[ ] UI staff xử lý đơn hàng
```

---

## Phase 10. Thanh toán QR, PayOS và tiền mặt

### Mục tiêu

Tích hợp thanh toán bằng mã QR, xử lý webhook và hỗ trợ thanh toán tiền mặt có tính tiền thối lại.

---

### Backend cần làm

Tạo module:

```bash
nest g module payments
nest g controller payments
nest g service payments
```

### API payment

```txt
POST /payments/create-qr
POST /payments/payos/webhook
GET  /payments/order/:orderId
POST /payments/cash
```

### Env cần có

```env
PAYOS_CLIENT_ID=""
PAYOS_API_KEY=""
PAYOS_CHECKSUM_KEY=""
PAYMENT_RETURN_URL="http://localhost:3000/orders"
PAYMENT_CANCEL_URL="http://localhost:3000/checkout"
```

### Nghiệp vụ QR

- Khi khách chọn QR, backend tạo payment.
- Gọi PayOS hoặc service QR.
- Lưu `checkoutUrl`, `qrCodeUrl`, `transactionId`.
- Khi webhook thành công:
  - Verify checksum.
  - Tìm payment theo provider reference.
  - Cập nhật payment thành `PAID`.
  - Cập nhật đơn hàng nếu đủ điều kiện.
  - Ghi `payment_logs`.
  - Gửi email thông báo nếu cần.

### Nghiệp vụ tiền mặt

- Khi nhân viên đặt tại chỗ:
  - Nhập tổng tiền khách đưa.
  - Hệ thống tính `changeAmount = cashReceived - totalAmount`.
  - Nếu tiền khách đưa nhỏ hơn tổng tiền thì báo lỗi.
  - Lưu vào order.

### Frontend cần làm

Trang:

```txt
/checkout/payment
/orders/[id]/payment
/staff/pos
```

### UI thanh toán QR

- Hiển thị mã QR.
- Hiển thị số tiền cần thanh toán.
- Hiển thị mã đơn hàng.
- Button kiểm tra trạng thái thanh toán.
- Thông báo sau khi thanh toán thành công.

### UI tiền mặt

- Input số tiền khách đưa.
- Hiển thị tổng tiền.
- Hiển thị tiền thối lại.
- Button xác nhận thanh toán.

### Checklist hoàn thành

```txt
[ ] API tạo QR payment
[ ] API webhook PayOS
[ ] Verify webhook
[ ] Payment logs
[ ] Cập nhật đơn hàng sau thanh toán
[ ] UI hiển thị QR
[ ] UI kiểm tra trạng thái thanh toán
[ ] API thanh toán tiền mặt
[ ] UI nhập tiền khách đưa
[ ] Tính tiền thối lại
```

---

## Phase 11. Nhân viên đặt món tại chỗ POS

### Mục tiêu

Xây dựng giao diện đặt món tại chỗ cho nhân viên.

---

### Backend cần làm

Có thể dùng lại module orders và payments, bổ sung endpoint:

```txt
POST /staff/pos/orders
GET  /staff/pos/products
```

### Nghiệp vụ POS

- Nhân viên chọn sản phẩm.
- Thêm vào đơn tại chỗ.
- Tăng giảm số lượng.
- Xoá sản phẩm khỏi đơn.
- Chọn phương thức thanh toán:
  - Tiền mặt.
  - QR.
- Nếu tiền mặt thì nhập số tiền khách đưa.
- Nếu QR thì tạo mã thanh toán.
- Đơn hàng có `orderType = DINE_IN` hoặc `PICKUP`.

### Frontend cần làm

Trang:

```txt
/staff/pos
```

### UI POS

Bố cục đề xuất:

```txt
Bên trái:
- Danh mục sản phẩm
- Danh sách sản phẩm dạng grid

Bên phải:
- Giỏ hàng tại quầy
- Tổng tiền
- Tiền khách đưa
- Tiền thối lại
- Button tạo đơn
- Button thanh toán
```

### Checklist hoàn thành

```txt
[ ] API sản phẩm cho POS
[ ] API tạo đơn POS
[ ] UI POS hai cột
[ ] Thêm sản phẩm vào đơn
[ ] Sửa số lượng
[ ] Xoá sản phẩm
[ ] Thanh toán tiền mặt
[ ] Thanh toán QR
[ ] Lưu staffId vào đơn hàng
```

---

## Phase 12. Khuyến mãi và khách hàng VIP

### Mục tiêu

Xây dựng chức năng khuyến mãi, áp dụng mã giảm giá và ưu đãi khách VIP.

---

### Backend cần làm

Tạo module:

```bash
nest g module promotions
nest g controller promotions
nest g service promotions
```

### API promotion

```txt
GET    /promotions
POST   /promotions
GET    /promotions/:id
PATCH  /promotions/:id
DELETE /promotions/:id
POST   /promotions/apply
```

### Nghiệp vụ khuyến mãi

- Mã khuyến mãi phải active.
- Mã phải còn hạn.
- Mã chưa vượt quá số lần sử dụng.
- Đơn hàng phải đạt giá trị tối thiểu nếu có.
- Có thể giới hạn chỉ khách VIP dùng được.
- Lưu lịch sử sử dụng mã.

### Frontend cần làm

Trang admin:

```txt
/admin/promotions
/admin/promotions/new
/admin/promotions/[id]/edit
```

Trang khách hàng:

```txt
/cart
/checkout
```

### UI admin promotion

- Bảng mã khuyến mãi.
- Form tạo mã.
- Loại giảm:
  - Phần trăm.
  - Số tiền cố định.
- Ngày bắt đầu.
- Ngày kết thúc.
- Giới hạn lượt dùng.
- Điều kiện đơn tối thiểu.
- Chỉ áp dụng cho VIP.

### UI khách hàng

- Input nhập mã khuyến mãi.
- Button áp dụng.
- Hiển thị số tiền được giảm.
- Hiển thị lỗi nếu mã không hợp lệ.

### Checklist hoàn thành

```txt
[ ] API CRUD promotion
[ ] API apply promotion
[ ] Kiểm tra thời hạn mã
[ ] Kiểm tra số lượt dùng
[ ] Kiểm tra đơn tối thiểu
[ ] Hỗ trợ khách VIP
[ ] UI admin promotion
[ ] UI áp dụng mã ở checkout
[ ] Lưu promotion usage
```

---

## Phase 13. Dashboard doanh thu và báo cáo

### Mục tiêu

Admin xem doanh thu theo ngày, tuần, tháng, năm và các thống kê kinh doanh.

---

### Backend cần làm

Tạo module:

```bash
nest g module revenue
nest g controller revenue
nest g service revenue
```

### API revenue

```txt
GET /revenue/summary
GET /revenue/daily
GET /revenue/weekly
GET /revenue/monthly
GET /revenue/yearly
GET /revenue/top-products
GET /revenue/order-stats
```

### Dữ liệu cần thống kê

- Tổng doanh thu.
- Tổng đơn hàng.
- Số đơn hoàn thành.
- Số đơn huỷ.
- Doanh thu theo ngày.
- Doanh thu theo tuần.
- Doanh thu theo tháng.
- Doanh thu theo năm.
- Top sản phẩm bán chạy.
- Tỷ lệ phương thức thanh toán.

### Frontend cần làm

Trang:

```txt
/admin/dashboard
/admin/revenue
```

### UI dashboard

- Card tổng doanh thu.
- Card số đơn hàng.
- Card đơn hoàn thành.
- Card đơn bị huỷ.
- Biểu đồ doanh thu.
- Biểu đồ top sản phẩm.
- Bộ lọc thời gian.
- Export CSV nếu cần.

### Component dùng

```txt
Card
Tabs
Select
DatePicker
Recharts LineChart
Recharts BarChart
Recharts PieChart
```

### Checklist hoàn thành

```txt
[ ] API revenue summary
[ ] API revenue daily
[ ] API revenue weekly
[ ] API revenue monthly
[ ] API revenue yearly
[ ] API top products
[ ] UI dashboard cards
[ ] UI biểu đồ doanh thu
[ ] UI bộ lọc thời gian
```

---

## Phase 14. AI tư vấn khách hàng chọn món

### Mục tiêu

Tích hợp AI để tư vấn món ăn cho khách hàng dựa trên nhu cầu nhập vào.

---

### Backend cần làm

Tạo module:

```bash
nest g module ai
nest g controller ai
nest g service ai
```

### API AI

```txt
POST /ai/recommend-products
```

### Request mẫu

```json
{
  "message": "Tôi muốn món nhẹ, ít ngọt, giá dưới 50000"
}
```

### Response mẫu

```json
{
  "reply": "Bạn có thể chọn trà sữa ít đường hoặc đồ ăn nhẹ...",
  "products": [
    {
      "id": "product_id",
      "name": "Trà sữa ít đường",
      "price": 45000
    }
  ]
}
```

### Nghiệp vụ AI

- Lấy danh sách sản phẩm active.
- Gửi thông tin sản phẩm cho AI.
- AI phân tích nhu cầu khách hàng.
- Trả về gợi ý sản phẩm phù hợp.
- Lưu log vào `ai_recommendation_logs`.
- Không gợi ý sản phẩm hết hàng hoặc inactive.

### Frontend cần làm

Trang hoặc component:

```txt
/components/customer/ai-chat-widget.tsx
/products
```

### UI AI

- Nút mở chat AI.
- Khung chat nhỏ ở góc màn hình.
- Input nhập nhu cầu.
- Danh sách món được gợi ý.
- Button thêm món vào giỏ.

### Checklist hoàn thành

```txt
[ ] API AI recommendation
[ ] Lấy sản phẩm active đưa vào context
[ ] Không gợi ý sản phẩm hết hàng
[ ] Lưu AI log
[ ] UI chat AI
[ ] Gợi ý sản phẩm
[ ] Thêm sản phẩm từ AI vào giỏ
```

---

## Phase 15. Email, audit log và thông báo hệ thống

### Mục tiêu

Bổ sung email thông báo và lưu nhật ký hành động quan trọng.

---

### Backend cần làm

Tạo module:

```bash
nest g module mail
nest g service mail

nest g module audit-logs
nest g controller audit-logs
nest g service audit-logs
```

### Email cần gửi

- Tạo tài khoản nhân viên.
- Đặt hàng thành công.
- Thanh toán thành công.
- Đơn hàng bị huỷ.
- Đơn hàng hoàn thành.

### Audit log cần lưu

- Admin tạo/sửa/xoá sản phẩm.
- Admin tạo/sửa/xoá nhân viên.
- Admin cấp quyền.
- Nhân viên huỷ sản phẩm trong đơn.
- Admin đổi trạng thái khu vực giao hàng.
- Admin tạo/sửa/xoá khuyến mãi.

### Frontend cần làm

Trang admin:

```txt
/admin/audit-logs
```

### Checklist hoàn thành

```txt
[ ] MailService
[ ] Email đặt hàng thành công
[ ] Email thanh toán thành công
[ ] Email huỷ đơn
[ ] Email tạo tài khoản nhân viên
[ ] AuditLogService
[ ] Lưu audit log cho hành động quan trọng
[ ] UI xem audit logs
```

---

## Phase 16. Kiểm thử, seed dữ liệu, tối ưu và hoàn thiện UI

### Mục tiêu

Kiểm thử toàn bộ hệ thống và hoàn thiện trải nghiệm người dùng.

---

### Backend cần kiểm thử

- Auth.
- RBAC.
- CRUD sản phẩm.
- CRUD nhân viên.
- CRUD khách hàng.
- Địa chỉ giao hàng.
- Giỏ hàng.
- Đơn hàng.
- Thanh toán QR.
- Webhook.
- Doanh thu.
- AI.

### Frontend cần kiểm thử

- Responsive desktop/mobile.
- Form validation.
- Loading state.
- Empty state.
- Error state.
- Toast thông báo.
- Redirect theo role.
- Sidebar active state.
- Data table phân trang/lọc/tìm kiếm.

### Seed dữ liệu hoàn chỉnh

Cần có:

- 1 admin.
- 3 nhân viên.
- 5 khách hàng.
- 4 danh mục.
- 20 sản phẩm.
- 5 khu vực giao hàng.
- 5 mã khuyến mãi.
- 20 đơn hàng mẫu.
- Payment mẫu.
- Attendance mẫu.

### Checklist hoàn thành

```txt
[ ] Test backend API bằng Postman/Bruno
[ ] Test frontend bằng browser
[ ] Test role admin
[ ] Test role staff
[ ] Test role customer
[ ] Test khách không đăng nhập
[ ] Test thanh toán QR
[ ] Test tiền mặt và tiền thối
[ ] Test webhook
[ ] Test doanh thu
[ ] Test AI tư vấn
[ ] Hoàn thiện responsive
[ ] Hoàn thiện loading/empty/error state
```

---

# PHẦN C. THỨ TỰ TRIỂN KHAI KHUYÊN DÙNG

Không nên yêu cầu AI code toàn bộ hệ thống trong một lần. Nên đi theo thứ tự sau:

```txt
1. Phase 1: Khởi tạo project
2. Phase 2: Database + Prisma
3. Phase 3: Auth + RBAC + NextAuth
4. Phase 4: UI foundation + layout
5. Phase 5: Category + Product
6. Phase 6: Staff + Permission + Attendance
7. Phase 7: Customer + Address + Delivery Zone
8. Phase 8: Product listing + Cart
9. Phase 9: Order + Order History
10. Phase 10: Payment QR + Cash
11. Phase 11: Staff POS
12. Phase 12: Promotion + VIP
13. Phase 13: Revenue Dashboard
14. Phase 14: AI Recommendation
15. Phase 15: Email + Audit Log
16. Phase 16: Testing + Optimization
```

---

# PHẦN D. PROMPT DÙNG FILE NÀY VỚI AI CODE

## 1. Prompt phân tích trước khi code

Dùng prompt này đầu tiên:

```txt
Đọc kỹ 2 file markdown tôi cung cấp:

1. File mô tả hệ thống gốc.
2. File kế hoạch phát triển chi tiết.

Vai trò:
Bạn là Senior Fullstack Developer và Technical Architect.

Yêu cầu:
1. Phân tích toàn bộ hệ thống.
2. Tóm tắt lại kiến trúc tổng thể.
3. Kiểm tra xem database schema có cần chỉnh sửa gì không.
4. Kiểm tra thứ tự các phase có hợp lý không.
5. Chưa viết code.
6. Chỉ đưa ra nhận xét, rủi ro kỹ thuật và đề xuất chỉnh sửa nếu có.
```

---

## 2. Prompt triển khai Phase 1

```txt
Đọc kỹ file mô tả hệ thống gốc và file kế hoạch phát triển chi tiết.

Bây giờ chỉ triển khai Phase 1: Khởi tạo dự án frontend và backend.

Yêu cầu:
1. Tạo cấu trúc thư mục dự án.
2. Khởi tạo frontend bằng Next.js, TypeScript, Tailwind CSS.
3. Cài shadcn/ui và các thư viện frontend cần thiết.
4. Khởi tạo backend bằng NestJS.
5. Cài Prisma, MySQL, JWT, bcrypt, validation.
6. Tạo file .env.example cho frontend và backend.
7. Không triển khai chức năng ngoài Phase 1.
8. Sau khi hoàn thành, liệt kê các file đã tạo/sửa và lệnh cần chạy.
```

---

## 3. Prompt triển khai Phase 2

```txt
Tiếp tục dự án hiện tại.

Chỉ triển khai Phase 2: Thiết kế database và Prisma migration.

Yêu cầu:
1. Viết schema.prisma hoàn chỉnh dựa trên file kế hoạch phát triển.
2. Tạo các enum cần thiết.
3. Tạo các model chính: User, Permission, Product, Category, Cart, Order, Payment, Promotion, DeliveryZone, StaffAttendance, AuditLog.
4. Tạo PrismaService trong NestJS.
5. Tạo seed dữ liệu ban đầu gồm admin, danh mục, sản phẩm mẫu, khu vực giao hàng.
6. Tạo hướng dẫn chạy migrate và seed.
7. Không triển khai UI ở phase này.
```

---

## 4. Prompt triển khai các phase tiếp theo

Mẫu prompt dùng cho mọi phase:

```txt
Tiếp tục dự án hiện tại.

Chỉ triển khai Phase [SỐ PHASE]: [TÊN PHASE] theo file kế hoạch phát triển chi tiết.

Yêu cầu bắt buộc:
1. Đọc lại đúng phần Phase [SỐ PHASE] trong file markdown.
2. Chỉ code đúng phạm vi phase này.
3. Nếu cần chỉnh database, cập nhật schema.prisma và tạo migration tương ứng.
4. Backend phải có module, controller, service, DTO và validation.
5. API phải có phân quyền phù hợp.
6. Frontend phải có page, component, form, table và UI bằng shadcn/ui nếu phase yêu cầu.
7. Phải xử lý loading state, error state và empty state.
8. Sau khi code xong, liệt kê:
   - File đã tạo.
   - File đã sửa.
   - API đã thêm.
   - UI đã thêm.
   - Lệnh cần chạy.
   - Checklist test thủ công.
9. Không tự ý làm sang phase khác.
```

---

## 5. Prompt kiểm tra sau mỗi phase

```txt
Hãy review toàn bộ code vừa triển khai cho Phase [SỐ PHASE].

Yêu cầu:
1. Kiểm tra lỗi TypeScript.
2. Kiểm tra lỗi Prisma schema.
3. Kiểm tra lỗi import/export.
4. Kiểm tra API có đúng endpoint không.
5. Kiểm tra frontend có gọi đúng API không.
6. Kiểm tra phân quyền có đúng vai trò không.
7. Kiểm tra UI có đủ loading, empty và error state không.
8. Nếu có lỗi, hãy sửa trực tiếp.
9. Không thêm chức năng ngoài phase hiện tại.
```

---

## 6. Prompt yêu cầu AI không phá code cũ

```txt
Trước khi chỉnh sửa, hãy đọc lại cấu trúc dự án hiện tại.

Quy tắc:
1. Không xoá code đang hoạt động nếu không cần thiết.
2. Không đổi tên route, model, enum hoặc API nếu không có lý do rõ ràng.
3. Nếu bắt buộc đổi, phải giải thích trước.
4. Không tạo trùng module.
5. Không tạo trùng component.
6. Không hard-code dữ liệu nếu đã có API.
7. Không bỏ qua validation.
8. Không bỏ qua phân quyền.
9. Không bỏ qua xử lý lỗi.
```

---

# PHẦN E. HƯỚNG DẪN SỬ DỤNG FILE NÀY

## Bước 1. Đặt file vào thư mục docs

Trong project, tạo thư mục:

```bash
mkdir docs
```

Đặt hai file vào:

```txt
docs/mo-ta-he-thong-goc.md
docs/ke-hoach-phat-trien-chi-tiet.md
```

---

## Bước 2. Đưa cả hai file cho AI

Khi dùng ChatGPT, Cursor, Claude Code, Windsurf hoặc Gemini CLI, hãy gửi cả hai file:

```txt
1. File mô tả hệ thống gốc
2. File kế hoạch phát triển chi tiết
```

Không nên chỉ gửi file kế hoạch, vì file mô tả gốc giúp AI hiểu mục tiêu nghiệp vụ tổng thể.

---

## Bước 3. Bắt AI phân tích trước, không code ngay

Prompt nên dùng:

```txt
Đọc 2 file markdown tôi cung cấp. Trước tiên chỉ phân tích kiến trúc, database, luồng chức năng và thứ tự phase. Không viết code ngay.
```

Mục tiêu là để AI hiểu đúng hệ thống trước khi sinh code.

---

## Bước 4. Triển khai từng phase

Sau khi AI phân tích xong, mới yêu cầu:

```txt
Bây giờ triển khai Phase 1.
```

Khi Phase 1 xong, kiểm tra chạy được rồi mới làm Phase 2.

Không nên nói:

```txt
Hãy code toàn bộ hệ thống.
```

Vì hệ thống lớn, AI dễ bỏ sót chức năng, sinh lỗi hoặc làm sai kiến trúc.

---

## Bước 5. Sau mỗi phase phải test

Sau mỗi phase, cần chạy:

Frontend:

```bash
cd frontend
npm run dev
```

Backend:

```bash
cd backend
npm run start:dev
```

Prisma nếu có thay đổi database:

```bash
cd backend
npx prisma format
npx prisma migrate dev --name ten_migration
npx prisma generate
```

---

## Bước 6. Ghi lỗi và yêu cầu AI sửa theo phạm vi phase

Nếu có lỗi, không nên yêu cầu sửa chung chung. Hãy gửi lỗi kèm prompt:

```txt
Đây là lỗi khi chạy Phase [SỐ PHASE]. Hãy sửa lỗi này, không thay đổi chức năng ngoài Phase [SỐ PHASE].
```

---

# PHẦN F. LƯU Ý QUAN TRỌNG KHI PHÁT TRIỂN

## 1. Không nên làm thanh toán QR quá sớm

Thanh toán QR nên để sau khi đã có:

- User.
- Product.
- Cart.
- Order.
- Payment table.

Nếu làm QR trước, hệ thống dễ bị thiếu luồng đơn hàng.

## 2. Không nên làm AI tư vấn quá sớm

AI tư vấn nên làm sau khi có:

- Product.
- Category.
- Cart.
- API danh sách sản phẩm active.

AI cần dữ liệu sản phẩm thật để gợi ý chính xác.

## 3. Không nên làm dashboard doanh thu trước order

Doanh thu cần dữ liệu từ:

- Order.
- Payment.
- Order item.
- Product.

Vì vậy dashboard doanh thu nên làm sau payment.

## 4. Nên làm admin trước customer

Admin cần quản lý dữ liệu nền như:

- Category.
- Product.
- Staff.
- Delivery zone.
- Promotion.

Sau đó khách hàng mới có dữ liệu để xem và đặt hàng.

## 5. Phải lưu lịch sử thay vì xoá mất dữ liệu

Các dữ liệu không nên xoá cứng:

- Đơn hàng.
- Sản phẩm trong đơn hàng.
- Thanh toán.
- Lịch sử huỷ sản phẩm.
- Lịch sử chấm công.
- Audit log.

---

# PHẦN G. TIÊU CHÍ HOÀN THÀNH DỰ ÁN

Dự án được xem là hoàn thiện khi đạt các tiêu chí sau:

```txt
[ ] Admin đăng nhập được
[ ] Staff đăng nhập được
[ ] Customer đăng nhập được hoặc đặt hàng không cần đăng nhập
[ ] Admin quản lý sản phẩm được
[ ] Admin quản lý nhân viên được
[ ] Admin cấp quyền nhân viên được
[ ] Staff đăng nhập được ghi nhận chấm công
[ ] Admin quản lý khách hàng được
[ ] Admin đánh dấu khách VIP được
[ ] Admin quản lý khu vực giao hàng được
[ ] Khách hàng xem sản phẩm được
[ ] Khách hàng thêm sản phẩm vào giỏ được
[ ] Khách hàng tăng/giảm số lượng trong giỏ được
[ ] Khách hàng tạo đơn hàng được
[ ] Khách hàng theo dõi đơn hàng được
[ ] Khách hàng huỷ đơn khi còn hợp lệ được
[ ] Nhân viên xử lý đơn hàng được
[ ] Nhân viên huỷ sản phẩm trong đơn và lưu lịch sử được
[ ] Nhân viên tạo đơn tại chỗ được
[ ] Hệ thống thanh toán QR được
[ ] Hệ thống thanh toán tiền mặt và tính tiền thối được
[ ] Admin tạo khuyến mãi được
[ ] Khách hàng áp dụng khuyến mãi được
[ ] Admin xem doanh thu ngày, tuần, tháng, năm được
[ ] AI tư vấn món ăn được
[ ] Email thông báo hoạt động được
[ ] Audit log ghi nhận thao tác quan trọng
[ ] UI responsive trên desktop và mobile
[ ] API có validation và phân quyền
```

---

## Kết luận

Tài liệu này đóng vai trò là bản kế hoạch triển khai chi tiết cho hệ thống bán hàng, đặt món và thanh toán QR. Khi sử dụng với AI code, cần triển khai theo từng phase nhỏ, kiểm tra sau mỗi phase và không yêu cầu sinh toàn bộ hệ thống trong một lần. Cách làm này giúp giảm lỗi, dễ kiểm soát database, dễ kiểm tra giao diện và bảo đảm hệ thống phát triển đúng yêu cầu ban đầu.
