## vấn đề khi người dùng add card thì button k đổi trạng thái, search đang dùng form button submit nên khi bấm filter thì bị reload trang

Hiện tại trang `/products` đang gặp 2 vấn đề:

1. Khi người dùng bấm nút `Add` để thêm sản phẩm vào giỏ hàng, button không đổi trạng thái nên người dùng không biết sản phẩm đã được thêm.
2. Form tìm kiếm/lọc sản phẩm đang dùng submit mặc định, khi bấm `Filter` thì trang bị reload.

Hãy kiểm tra và sửa trang sản phẩm.

Yêu cầu kỹ thuật:

1. Kiểm tra các file liên quan:

   * `src/app/products/page.tsx`
   * component product card nếu có
   * component filter/search nếu có
   * cart service nếu có
   * API gọi `POST /cart/items`
   * API gọi `GET /cart`

2. Sửa chức năng Add to cart:

   * Khi bấm `Add`, gọi API thêm sản phẩm vào giỏ hàng.
   * Trong lúc gọi API, button hiển thị trạng thái loading, ví dụ: `Adding...`
   * Sau khi thêm thành công, button phải đổi trạng thái:

     * Text đổi từ `Add` thành `Added` hoặc `In cart`
     * Có thể đổi icon hoặc style nhẹ để người dùng biết đã thêm
   * Disable button tạm thời trong lúc loading để tránh bấm nhiều lần.
   * Nếu sản phẩm đã có trong giỏ, không tạo item trùng sai logic, mà tăng số lượng hoặc giữ trạng thái `In cart` tuỳ backend hiện tại.
   * Sau khi thêm thành công, cập nhật lại cart count trên header nếu dự án đã có cart count.
   * Hiển thị toast thành công.
   * Nếu lỗi API, hiển thị toast lỗi và trả button về trạng thái ban đầu.

3. Sửa search/filter không reload trang:

   * Không để form submit làm reload page.
   * Nếu dùng `<form>`, phải xử lý `onSubmit={(e) => e.preventDefault()}`.
   * Hoặc đổi button `Filter` thành `type="button"`.
   * Khi bấm `Filter`, chỉ cập nhật state hoặc query params, không reload browser.
   * Có thể dùng `router.push` hoặc `router.replace` để cập nhật query params:

     * `search`
     * `categoryId`
     * `page`
   * Không dùng `window.location.href`.
   * Không dùng submit mặc định của HTML form.

4. Search/filter cần hoạt động như sau:

   * Nhập từ khoá vào ô search.
   * Chọn category.
   * Bấm `Filter`.
   * Gọi lại API `/public/products` với query tương ứng.
   * Danh sách sản phẩm cập nhật ngay trên trang.
   * Không reload toàn bộ trang.
   * Giữ lại giá trị search/category sau khi lọc.

5. UI/UX cần có:

   * Loading state khi đang lọc sản phẩm.
   * Empty state nếu không có sản phẩm.
   * Error state nếu API lỗi.
   * Button Add không làm lệch layout card.
   * Không thay đổi style tổng thể hiện tại.
   * Giữ đồng bộ Tailwind CSS, shadcn/ui, lucide-react và font hiện tại.

6. Không phá các route hiện có:

   * `/products`
   * `/products/[slug]`
   * `/cart`
   * `/login`

7. Sau khi sửa xong, hãy liệt kê:

   * File đã sửa
   * Nguyên nhân lỗi
   * Cách đã sửa
   * Cách test thủ công

Test cần đạt:

1. Vào `/products`.
2. Bấm `Add` một sản phẩm.
3. Button phải chuyển sang `Adding...` rồi `Added` hoặc `In cart`.
4. Không thêm trùng lỗi khi bấm nhiều lần.
5. Nhập keyword vào search.
6. Chọn category.
7. Bấm `Filter`.
8. Trang không reload.
9. URL query hoặc danh sách sản phẩm được cập nhật đúng.
10. Refresh lại trang vẫn giữ được filter nếu có dùng query params.
