# Mô tả hệ thống quản lý bán hàng, đặt món và thanh toán QR

## 1. Tổng quan hệ thống

Hệ thống được xây dựng nhằm hỗ trợ hoạt động bán hàng, đặt món, quản lý đơn hàng, quản lý nhân viên, quản lý khách hàng, quản lý doanh thu và thanh toán bằng mã QR. Hệ thống gồm ba nhóm người dùng chính:

- **Quản trị viên**: quản lý toàn bộ hệ thống, bao gồm sản phẩm, nhân viên, khách hàng, doanh thu, khu vực giao hàng và khuyến mãi.
- **Nhân viên**: xử lý đơn hàng, đặt món tại chỗ, huỷ sản phẩm theo yêu cầu và hỗ trợ khách hàng.
- **Khách hàng**: xem sản phẩm, thêm vào giỏ hàng, đặt hàng, thanh toán, theo dõi đơn hàng và xem lịch sử mua hàng.

Ngoài các chức năng bán hàng cơ bản, hệ thống còn tích hợp **AI tư vấn khách hàng** để gợi ý món phù hợp theo nhu cầu, sở thích hoặc tình huống sử dụng của khách hàng.

---

## 2. Công nghệ sử dụng

### 2.1. Frontend

Frontend là phần giao diện người dùng, được xây dựng bằng các công nghệ sau:

| Công nghệ | Vai trò |
|---|---|
| **Next.js** | Framework (khung phát triển) dùng để xây dựng giao diện web, routing (định tuyến), server rendering (kết xuất phía server) và tối ưu hiệu năng |
| **TypeScript** | Giúp kiểm tra kiểu dữ liệu, giảm lỗi trong quá trình phát triển |
| **Tailwind CSS** | Framework CSS (khung CSS) dùng để xây dựng giao diện nhanh, dễ tuỳ chỉnh |
| **shadcn/ui** | Thư viện UI component (thành phần giao diện) dùng cho button, input, form, dialog, table, sidebar, card |
| **NextAuth.js** | Xác thực người dùng, quản lý session (phiên đăng nhập) và phân luồng đăng nhập |
| **TanStack Table** | Xây dựng bảng dữ liệu có tìm kiếm, lọc, sắp xếp và phân trang |
| **React Hook Form** | Xử lý form (biểu mẫu) như đăng nhập, thêm sản phẩm, sửa thông tin khách hàng |
| **Zod** | Validate (kiểm tra hợp lệ) dữ liệu nhập từ form |
| **Recharts** | Vẽ biểu đồ doanh thu theo ngày, tuần, tháng và năm |
| **lucide-react** | Cung cấp icon (biểu tượng) cho sidebar, button và menu |
| **Axios hoặc Fetch API** | Gửi request (yêu cầu) từ frontend đến backend API |

### 2.2. Backend

Backend là phần xử lý nghiệp vụ, xác thực, phân quyền và thao tác dữ liệu, được xây dựng bằng các công nghệ sau:

| Công nghệ | Vai trò |
|---|---|
| **NestJS** | Framework backend (khung backend) dùng để xây dựng REST API có cấu trúc rõ ràng |
| **TypeScript** | Giúp code backend an toàn, dễ bảo trì |
| **Prisma** | ORM (công cụ ánh xạ dữ liệu) dùng để thao tác với database |
| **MySQL** | Database (cơ sở dữ liệu) lưu thông tin người dùng, sản phẩm, đơn hàng, doanh thu |
| **JWT** | Token xác thực giữa frontend và backend |
| **RBAC** | Role-Based Access Control (phân quyền theo vai trò) cho admin, nhân viên và khách hàng |
| **REST API** | Chuẩn giao tiếp giữa frontend và backend |
| **PayOS hoặc QR Payment** | Tích hợp thanh toán bằng mã QR |
| **Nodemailer** | Gửi email thông báo đơn hàng, xác nhận thanh toán, thông tin tài khoản |
| **AI API** | Tích hợp AI tư vấn khách hàng chọn món |

---

## 3. Kiến trúc tổng thể

Hệ thống được chia thành ba lớp chính:

```txt
Client / Browser
      |
      v
Frontend - Next.js + Tailwind CSS + shadcn/ui + NextAuth.js
      |
      v
Backend - NestJS + Prisma + MySQL
      |
      v
Database - MySQL
```

Ngoài ra, hệ thống còn kết nối với các dịch vụ bên ngoài:

```txt
Backend NestJS
   |-- PayOS / QR Payment: xử lý thanh toán mã QR
   |-- Nodemailer: gửi email thông báo
   |-- AI API: tư vấn món ăn cho khách hàng
```

---

## 4. Phân quyền người dùng

Hệ thống sử dụng cơ chế **RBAC** - Role-Based Access Control (phân quyền theo vai trò). Mỗi tài khoản sẽ thuộc một vai trò nhất định.

### 4.1. Vai trò Admin

Admin có toàn quyền quản lý hệ thống, bao gồm:

- Quản lý sản phẩm.
- Quản lý nhân viên.
- Quản lý khách hàng.
- Quản lý doanh thu.
- Quản lý khu vực giao hàng.
- Quản lý khuyến mãi.
- Phân quyền nhân viên.
- Theo dõi hoạt động hệ thống.

### 4.2. Vai trò Nhân viên

Nhân viên có quyền xử lý các nghiệp vụ bán hàng:

- Đăng nhập hệ thống.
- Chấm công tự động khi đăng nhập.
- Xem danh sách sản phẩm khách hàng đã đặt.
- Huỷ sản phẩm trong đơn hàng nhưng vẫn lưu lịch sử.
- Đặt món tại chỗ cho khách hàng.
- Thêm, sửa, xoá sản phẩm trong phạm vi được cấp quyền.

### 4.3. Vai trò Khách hàng

Khách hàng có thể sử dụng hệ thống để đặt hàng:

- Xem danh sách sản phẩm.
- Sử dụng AI tư vấn chọn món.
- Đăng nhập hoặc đặt hàng không cần đăng nhập.
- Chọn địa chỉ giao hàng sau khi đăng nhập.
- Thêm sản phẩm vào giỏ hàng.
- Tăng giảm số lượng sản phẩm.
- Thanh toán bằng mã QR.
- Nhập số tiền khách đưa để nhân viên chuẩn bị tiền thừa.
- Theo dõi đơn hàng.
- Huỷ đơn hàng.
- Xem lịch sử mua hàng.
- Cập nhật thông tin cá nhân và địa chỉ giao hàng.

---

## 5. Chức năng phía quản trị

### 5.1. Trang đăng nhập quản trị

Trang đăng nhập cho phép quản trị viên truy cập vào hệ thống quản lý. Sau khi đăng nhập thành công, hệ thống kiểm tra vai trò tài khoản. Chỉ tài khoản có quyền admin mới được truy cập khu vực quản trị.

### 5.2. Trang quản lý sản phẩm

Chức năng quản lý sản phẩm cho phép admin:

- Xem danh sách sản phẩm.
- Thêm sản phẩm mới.
- Sửa thông tin sản phẩm.
- Xoá sản phẩm.
- Tìm kiếm, lọc và phân trang sản phẩm.
- Quản lý trạng thái sản phẩm.

Thông tin sản phẩm có thể bao gồm:

- Tên sản phẩm.
- Mô tả.
- Giá bán.
- Hình ảnh.
- Danh mục.
- Trạng thái còn hàng hoặc hết hàng.

### 5.3. Trang quản lý nhân viên

Admin có thể quản lý tài khoản nhân viên, bao gồm:

- Thêm nhân viên.
- Sửa thông tin nhân viên.
- Xoá nhân viên.
- Cấp quyền cho nhân viên.
- Theo dõi trạng thái hoạt động của nhân viên.

Phần quyền có thể chia theo nghiệp vụ như:

- Quyền quản lý sản phẩm.
- Quyền xử lý đơn hàng.
- Quyền đặt món tại chỗ.
- Quyền xem báo cáo doanh thu.
- Quyền quản lý khách hàng.

### 5.4. Trang quản lý khách hàng

Admin có thể xem và quản lý danh sách khách hàng:

- Xem thông tin khách hàng.
- Cập nhật trạng thái khách hàng.
- Xem lịch sử mua hàng.
- Đánh dấu khách hàng VIP.
- Tìm kiếm và lọc khách hàng.

Khách hàng VIP có thể được áp dụng ưu đãi riêng, khuyến mãi đặc biệt hoặc chính sách chăm sóc riêng.

### 5.5. Trang quản lý doanh thu

Trang doanh thu hỗ trợ admin theo dõi tình hình kinh doanh:

- Tổng doanh thu theo ngày.
- Tổng doanh thu theo tuần.
- Tổng doanh thu theo tháng.
- Tổng doanh thu theo năm.
- Biểu đồ doanh thu.
- Thống kê số lượng đơn hàng.
- Thống kê sản phẩm bán chạy.

Dữ liệu doanh thu được trực quan hóa bằng **Recharts** để giúp admin dễ theo dõi.

### 5.6. Trang quản lý địa chỉ giao hàng

Admin có thể cấu hình các khu vực được phép giao hàng:

- Thêm khu vực giao hàng.
- Sửa thông tin khu vực.
- Xoá khu vực.
- Bật hoặc tắt trạng thái hỗ trợ giao hàng.
- Thiết lập phí giao hàng theo khu vực nếu cần.

Khi khách hàng đặt hàng, hệ thống chỉ cho phép chọn các địa chỉ thuộc khu vực được hỗ trợ.

### 5.7. Trang khuyến mãi

Admin có thể tạo và quản lý chương trình khuyến mãi:

- Tạo mã giảm giá.
- Sửa mã giảm giá.
- Xoá mã giảm giá.
- Thiết lập thời gian bắt đầu và kết thúc.
- Thiết lập điều kiện áp dụng.
- Thiết lập số lượng mã tối đa.
- Thiết lập giảm theo phần trăm hoặc số tiền cố định.

---

## 6. Chức năng phía nhân viên

### 6.1. Trang đăng nhập nhân viên

Nhân viên đăng nhập vào hệ thống bằng tài khoản được admin cấp. Khi đăng nhập thành công, hệ thống ghi nhận thời gian đăng nhập để phục vụ chức năng chấm công.

Thông tin chấm công có thể bao gồm:

- Mã nhân viên.
- Thời gian đăng nhập.
- Thời gian đăng xuất.
- Tổng thời gian làm việc.
- Ngày làm việc.

### 6.2. Trang danh sách sản phẩm khách hàng đã đặt

Nhân viên có thể xem danh sách sản phẩm trong các đơn hàng của khách hàng:

- Xem đơn hàng mới.
- Xem chi tiết sản phẩm đã đặt.
- Cập nhật trạng thái xử lý.
- Huỷ sản phẩm trong đơn hàng nếu cần.

Khi huỷ sản phẩm, hệ thống không xoá hoàn toàn dữ liệu mà lưu lại lịch sử huỷ để phục vụ kiểm tra và đối soát sau này.

### 6.3. Trang nhân viên đặt tại chỗ

Chức năng này dùng cho trường hợp khách hàng mua trực tiếp tại cửa hàng. Nhân viên có thể tạo đơn hàng tại chỗ:

- Xem danh sách sản phẩm.
- Chọn sản phẩm cho khách.
- Tăng giảm số lượng.
- Thêm sản phẩm vào đơn hàng.
- Sửa sản phẩm trong đơn.
- Xoá sản phẩm khỏi đơn.
- Tạo đơn thanh toán tại quầy.
- Ghi nhận số tiền khách đưa để chuẩn bị tiền thừa.

---

## 7. Chức năng phía khách hàng

### 7.1. AI tư vấn khách hàng chọn món

Hệ thống tích hợp AI để hỗ trợ khách hàng chọn món. Khách hàng có thể nhập nhu cầu, ví dụ:

- Muốn ăn món nhẹ.
- Muốn món phù hợp cho trẻ em.
- Muốn món bán chạy.
- Muốn món giá rẻ.
- Muốn món theo khẩu vị cay, ít ngọt hoặc nhiều topping.

AI sẽ phân tích yêu cầu và gợi ý sản phẩm phù hợp từ danh sách sản phẩm đang bán.

### 7.2. Trang đăng nhập khách hàng

Khách hàng có thể đăng nhập để lưu thông tin cá nhân, địa chỉ giao hàng và lịch sử mua hàng. Tuy nhiên, hệ thống cũng có thể cho phép khách hàng đặt hàng không cần đăng nhập.

Nếu khách hàng đăng nhập thành công, hệ thống bắt buộc khách hàng chọn hoặc cập nhật địa chỉ giao hàng trước khi đặt hàng.

### 7.3. Trang danh sách sản phẩm

Khách hàng có thể xem danh sách sản phẩm đang bán:

- Xem tên sản phẩm.
- Xem hình ảnh.
- Xem giá bán.
- Xem mô tả.
- Lọc theo danh mục.
- Tìm kiếm sản phẩm.
- Thêm sản phẩm vào giỏ hàng.

### 7.4. Trang giỏ hàng

Giỏ hàng cho phép khách hàng quản lý sản phẩm trước khi đặt:

- Xem danh sách sản phẩm đã chọn.
- Tăng số lượng.
- Giảm số lượng.
- Xoá sản phẩm khỏi giỏ hàng.
- Xem tổng tiền.
- Áp dụng mã khuyến mãi nếu có.

### 7.5. Trang đơn hàng

Khách hàng có thể theo dõi trạng thái đơn hàng:

- Chờ xác nhận.
- Đang chuẩn bị.
- Đang giao hàng.
- Hoàn thành.
- Đã huỷ.

Khách hàng có thể huỷ đơn hàng nếu đơn chưa được xử lý hoặc chưa giao.

### 7.6. Trang lịch sử mua hàng

Khách hàng có thể xem lại các đơn hàng trước đây:

- Thời gian mua.
- Sản phẩm đã mua.
- Tổng tiền.
- Phương thức thanh toán.
- Trạng thái đơn hàng.

### 7.7. Trang chỉnh sửa thông tin khách hàng

Khách hàng có thể cập nhật thông tin cá nhân:

- Họ tên.
- Số điện thoại.
- Email.
- Địa chỉ giao hàng.
- Ghi chú giao hàng.

Địa chỉ giao hàng phải thuộc khu vực được hệ thống cho phép.

### 7.8. Trang thanh toán

Hệ thống hỗ trợ thanh toán bằng mã QR. Sau khi khách hàng đặt hàng, hệ thống tạo thông tin thanh toán và hiển thị mã QR để khách hàng quét.

Ngoài ra, hệ thống có thể cho phép nhập số tiền khách đưa trong trường hợp thanh toán trực tiếp tại quầy. Dựa vào tổng tiền đơn hàng, hệ thống sẽ tính số tiền cần thối lại cho khách.

Ví dụ:

```txt
Tổng tiền đơn hàng: 85.000 VNĐ
Khách đưa: 100.000 VNĐ
Tiền thối lại: 15.000 VNĐ
```

---

## 8. Luồng xử lý đăng nhập và phân quyền

### 8.1. Đăng nhập

```txt
Người dùng nhập tài khoản, mật khẩu
        |
        v
NextAuth.js xử lý đăng nhập
        |
        v
Gửi thông tin xác thực đến backend NestJS
        |
        v
Backend kiểm tra tài khoản trong MySQL
        |
        v
Trả về session / token
        |
        v
Frontend điều hướng theo vai trò
```

### 8.2. Điều hướng theo vai trò

```txt
Admin      -> /admin/dashboard
Nhân viên  -> /staff/orders
Khách hàng -> /products
```

---

## 9. Luồng đặt hàng của khách hàng

```txt
Khách hàng xem danh sách sản phẩm
        |
        v
Thêm sản phẩm vào giỏ hàng
        |
        v
Tăng / giảm số lượng
        |
        v
Chọn địa chỉ giao hàng
        |
        v
Áp dụng khuyến mãi nếu có
        |
        v
Tạo đơn hàng
        |
        v
Thanh toán QR hoặc thanh toán trực tiếp
        |
        v
Theo dõi trạng thái đơn hàng
```

---

## 10. Luồng xử lý thanh toán QR

```txt
Khách hàng tạo đơn hàng
        |
        v
Backend tạo giao dịch thanh toán
        |
        v
Hệ thống sinh mã QR
        |
        v
Khách hàng quét mã và thanh toán
        |
        v
Cổng thanh toán gửi webhook về backend
        |
        v
Backend cập nhật trạng thái đơn hàng
        |
        v
Gửi thông báo cho khách hàng / nhân viên
```

Webhook là cơ chế để cổng thanh toán tự động thông báo kết quả thanh toán về backend. Khi nhận webhook thành công, backend cập nhật trạng thái đơn hàng từ chờ thanh toán sang đã thanh toán.

---

## 11. Luồng nhân viên đặt hàng tại chỗ

```txt
Nhân viên đăng nhập
        |
        v
Hệ thống ghi nhận thời gian chấm công
        |
        v
Nhân viên mở trang đặt tại chỗ
        |
        v
Chọn sản phẩm cho khách
        |
        v
Nhập số lượng
        |
        v
Nhập số tiền khách đưa nếu thanh toán tiền mặt
        |
        v
Hệ thống tính tiền thối lại
        |
        v
Tạo đơn hàng tại quầy
```

---

## 12. Đề xuất cấu trúc database

### 12.1. Bảng users

Lưu thông tin tài khoản người dùng.

Các trường chính:

- id
- name
- email
- password
- phone
- role
- createdAt
- updatedAt

Role có thể gồm:

```txt
ADMIN
STAFF
CUSTOMER
```

### 12.2. Bảng products

Lưu thông tin sản phẩm.

Các trường chính:

- id
- name
- description
- price
- imageUrl
- categoryId
- status
- createdAt
- updatedAt

### 12.3. Bảng categories

Lưu danh mục sản phẩm.

Các trường chính:

- id
- name
- description
- createdAt
- updatedAt

### 12.4. Bảng orders

Lưu thông tin đơn hàng.

Các trường chính:

- id
- customerId
- staffId
- totalAmount
- paymentMethod
- paymentStatus
- orderStatus
- deliveryAddressId
- createdAt
- updatedAt

### 12.5. Bảng order_items

Lưu chi tiết sản phẩm trong đơn hàng.

Các trường chính:

- id
- orderId
- productId
- quantity
- price
- status
- cancelledAt
- cancelReason

### 12.6. Bảng staff_attendances

Lưu lịch sử chấm công nhân viên.

Các trường chính:

- id
- staffId
- loginAt
- logoutAt
- workingMinutes
- createdAt

### 12.7. Bảng customer_addresses

Lưu địa chỉ giao hàng của khách hàng.

Các trường chính:

- id
- customerId
- receiverName
- phone
- address
- deliveryZoneId
- isDefault
- createdAt
- updatedAt

### 12.8. Bảng delivery_zones

Lưu khu vực được phép giao hàng.

Các trường chính:

- id
- name
- description
- deliveryFee
- isActive
- createdAt
- updatedAt

### 12.9. Bảng promotions

Lưu chương trình khuyến mãi.

Các trường chính:

- id
- code
- discountType
- discountValue
- startDate
- endDate
- usageLimit
- isActive
- createdAt
- updatedAt

### 12.10. Bảng payments

Lưu thông tin thanh toán.

Các trường chính:

- id
- orderId
- provider
- amount
- qrCodeUrl
- transactionId
- status
- paidAt
- createdAt
- updatedAt

### 12.11. Bảng order_histories

Lưu lịch sử thay đổi trạng thái đơn hàng.

Các trường chính:

- id
- orderId
- actorId
- action
- oldStatus
- newStatus
- note
- createdAt

---

## 13. Đề xuất cấu trúc thư mục frontend

```txt
frontend/
├── app/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── staff/
│   │   ├── customers/
│   │   ├── revenue/
│   │   ├── delivery-zones/
│   │   └── promotions/
│   ├── staff/
│   │   ├── orders/
│   │   └── pos/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── history/
│   ├── profile/
│   ├── checkout/
│   └── login/
├── components/
│   ├── ui/
│   ├── layouts/
│   ├── tables/
│   └── forms/
├── lib/
│   ├── auth.ts
│   ├── api.ts
│   └── utils.ts
└── types/
```

---

## 14. Đề xuất cấu trúc thư mục backend

```txt
backend/
├── src/
│   ├── auth/
│   ├── users/
│   ├── products/
│   ├── categories/
│   ├── orders/
│   ├── payments/
│   ├── staff/
│   ├── attendances/
│   ├── customers/
│   ├── delivery-zones/
│   ├── promotions/
│   ├── ai/
│   ├── mail/
│   ├── prisma/
│   └── common/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── package.json
```

---

## 15. Các API chính cần xây dựng

### 15.1. Auth API

```txt
POST /auth/login
POST /auth/logout
GET  /auth/me
```

### 15.2. Product API

```txt
GET    /products
POST   /products
GET    /products/:id
PATCH  /products/:id
DELETE /products/:id
```

### 15.3. Staff API

```txt
GET    /staff
POST   /staff
PATCH  /staff/:id
DELETE /staff/:id
POST   /staff/check-in
POST   /staff/check-out
```

### 15.4. Customer API

```txt
GET   /customers
GET   /customers/:id
PATCH /customers/:id
PATCH /customers/:id/vip
```

### 15.5. Order API

```txt
GET   /orders
POST  /orders
GET   /orders/:id
PATCH /orders/:id/status
POST  /orders/:id/cancel
```

### 15.6. Payment API

```txt
POST /payments/create-qr
POST /payments/webhook
GET  /payments/:orderId
```

### 15.7. Revenue API

```txt
GET /revenue/daily
GET /revenue/weekly
GET /revenue/monthly
GET /revenue/yearly
```

### 15.8. Delivery Zone API

```txt
GET    /delivery-zones
POST   /delivery-zones
PATCH  /delivery-zones/:id
DELETE /delivery-zones/:id
```

### 15.9. Promotion API

```txt
GET    /promotions
POST   /promotions
PATCH  /promotions/:id
DELETE /promotions/:id
POST   /promotions/apply
```

### 15.10. AI API

```txt
POST /ai/recommend-products
```

---

## 16. Câu lệnh khởi tạo dự án

### 16.1. Khởi tạo frontend Next.js

```bash
npx create-next-app@latest frontend
```

Gợi ý cấu hình:

```txt
TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
App Router: Yes
src/ directory: No hoặc Yes đều được
Import alias: Yes
```

Cài đặt thư viện frontend:

```bash
cd frontend

npm install next-auth
npm install axios
npm install @tanstack/react-table
npm install react-hook-form zod @hookform/resolvers
npm install recharts
npm install lucide-react

npx shadcn@latest init
npx shadcn@latest add button input card dialog dropdown-menu table badge form select textarea toast sheet separator tabs
```

### 16.2. Khởi tạo backend NestJS

```bash
npm i -g @nestjs/cli
nest new backend
```

Cài đặt thư viện backend:

```bash
cd backend

npm install @prisma/client
npm install prisma --save-dev
npm install @nestjs/jwt passport passport-jwt
npm install bcrypt
npm install class-validator class-transformer
npm install nodemailer
```

Khởi tạo Prisma:

```bash
npx prisma init
```

Tạo migration sau khi viết schema:

```bash
npx prisma migrate dev --name init
```

Mở Prisma Studio:

```bash
npx prisma studio
```

---

## 17. Định hướng giao diện

Giao diện hệ thống nên được chia thành ba layout chính:

### 17.1. Layout quản trị

Dùng cho admin, gồm:

- Sidebar bên trái.
- Header phía trên.
- Nội dung chính bên phải.
- Bảng dữ liệu.
- Bộ lọc tìm kiếm.
- Biểu đồ thống kê.

### 17.2. Layout nhân viên

Dùng cho nhân viên, ưu tiên thao tác nhanh:

- Danh sách đơn hàng.
- Giao diện đặt tại chỗ.
- Nút thao tác lớn, dễ bấm.
- Hiển thị rõ trạng thái đơn hàng.

### 17.3. Layout khách hàng

Dùng cho khách hàng, ưu tiên trải nghiệm mua hàng:

- Trang danh sách sản phẩm đẹp, dễ xem.
- Giỏ hàng đơn giản.
- Thanh toán rõ ràng.
- Theo dõi đơn hàng dễ hiểu.
- AI tư vấn đặt ở vị trí dễ truy cập.

---

## 18. Kết luận

Với yêu cầu chức năng đã nêu, hệ thống phù hợp để xây dựng theo mô hình frontend và backend tách riêng. Frontend sử dụng **Next.js, Tailwind CSS, shadcn/ui và NextAuth.js** để tạo giao diện hiện đại, dễ mở rộng. Backend sử dụng **NestJS, Prisma và MySQL** để xử lý nghiệp vụ, lưu trữ dữ liệu, phân quyền và quản lý thanh toán.

Kiến trúc này phù hợp cho hệ thống bán hàng có nhiều vai trò người dùng, nhiều trang quản trị, yêu cầu bảo mật, thanh toán QR, thống kê doanh thu và tích hợp AI tư vấn khách hàng.
