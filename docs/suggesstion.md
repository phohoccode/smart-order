## 1. Sau khi AI code xong 1 phase, dùng prompt này
Hãy kiểm tra lại toàn bộ code của Phase hiện tại.
Yêu cầu:
1. Kiểm tra backend có chạy không.
2. Kiểm tra frontend có chạy không.
3. Kiểm tra Prisma schema có đúng không.
4. Kiểm tra API đã khớp với frontend chưa.
5. Kiểm tra có lỗi TypeScript không.
6. Kiểm tra có thiếu file, thiếu import, thiếu route không.
7. Kiểm tra chức năng chính của Phase này đã hoàn thành chưa.
8. Nếu có lỗi thì sửa ngay.
9. Không chuyển sang Phase tiếp theo cho đến khi Phase hiện tại chạy ổn.

## 2. Khi mọi thứ ổn, dùng prompt để sang phase tiếp theo
Phase hiện tại đã hoàn thành và chạy ổn.
Bây giờ hãy chuyển sang Phase tiếp theo trong file kế hoạch phát triển.
Yêu cầu:
1. Đọc lại file kế hoạch phát triển.
2. Xác định chính xác Phase tiếp theo cần làm.
3. Không sửa lại những phần đã chạy ổn nếu không cần thiết.
4. Chỉ bổ sung code cho Phase tiếp theo.
5. Đảm bảo backend, frontend, Prisma và UI liên kết với nhau.


## 3. Bổ sung trang chủ

Hãy bổ sung trang chủ cho frontend Next.js và phải đồng bộ style với toàn bộ giao diện hiện tại.

Yêu cầu quan trọng trước khi code:

1. Trước tiên hãy kiểm tra các file style/layout/component hiện có:

   * `src/app/layout.tsx`
   * `src/app/globals.css`
   * `tailwind.config.ts`
   * `src/components/ui/*`
   * các layout hiện có của admin, staff, customer nếu có
   * các component header, button, card, container hiện có nếu có

2. Phải giữ đồng bộ:

   * Font Plus Jakarta Sans nếu dự án đang dùng
   * Màu chủ đạo
   * Background (nền)
   * Border radius (bo góc)
   * Shadow (đổ bóng)
   * Spacing (khoảng cách)
   * Button style
   * Card style
   * Typography (kiểu chữ)
   * Responsive layout (bố cục thích ứng màn hình)

3. Không tạo style riêng lệch với hệ thống.

4. Ưu tiên tái sử dụng component có sẵn. Nếu chưa có thì mới tạo component mới.

5. Không sửa layout admin, staff, customer nếu không cần thiết.

6. Không đổi theme, không đổi màu tổng thể, không đổi font.

Yêu cầu tạo trang chủ:

1. Tạo route:

   * `src/app/page.tsx`

2. Trang chủ là landing page công khai cho hệ thống bán hàng/đặt món.

3. Nội dung trang chủ gồm:

   * Header có logo, menu, nút đăng nhập, nút xem món
   * Hero section giới thiệu hệ thống đặt món
   * Nút CTA:

     * "Xem sản phẩm"
     * "AI tư vấn chọn món"
   * Section danh mục nổi bật
   * Section sản phẩm nổi bật
   * Section quy trình đặt hàng:

     * Chọn món
     * Thêm vào giỏ hàng
     * Thanh toán QR
     * Theo dõi đơn hàng
   * Section khu vực giao hàng
   * Footer

4. Dùng:

   * Tailwind CSS
   * shadcn/ui
   * lucide-react

5. Có thể dùng mock data tạm cho:

   * Danh mục nổi bật
   * Sản phẩm nổi bật
   * Khu vực giao hàng

6. Các nút điều hướng:

   * "Xem sản phẩm" -> `/products`
   * "Giỏ hàng" -> `/cart`
   * "Đăng nhập" -> `/login`
   * "AI tư vấn" -> `/ai-recommend`

7. Giao diện phải responsive tốt trên mobile, tablet và desktop.

8. Không phá route, layout, middleware, auth hoặc component hiện có.

9. Sau khi làm xong, hãy liệt kê:

   * File đã tạo
   * File đã sửa
   * Component đã dùng lại
   * Component mới đã tạo
   * Cách kiểm tra trang chủ
