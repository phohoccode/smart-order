Hãy đọc kỹ toàn bộ repository hiện tại trước khi sửa file.

Nhiệm vụ: tạo hoặc cập nhật file `AGENTS.md` ở thư mục gốc dự án để lưu toàn bộ ngữ cảnh quan trọng của dự án, giúp một account Codex khác có thể tiếp tục phát triển mà không cần biết lịch sử chat cũ.

Yêu cầu quan trọng:

1. Chỉ tạo/cập nhật `AGENTS.md`, không triển khai feature mới.
2. Phải đọc các file hiện có trước khi viết:

   * `README.md` nếu có
   * toàn bộ thư mục `docs/` nếu có
   * `frontend/package.json`
   * `backend/package.json`
   * `backend/prisma/schema.prisma`
   * các file `.env.example` nếu có
   * cấu trúc thư mục `frontend/src` hoặc `frontend/app`
   * cấu trúc thư mục `backend/src`
3. Không đoán bừa. Nếu phần nào chưa chắc, ghi rõ `TODO: cần xác minh`.
4. Tuyệt đối không ghi secret thật vào `AGENTS.md`.
5. Không đưa access key, API key, token, password, database URL thật vào file.
6. Nội dung viết bằng tiếng Việt, rõ ràng, dễ hiểu.
7. File phải đủ chi tiết để Codex khác hiểu dự án, nhưng không copy nguyên code dài.

Bối cảnh dự án cần phản ánh trong `AGENTS.md`:

* Đây là hệ thống SmartOrder / hệ thống bán hàng, đặt món và thanh toán QR.
* Frontend dùng Next.js, TypeScript, Tailwind CSS, shadcn/ui.
* Backend dùng NestJS, TypeScript, Prisma, MySQL.
* Hệ thống có các vai trò: Admin, Staff/Nhân viên, Customer/Khách hàng.
* Có các chức năng chính:

  * Đăng nhập, xác thực, phân quyền.
  * Quản lý danh mục.
  * Quản lý sản phẩm.
  * Upload ảnh sản phẩm.
  * Giỏ hàng.
  * Đặt hàng.
  * Thanh toán QR qua PayOS.
  * Quản lý đơn hàng.
  * Dashboard doanh thu.
  * AI tư vấn chọn món nếu đã có trong tài liệu.
* Ảnh sản phẩm không lưu trực tiếp trong MySQL.
* Database chỉ lưu URL ảnh, ví dụ `imageUrl` hoặc `ProductImage.imageUrl`.
* Ảnh sản phẩm dự kiến lưu trên Cloudflare R2.
* Bucket R2 đang dùng hoặc dự kiến dùng: `smartorder-files` nếu trong code/tài liệu có nhắc.
* Public URL có thể dùng `r2.dev` khi test, hoặc custom domain như `cdn.phodev.xyz` nếu cấu hình production.
* Nếu code hiện tại chưa triển khai R2 thì ghi rõ đang ở giai đoạn bổ sung upload R2.

Cấu trúc `AGENTS.md` bắt buộc gồm các phần sau:

# AGENTS.md

## 1. Tổng quan dự án

Mô tả ngắn dự án đang làm gì, phục vụ ai, nhóm người dùng nào.

## 2. Công nghệ sử dụng

Ghi rõ frontend, backend, database, ORM, storage, payment, auth, UI library.

## 3. Cấu trúc thư mục

Tóm tắt cấu trúc repo:

* frontend nằm ở đâu
* backend nằm ở đâu
* docs nằm ở đâu
* prisma schema nằm ở đâu
* nơi chứa module backend chính
* nơi chứa page/component frontend chính

## 4. Tiến độ hiện tại

Tự suy luận từ code và docs:

* Đã hoàn thành những phase/chức năng nào.
* Đang làm/chưa hoàn thành phần nào.
* Nếu không chắc, ghi `TODO: cần xác minh`.

## 5. Quy tắc phát triển chung

Ghi các quy tắc:

* Không dùng mock data nếu API thật đã tồn tại.
* Không hardcode URL/API key/secret.
* Không lưu file ảnh trực tiếp vào MySQL.
* Không xoá cứng dữ liệu quan trọng nếu dự án đang dùng soft delete.
* Khi sửa schema Prisma phải nêu rõ cần chạy migrate/db push/generate.
* Khi sửa backend phải kiểm tra DTO, validation, guard/phân quyền.
* Khi sửa frontend phải xử lý loading, error, empty state.
* Giữ UI đồng bộ với Tailwind/shadcn hiện có.
* Không thay đổi kiến trúc lớn nếu không được yêu cầu.

## 6. Quy tắc frontend

Ghi rõ:

* Framework đang dùng.
* App Router hay Pages Router nếu xác định được.
* Cách gọi API hiện tại.
* Quy ước component, page, layout.
* Quy tắc form, validation, table, toast nếu thấy trong code.
* Quy tắc hiển thị ảnh từ R2/CDN nếu có.
* Nếu dùng `next/image`, nhắc phải cấu hình `remotePatterns` trong `next.config`.

## 7. Quy tắc backend

Ghi rõ:

* NestJS module/service/controller pattern.
* PrismaService nằm ở đâu.
* Auth guard/roles guard nếu có.
* DTO/validation pipe nếu có.
* Cách tổ chức module.
* Quy tắc response/error nếu thấy trong code.

## 8. Database và Prisma

Tóm tắt các model quan trọng từ `schema.prisma`, ví dụ:

* User
* Category
* Product
* ProductImage nếu có
* Cart/CartItem nếu có
* Order/OrderItem nếu có
* Payment/PaymentLog nếu có
* các enum quan trọng
  Ghi rõ ảnh sản phẩm đang lưu bằng URL ở trường nào.

## 9. Upload ảnh và Cloudflare R2

Ghi rõ trạng thái hiện tại:

* Đã có module upload chưa.
* Đã có API upload ảnh chưa.
* API dự kiến hoặc hiện có là gì.
* Env cần có:

  * `R2_ACCOUNT_ID`
  * `R2_ACCESS_KEY_ID`
  * `R2_SECRET_ACCESS_KEY`
  * `R2_BUCKET_NAME`
  * `R2_PUBLIC_BASE_URL`
* Không ghi giá trị secret thật.
* Quy trình đúng:
  frontend chọn ảnh → backend upload lên R2 → backend trả imageUrl → frontend lưu imageUrl khi tạo/sửa sản phẩm.

## 10. Thanh toán PayOS

Nếu trong code/docs có PayOS, ghi rõ:

* Env cần có.
* Webhook route nếu có.
* Luồng tạo payment và cập nhật đơn hàng.
  Nếu chưa triển khai, ghi `TODO`.

## 11. Lệnh chạy dự án

Dựa vào `package.json`, ghi chính xác lệnh:

* cài đặt frontend
* chạy frontend dev
* build frontend
* cài đặt backend
* chạy backend dev
* Prisma generate
* Prisma migrate hoặc db push
* seed nếu có
  Không tự chế lệnh nếu package.json không có; nếu không chắc thì ghi TODO.

## 12. Biến môi trường

Tóm tắt các biến env cần có.
Chỉ ghi tên biến và mô tả, không ghi giá trị thật.

## 13. Quy tắc kiểm tra trước khi báo hoàn thành

Một task chỉ xem là hoàn thành khi:

* Không còn lỗi TypeScript rõ ràng.
* Không còn lỗi lint/build nếu có thể chạy.
* API frontend gọi đúng endpoint backend.
* Có xử lý loading/error.
* Không làm mất chức năng cũ.
* Có liệt kê file đã sửa và lệnh cần chạy.

## 14. Các vấn đề/khoản nợ kỹ thuật hiện tại

Tự đọc code để liệt kê:

* mock data còn tồn tại ở đâu nếu có
* upload ảnh còn thiếu gì
* search/filter có reload trang không nếu có
* cart/add button state nếu có
* TODO khác nếu tìm thấy

## 15. Hướng dẫn cho Codex ở các lần làm sau

Ghi rõ:

* Trước khi code phải đọc `AGENTS.md`.
* Trước khi sửa phải tìm file liên quan.
* Không làm lại từ đầu nếu chức năng đã có.
* Ưu tiên sửa nhỏ, đúng trọng tâm.
* Sau khi sửa phải tóm tắt thay đổi.

Sau khi tạo/cập nhật `AGENTS.md`, hãy trả lời:

1. Đã tạo/cập nhật file nào.
2. Tóm tắt ngắn nội dung chính trong `AGENTS.md`.
3. Những thông tin nào chưa xác minh được và đã đánh dấu TODO.
4. Những lệnh tôi nên chạy để kiểm tra.
