# Prompt tạo/cập nhật AGENTS.md cho dự án SmartOrder

Hãy đọc kỹ repository hiện tại trước khi viết hoặc sửa file. Mục tiêu là tạo/cập nhật file `AGENTS.md` ở thư mục gốc dự án để lưu toàn bộ ngữ cảnh quan trọng, giúp một account Codex khác có thể tiếp tục phát triển dự án mà không cần biết lịch sử chat cũ.

## Nhiệm vụ chính

Tạo hoặc cập nhật duy nhất file:

```text
AGENTS.md
```

ở thư mục gốc của repository.

Không triển khai tính năng mới, không refactor code, không sửa file khác nếu không cần thiết.

## Yêu cầu bắt buộc trước khi viết `AGENTS.md`

Trước khi tạo/cập nhật `AGENTS.md`, phải kiểm tra các file/thư mục sau nếu tồn tại:

- `README.md`
- toàn bộ thư mục `docs/`
- `frontend/package.json`
- `backend/package.json`
- `backend/prisma/schema.prisma`
- các file `.env.example`, `.env.template`, hoặc tài liệu cấu hình môi trường nếu có
- cấu trúc thư mục `frontend/src`, `frontend/app`, hoặc `frontend/src/app`
- cấu trúc thư mục `backend/src`
- các file cấu hình quan trọng như:
  - `frontend/next.config.*`
  - `frontend/tailwind.config.*`
  - `backend/src/main.ts`
  - `backend/src/app.module.ts`
  - các module liên quan đến auth, products, orders, payments, uploads nếu có

Nếu file/thư mục nào không tồn tại, ghi rõ trong `AGENTS.md` là:

```text
TODO: cần xác minh
```

Không được đoán bừa.

## Quy tắc an toàn dữ liệu

- Tuyệt đối không ghi secret thật vào `AGENTS.md`.
- Không ghi access key, API key, token, password, database URL thật.
- Chỉ ghi tên biến môi trường và mô tả ý nghĩa.
- Nếu phát hiện `.env` thật, chỉ dùng để biết tên biến, không copy giá trị.
- Không copy nguyên code dài vào `AGENTS.md`; chỉ tóm tắt kiến trúc, model, route, module, command và quy ước.
- File `AGENTS.md` phải được lưu bằng UTF-8 để không lỗi tiếng Việt.

## Bối cảnh dự án cần phản ánh

Dự án là hệ thống **SmartOrder**: hệ thống bán hàng, đặt món và thanh toán QR.

Cần phản ánh các thông tin sau, nhưng chỉ khẳng định khi có bằng chứng trong code/docs. Nếu chưa chắc, ghi `TODO: cần xác minh`.

- Frontend dự kiến dùng Next.js, TypeScript, Tailwind CSS, shadcn/ui.
- Backend dự kiến dùng NestJS, TypeScript, Prisma, MySQL.
- Vai trò người dùng gồm:
  - Admin
  - Staff/Nhân viên
  - Customer/Khách hàng
- Các chức năng chính có thể có:
  - Đăng nhập, xác thực, phân quyền
  - Quản lý danh mục
  - Quản lý sản phẩm
  - Upload ảnh sản phẩm
  - Giỏ hàng
  - Đặt hàng
  - Thanh toán QR qua PayOS
  - Quản lý đơn hàng
  - Dashboard doanh thu
  - AI tư vấn chọn món, nếu có trong code/docs
- Ảnh sản phẩm không lưu trực tiếp trong MySQL.
- Database chỉ nên lưu URL ảnh, ví dụ `imageUrl` hoặc `ProductImage.imageUrl`.
- Ảnh sản phẩm dự kiến hoặc đang lưu trên Cloudflare R2.
- Bucket R2 có thể là `smartorder-files` nếu có trong code/docs.
- Public URL có thể dùng `r2.dev` khi test hoặc custom domain như `cdn.phodev.xyz` nếu đã cấu hình production.
- Nếu code hiện tại chưa triển khai R2, ghi rõ là đang ở giai đoạn bổ sung upload R2.

## Cấu trúc bắt buộc của `AGENTS.md`

File `AGENTS.md` phải có đúng các phần sau:

```md
# AGENTS.md

## 1. Tổng quan dự án

## 2. Công nghệ sử dụng

## 3. Cấu trúc thư mục

## 4. Tiến độ hiện tại

## 5. Quy tắc phát triển chung

## 6. Quy tắc frontend

## 7. Quy tắc backend

## 8. Database và Prisma

## 9. Upload ảnh và Cloudflare R2

## 10. Thanh toán PayOS

## 11. Lệnh chạy dự án

## 12. Biến môi trường

## 13. Quy tắc kiểm tra trước khi báo hoàn thành

## 14. Các vấn đề/khoản nợ kỹ thuật hiện tại

## 15. Hướng dẫn cho Codex ở các lần làm sau
```

## Nội dung chi tiết từng phần

### 1. Tổng quan dự án

Mô tả ngắn:

- SmartOrder là hệ thống gì.
- Phục vụ nhóm người dùng nào.
- Luồng chính của người dùng: xem món/sản phẩm → thêm vào giỏ → đặt hàng → thanh toán QR → theo dõi đơn hàng.
- Luồng quản trị: quản lý danh mục, sản phẩm, đơn hàng, doanh thu, người dùng/nhân viên nếu có.

### 2. Công nghệ sử dụng

Ghi rõ theo thông tin đọc được từ repository:

- Frontend framework.
- Backend framework.
- Ngôn ngữ.
- Database.
- ORM.
- UI library.
- Auth.
- Storage.
- Payment.
- Các thư viện quan trọng khác.

Nếu không xác định được phần nào, ghi `TODO: cần xác minh`.

### 3. Cấu trúc thư mục

Tóm tắt cấu trúc repo:

- Frontend nằm ở đâu.
- Backend nằm ở đâu.
- Docs nằm ở đâu.
- Prisma schema nằm ở đâu.
- Nơi chứa module backend chính.
- Nơi chứa page/component frontend chính.
- Nơi chứa cấu hình env example nếu có.

Không cần liệt kê toàn bộ file, chỉ tóm tắt các thư mục quan trọng.

### 4. Tiến độ hiện tại

Tự suy luận từ code và docs:

- Chức năng nào đã có.
- Chức năng nào đang làm dở.
- Chức năng nào còn mock data.
- Chức năng nào mới có UI nhưng chưa nối API.
- Chức năng nào có API nhưng frontend chưa dùng.

Nếu không chắc, ghi `TODO: cần xác minh`.

### 5. Quy tắc phát triển chung

Bắt buộc ghi các quy tắc sau:

- Không dùng mock data nếu API thật đã tồn tại.
- Không hardcode URL, API key, token hoặc secret.
- Không lưu file ảnh trực tiếp vào MySQL.
- Database chỉ lưu đường dẫn/URL ảnh.
- Không xoá cứng dữ liệu quan trọng nếu dự án đang dùng soft delete.
- Khi sửa `schema.prisma`, phải nêu rõ cần chạy Prisma migrate/db push/generate tương ứng.
- Khi sửa backend, phải kiểm tra DTO, validation, guard và phân quyền.
- Khi sửa frontend, phải xử lý loading, error và empty state.
- Giữ UI đồng bộ với Tailwind/shadcn hiện có.
- Không thay đổi kiến trúc lớn nếu không được yêu cầu.
- Không đổi tên route/module/model quan trọng nếu không có lý do rõ ràng.
- Luôn ưu tiên sửa nhỏ, đúng trọng tâm.

### 6. Quy tắc frontend

Ghi rõ nếu xác định được:

- Đang dùng App Router hay Pages Router.
- Cách gọi API hiện tại.
- Quy ước page, layout, component.
- Quy tắc form, validation, table, toast nếu có.
- Quy tắc xử lý loading/error/empty state.
- Quy tắc hiển thị ảnh từ R2/CDN nếu có.
- Nếu dùng `next/image`, nhắc phải cấu hình `remotePatterns` trong `next.config` cho domain R2/CDN.
- Nếu có lỗi encoding tiếng Việt, toàn bộ file nguồn phải lưu bằng UTF-8.

### 7. Quy tắc backend

Ghi rõ nếu xác định được:

- NestJS tổ chức theo module/service/controller.
- `PrismaService` nằm ở đâu.
- Auth guard và roles guard nằm ở đâu.
- DTO và validation pipe đang dùng thế nào.
- Cách tổ chức module.
- Quy tắc response/error nếu thấy trong code.
- Global prefix API nếu có, ví dụ `/api`.
- Swagger nếu có.

### 8. Database và Prisma

Tóm tắt các model quan trọng từ `backend/prisma/schema.prisma`, ví dụ:

- `User`
- `Category`
- `Product`
- `ProductImage` nếu có
- `Cart`/`CartItem` nếu có
- `Order`/`OrderItem` nếu có
- `Payment`/`PaymentLog` nếu có
- model liên quan staff/role nếu có
- các enum quan trọng

Bắt buộc ghi rõ:

- Ảnh sản phẩm đang được lưu bằng URL ở trường nào.
- Quan hệ chính giữa User, Product, Cart, Order, Payment nếu có.
- Nếu model nào chưa có, ghi `TODO: cần xác minh` hoặc `Chưa thấy trong schema`.

### 9. Upload ảnh và Cloudflare R2

Ghi rõ trạng thái hiện tại:

- Đã có module upload chưa.
- Đã có API upload ảnh chưa.
- API upload hiện có hoặc dự kiến là gì.
- Ảnh sản phẩm đang lưu ở đâu.
- Database lưu URL ảnh ở trường nào.

Các biến môi trường cần liệt kê, không ghi giá trị thật:

```env
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_BASE_URL=
```

Quy trình đúng cần ghi trong `AGENTS.md`:

```text
Frontend chọn ảnh → Backend nhận file → Backend upload lên Cloudflare R2 → Backend trả imageUrl → Frontend gửi imageUrl khi tạo/sửa sản phẩm → Database chỉ lưu imageUrl.
```

Nếu code hiện tại chưa triển khai R2, ghi rõ:

```text
TODO: hiện tại chưa xác minh đã triển khai Cloudflare R2 đầy đủ hay chưa.
```

### 10. Thanh toán PayOS

Nếu trong code/docs có PayOS, ghi rõ:

- Env cần có, chỉ ghi tên biến.
- Route tạo thanh toán nếu có.
- Webhook route nếu có.
- Luồng tạo payment.
- Luồng cập nhật trạng thái đơn hàng sau thanh toán.
- Cơ chế xử lý khi webhook lỗi hoặc đơn hàng chưa cập nhật nếu có.

Nếu chưa thấy PayOS trong code/docs, ghi:

```text
TODO: chưa xác minh PayOS đã triển khai trong code hiện tại hay chưa.
```

### 11. Lệnh chạy dự án

Dựa vào `package.json`, ghi chính xác lệnh:

- Cài đặt frontend.
- Chạy frontend dev.
- Build frontend.
- Cài đặt backend.
- Chạy backend dev.
- Prisma generate.
- Prisma migrate hoặc db push.
- Seed nếu có.
- Lint/test nếu có.

Không tự chế lệnh nếu `package.json` không có. Nếu không chắc, ghi `TODO: cần xác minh`.

### 12. Biến môi trường

Tóm tắt các biến env cần có theo nhóm:

- Frontend.
- Backend.
- Database.
- Auth/JWT.
- PayOS.
- Cloudflare R2.
- Mail/SMTP nếu có.
- AI nếu có.

Chỉ ghi tên biến và mô tả, không ghi giá trị thật.

### 13. Quy tắc kiểm tra trước khi báo hoàn thành

Một task chỉ xem là hoàn thành khi:

- Không còn lỗi TypeScript rõ ràng.
- Không còn lỗi lint/build nếu có thể chạy.
- API frontend gọi đúng endpoint backend.
- Có xử lý loading/error/empty state.
- Không làm mất chức năng cũ.
- Không tạo mock data mới nếu API thật đã có.
- Không ghi secret vào code hoặc docs.
- Có liệt kê file đã sửa.
- Có liệt kê lệnh đã chạy hoặc lệnh người dùng cần chạy.

### 14. Các vấn đề/khoản nợ kỹ thuật hiện tại

Tự đọc code để liệt kê nếu tìm thấy:

- Mock data còn tồn tại ở đâu.
- Upload ảnh còn thiếu gì.
- Search/filter có reload trang không.
- Cart/add button state có đồng bộ chưa.
- Text tiếng Việt có bị lỗi encoding không.
- API nào có nhưng frontend chưa dùng.
- UI nào còn đơn giản hoặc thiếu trạng thái.
- TODO khác trong code/docs.

Nếu không tìm thấy hoặc không chắc, ghi `TODO: cần xác minh`.

### 15. Hướng dẫn cho Codex ở các lần làm sau

Bắt buộc ghi rõ:

- Trước khi code phải đọc `AGENTS.md`.
- Trước khi sửa phải tìm đúng file liên quan.
- Không làm lại từ đầu nếu chức năng đã có.
- Không tự ý đổi stack hoặc kiến trúc.
- Ưu tiên sửa nhỏ, đúng trọng tâm.
- Sau khi sửa phải tóm tắt thay đổi.
- Sau khi sửa schema phải nhắc lệnh Prisma cần chạy.
- Sau khi sửa frontend/backend phải nhắc lệnh kiểm tra tương ứng.

## Yêu cầu về cách viết `AGENTS.md`

- Viết bằng tiếng Việt.
- Rõ ràng, ngắn gọn nhưng đủ chi tiết.
- Dùng markdown có heading, bullet, code block khi cần.
- Không copy code dài.
- Không đưa thông tin không xác minh được thành khẳng định chắc chắn.
- Các phần chưa chắc phải ghi `TODO: cần xác minh`.
- Đảm bảo file lưu UTF-8 để không lỗi dấu tiếng Việt.

## Sau khi hoàn thành, trả lời lại theo mẫu

Sau khi tạo/cập nhật `AGENTS.md`, hãy trả lời ngắn gọn:

```md
Đã tạo/cập nhật: `AGENTS.md`

Tóm tắt nội dung chính:
- ...
- ...
- ...

Thông tin đã đánh dấu TODO:
- ...
- ...

Lệnh nên chạy để kiểm tra:
```bash
# frontend
...

# backend
...

