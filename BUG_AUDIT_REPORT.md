# BUG AUDIT REPORT - SmartOrder

Ngày audit: 2026-07-15  
Branch: `improve/codemarket-stability`  
Commit nền: `505507c`  
Phạm vi: toàn bộ `backend`, `frontend`, Prisma schema/migrations, API contract, tích hợp PayOS/R2/SMTP/Web Push/Socket.IO và cấu hình triển khai.

> Phần audit ban đầu chỉ đọc source và chạy kiểm tra không phá huỷ. Ngày 2026-07-15, các remediation P0/P1 được triển khai tiếp trên source. Migration và E2E chỉ chạy trên MariaDB Docker disposable `smartorder_test`; không chạy migrate/seed/reset trên database phát triển hoặc production. Không dùng `eslint --fix`.

# 1. Tóm tắt dự án

## 1.1 Kiến trúc và công nghệ

| Thành phần | Kết quả khảo sát |
| --- | --- |
| Frontend | Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, NextAuth 4, React Hook Form/Zod |
| Backend | NestJS 11, TypeScript, Passport JWT, Socket.IO, Swagger, class-validator |
| Database | MariaDB/MySQL qua Prisma 7 và MariaDB adapter |
| Package manager | npm; `package-lock.json` riêng trong `backend` và `frontend` |
| Frontend state/cache | Server Components, Server Actions, local state và Context; không có React Query/Redux/Zustand |
| API contract | Global `ResponseInterceptor`; frontend unwrap tập trung tại `frontend/src/lib/api.ts` |
| Authentication | Access JWT ngắn hạn, refresh token được hash/rotate/revoke, NextAuth JWT session |
| Authorization | `JwtAuthGuard`, `RolesGuard`, `PermissionsGuard`; cash/manual payment confirmation yêu cầu permission nghiệp vụ |
| Payment | Cash, QR thủ công VietQR, PayOS link/webhook |
| Realtime | Ba gateway: Orders, Payments, Notifications; room theo user/role/order |
| Web Push | Service worker `frontend/public/sw.js`, VAPID, subscription lưu DB |
| Upload | Cloudflare R2 qua S3-compatible SDK, upload in-memory tối đa 5 MB |
| Email | Nodemailer SMTP, log trạng thái gửi vào DB |
| AI | Bộ xếp hạng rule-based nội bộ; không dùng LLM/provider bên ngoài |
| Deployment | Không tìm thấy Dockerfile, Compose, PM2, Procfile hoặc CI workflow |

Quy mô source đã quét:

- 31 NestJS module, 27 controller, 30 service, 122 endpoint decorator.
- 71 file `page.tsx`; production build sinh 61 route.
- Prisma schema có user/RBAC, catalog, cart, order, payment, promotion, notification, push subscription, settings, audit, email và AI log.

## 1.2 Entry point và module chính

- Backend entry: `backend/src/main.ts`; root module: `backend/src/app.module.ts`.
- Frontend entry/layout: `frontend/src/app/layout.tsx`; API client: `frontend/src/lib/api.ts`; auth: `frontend/src/lib/auth.ts`.
- Prisma: `backend/prisma/schema.prisma`; migrations trong `backend/prisma/migrations`.
- Backend module: Auth, Users, Staff, Customers, Addresses, Products, Categories, Public Catalog, Cart, Favorites, Orders, Payments, Promotions, Reviews, Banners, Delivery Zones, Settings, Dashboard, Revenue, Attendance, POS, Notifications, Audit Logs, Mail, Locations, Uploads, AI.
- Frontend route group: public/customer, admin và staff; có error boundary, loading/empty state dùng chung.

## 1.3 Luồng dữ liệu tổng quát

```text
Next.js page/component
  -> frontend API helper / Server Action
  -> NestJS Controller
  -> Throttler + JWT/Role/Permission Guard
  -> ValidationPipe + DTO
  -> Service
  -> Prisma transaction / MariaDB
  -> PayOS, R2, SMTP, Nominatim, Web Push (khi có)
  -> ResponseInterceptor
  -> unwrapApiResponse()
  -> local/context state + Socket.IO event
  -> UI
```

Điểm tốt đã xác nhận:

- Global `ValidationPipe` bật `whitelist`, `forbidNonWhitelisted` và `transform`.
- Global exception filter không trả stack trace/Prisma detail cho client.
- Tiền dùng Prisma `Decimal`; tổng đơn được tính lại ở backend từ giá sản phẩm trong DB.
- Trừ tồn kho nằm trong transaction và dùng `updateMany(... stock >= quantity)` để tránh tồn kho âm.
- PayOS webhook xác minh chữ ký, đối chiếu amount và claim trạng thái có điều kiện để chống side effect lặp đồng thời.
- Socket xác minh JWT, jti thu hồi, user active và quyền join order room.
- Upload kiểm tra size, MIME, extension, tên file và magic signature.
- VAPID private key không được trả về frontend; subscription 404/410 được xoá.
- Source `.ts/.tsx/.js/.json/.md/.css` kiểm tra được đều là UTF-8 hợp lệ, không BOM.

# 2. Kết quả build và test

| Hạng mục | Command | Kết quả | Ghi chú |
| --- | --- | --- | --- |
| Backend build | `cd backend; npm run build` | PASS | Xác minh lại sau remediation P1, exit 0 |
| Backend lint read-only | `npx eslint "{src,apps,libs,test}/**/*.ts"` | PASS | Không dùng script `npm run lint` vì script có `--fix` |
| Backend unit test | `npm test -- --runInBand` | PASS | 12 suite, 36 test |
| Backend E2E | `TEST_DATABASE_URL=... npm run test:e2e -- --runInBand` | PASS | 1 suite, 17 test; DB test riêng, provider ngoài được mock |
| Prisma validate | `npx prisma validate` | PASS | Schema hợp lệ sau hai migration P1 |
| Prisma generate | `npx prisma generate` | PASS | Chỉ sinh client trong dependency output |
| Prisma format | `npx prisma format` | PASS | Schema được chuẩn hoá định dạng |
| Frontend lint | `cd frontend; npm run lint` | PASS | Exit 0 |
| Frontend production build | `npm run build` | PASS | 61 route build thành công |
| Frontend unit/component/E2E | Không có script/test | MISSING | Không có test frontend trong repository |
| Backend dependency audit | `npm audit --omit=dev` | WARN | 3 moderate, không có high/critical |
| Frontend dependency audit | `npm audit --omit=dev` | WARN | 4 moderate, không có high/critical |

E2E backend tự động đã chạy trên database Docker riêng và không gọi SMTP/Push/PayOS/R2 thật. E2E browser trên các thiết bị và provider sandbox thật vẫn chưa được thực hiện, nên các dòng UI/provider trong checklist cuối báo cáo vẫn là **Chưa thể kết luận**.

## 2.1 Kết quả remediation P1

| ID | Trạng thái | Thay đổi chính | Bằng chứng |
| --- | --- | --- | --- |
| AUD-005 | PASS | POS tạo đơn QR/PayOS ở `UNPAID`, payment service claim sang `PENDING`; provider lỗi trả lại order đã commit ở `FAILED` và ghi history idempotent thay vì làm client tưởng toàn bộ request rollback | `staff-pos.service.spec.ts`; E2E POS cash/QR |
| AUD-006 | PASS | Claim lượt promotion bằng `updateMany` có điều kiện `usedCount < usageLimit` trong transaction order | `order-promotion.spec.ts`: 1/10 request lấy được lượt cuối |
| AUD-007 | PASS | Thêm `NotificationReceipt` theo từng user, fan-out role notification khi tạo, read/read-all và socket chỉ cập nhật room user | `notifications.service.spec.ts`; migration backfill receipt |
| AUD-008 | PASS | Dashboard và Revenue dùng cùng predicate: payment `PAID`, order không `CANCELLED`; tử số và mẫu số average cùng tập dữ liệu | `revenue-policy.spec.ts` |
| AUD-009 | PASS | E2E bắt buộc `TEST_DATABASE_URL` có tên chứa `test`, không fallback `.env`, mock Mail/Push/provider, cập nhật API contract và dùng một app lifecycle | 17/17 E2E pass trên MariaDB Docker disposable |
| AUD-010 | PASS | Socket CORS được cấu hình bằng `ConfigService` sau bootstrap qua `ConfiguredSocketIoAdapter`; gateway không đọc env ở decorator | Backend build + environment unit test |
| AUD-011 | PASS | Startup validation cho core env, secret production và nhóm PayOS/R2/SMTP/VAPID; test mode không nạp `.env` development | `environment.spec.ts` |
| AUD-012 | PASS | Cash/manual confirmation yêu cầu ADMIN/STAFF và một trong `orders:manage`, `pos:use` | `permissions.guard.spec.ts`; E2E staff thiếu quyền trả 403 |
| AUD-013 | PASS | Bổ sung `READY`; select dùng state override neo theo prop nên realtime prop mới luôn thắng mà không cần effect/setState | Frontend lint + production build |
| AUD-014 | PASS | Backend phát token cart opaque có HMAC, chỉ lưu SHA-256, unique DB constraint; frontend không tự sinh session ID | `cart-session.service.spec.ts`; E2E hai guest session độc lập và token giả trả 400 |
| AUD-015 | PASS | PayOS webhook claim order/payment bằng conditional update; chỉ request transition thành công mới log, gửi mail và emit realtime | `payments.service.spec.ts`: hai webhook đồng thời chỉ có một side effect |

E2E P1 đồng thời phát hiện và sửa hai contract lỗi: detail order có trường `items` từng bị `ResponseInterceptor` hiểu nhầm là pagination, và enum snapshot promotion trong migration P0 dùng `AMOUNT` thay vì `FIXED_AMOUNT`. Hai lỗi có test hồi quy/migration bổ sung và toàn bộ E2E đã chạy lại sau sửa.

# 3. Danh sách lỗi

| ID | Mức độ | Module | File/hàm | Lỗi | Cách tái hiện | Hướng sửa |
| --- | --- | --- | --- | --- | --- | --- |
| AUD-001 | P0 | Orders/Payment | `orders.service.ts:cancel()` | Có thể huỷ đơn đã `PAID` nhưng payment vẫn PAID, không refund/reconcile | Thanh toán đơn PENDING/CONFIRMED rồi gọi cancel | Chặn huỷ paid hoặc tạo quy trình refund nguyên tử |
| AUD-002 | P0 | Orders/Promotion | `orders.service.ts:cancelItem()` | Trừ thẳng giá món khỏi total, không tính lại discount/delivery/payment; cho huỷ món của đơn đã trả tiền | Áp promotion, thanh toán, sau đó huỷ một item | Reprice toàn đơn trong transaction và reconcile/refund |
| AUD-003 | P0 | Payments | `payCash()`, `confirmManualPayment()`, create QR | Check-then-write không nguyên tử; request đồng thời tạo payment/notification trùng | Gửi hai request xác nhận cùng lúc | Conditional update/idempotency key + unique invariant |
| AUD-004 | P0 | Checkout/Orders | `orders.service.ts:create()` | Không có idempotency; hai request có thể cùng dùng snapshot cart trước khi cart bị xoá | Double-submit `POST /orders` đồng thời | Idempotency key duy nhất và consume cart có điều kiện |
| AUD-005 | P1 | POS/Payment | `staff-pos.service.ts:createOrder()` | Order/stock commit trước khi tạo QR/PayOS; provider lỗi để lại order nhưng API fail | Làm PayOS/R2 network lỗi sau transaction | State machine/outbox hoặc compensation rõ ràng |
| AUD-006 | P1 | Promotion | `validatePromotion()` + order create | `usageLimit` kiểm tra ngoài transaction, increment vô điều kiện | Hai checkout dùng lượt cuối đồng thời | Conditional increment trong cùng transaction |
| AUD-007 | P1 | Notifications | `findMine()`, `markRead()`, `markAllRead()` | Notification theo role dùng một `readAt` chung; một user đọc làm tất cả user cùng role đã đọc | Hai staff cùng nhận role notification, staff A mark read | Tách notification recipient/read receipt theo user |
| AUD-008 | P1 | Revenue/Dashboard | `revenueOrderWhere` | Doanh thu dùng `COMPLETED OR PAID`, gồm cả paid-cancelled/unpaid-completed; average dùng mẫu số khác tử số | Tạo paid order rồi cancel hoặc completed unpaid | Định nghĩa nguồn doanh thu thống nhất và test đối soát |
| AUD-009 | P1 | Testing | `test/app.e2e-spec.ts` | E2E dùng AppModule + `.env` hiện tại, gọi SMTP thật, test stale với response contract và có thể để lại dữ liệu | Chạy E2E hiện tại | `.env.test`, DB riêng, mock provider, cleanup toàn cục |
| AUD-010 | P1 | Socket/Config | ba `*.gateway.ts` | CORS decorator đọc `process.env.FRONTEND_URL` lúc module load, có thể trước ConfigModule load `.env` | Chạy production chỉ dựa trên file `.env` | Cấu hình Socket adapter sau bootstrap/ConfigService |
| AUD-011 | P1 | Config/Deploy | `app.module.ts`, `.env.example` | Không có schema validate env lúc startup; feature lỗi muộn hoặc silently disabled | Thiếu PayOS/R2/SMTP/VAPID env rồi start app | Joi/Zod startup validation theo môi trường |
| AUD-012 | P1 | Payment RBAC | `payments.controller.ts`, service | Cash/manual confirmation chỉ kiểm tra role, không kiểm tra `orders:manage`/`pos:use` | Staff bị thu hồi permission vẫn gọi endpoint trực tiếp | Thêm PermissionsGuard theo nghiệp vụ |
| AUD-013 | P1 | Order status UI | `order-status-update-form.tsx` | Select thiếu `READY`; state chỉ init từ prop và không sync khi realtime đổi status | Đơn chuyển READY hoặc client khác cập nhật status | Dùng đầy đủ enum + sync controlled state với prop |
| AUD-014 | P1 | Guest Cart | cart controller/service/schema | Client tự cung cấp `x-cart-session-id`; không ký/validate, không unique; biết ID có thể thao tác/merge cart | Dùng lại session ID của cart khác | Server-issued opaque token, unique constraint, rotation/ownership |
| AUD-015 | P1 | PayOS webhook | `handlePayosWebhook()` | Idempotent tuần tự nhưng hai webhook đồng thời vẫn có cửa sổ cùng đọc PENDING và gửi side effect lặp | Gửi song song cùng signed webhook | Conditional status update + outbox/unique event key |
| AUD-016 | P2 | Socket | `orders.service.ts`, `orders.gateway.ts` | Một status change emit cả updated và status.changed; staff/kitchen nhận event cập nhật trùng | Theo dõi Network khi staff đổi status | Một canonical event hoặc dedupe theo version/updatedAt |
| AUD-017 | P2 | Upload/R2 | uploads/banner/product | Không có DeleteObject khi replace/delete; banner upload lại đòi `products:manage` | Thay ảnh nhiều lần hoặc staff chỉ có banner permission | Lifecycle delete an toàn + permission đúng domain |
| AUD-018 | P2 | Customer Profile | schema + customer UI | `totalSpent/totalOrders` không được cập nhật; admin có thể hiển thị totalSpent luôn 0 | Hoàn tất nhiều đơn rồi xem khách hàng | Tính aggregate hoặc cập nhật nguyên tử theo order lifecycle |
| AUD-019 | P2 | Settings/Delivery | order fee + SettingsService | Zone fee 0 vừa là miễn phí vừa bị hiểu là dùng default; cache 30s chỉ theo process | Tạo zone phí 0, đặt đơn; chạy nhiều instance | Nullable override rõ nghĩa + distributed invalidation |
| AUD-020 | P2 | Addresses | `addresses.service.ts` | Count/default là check-then-write, DB không ràng buộc tối đa/một default | Gửi create/set-default đồng thời | Lock/constraint hoặc transaction isolation phù hợp |
| AUD-021 | P2 | Auth | Google linking + forgot password | Link Google đổi provider thành GOOGLE nhưng giữ passwordHash; forgot/reset/change chỉ nhận LOCAL | User local đăng nhập Google rồi quên mật khẩu | Hỗ trợ nhiều identity hoặc dựa trên passwordHash thay vì provider đơn |
| AUD-022 | P2 | Email | `mail.service.ts:sendPasswordReset()` | `name` được chèn trực tiếp vào HTML email | Đặt tên chứa HTML rồi yêu cầu reset | HTML escape dữ liệu động; template engine auto-escape |
| AUD-023 | P2 | Web Push | `frontend/public/sw.js` | Notification `linkUrl` có thể là absolute external URL và service worker mở trực tiếp | Tạo notification với link ngoài domain | Chỉ chấp nhận same-origin relative path |
| AUD-024 | P2 | Locations | `locations.service.ts` | Hai `Map` cache public không TTL/size limit, có thể tăng vô hạn | Gọi geocode nhiều input duy nhất | LRU/TTL cache với giới hạn, rate limit chuyên biệt |
| AUD-025 | P2 | AI/Privacy | `ai.service.ts`, `AiRecommendationLog` | Lưu raw prompt không retention; có thể chứa dữ liệu cá nhân | Gửi prompt nhạy cảm nhiều lần | Redact, retention policy, index/cleanup job |
| AUD-026 | P2 | Revenue performance | `revenue.service.ts` | Load toàn bộ order/order item trong range rồi group bằng JS | Query khoảng ngày lớn | Aggregate DB, limit/range guard, cache report |
| AUD-027 | P2 | Audit log | audit model/service | Thiếu user agent, changedFields; IP ít được truyền từ controller | Sửa entity rồi xem audit row | Capture request metadata và diff chuẩn hoá |
| AUD-028 | P2 | Frontend config | `frontend/src/lib/api.ts` | Production thiếu `NEXT_PUBLIC_API_URL` tự fallback localhost | Build/deploy thiếu env | Fail build/start trong production nếu thiếu env |
| AUD-029 | P2 | Environment docs | `.env.example` | Code dùng `NOMINATIM_CONTACT_EMAIL` và `NEXT_PUBLIC_SHOW_DEMO_ACCOUNTS` nhưng example thiếu; có key cũ/không dùng | Setup từ example sạch | Đồng bộ env schema/example tự động |
| AUD-030 | P2 | Dependencies | package lock/audit | 3 moderate backend, 4 moderate frontend | Chạy npm audit | Nâng có kiểm soát, không dùng `--force` mù quáng |
| AUD-031 | P3 | Tooling | `backend/package.json` | `npm run lint` luôn `--fix`, không phù hợp CI/audit read-only | Chạy lint trên worktree dirty | Tách `lint` và `lint:fix` |
| AUD-032 | P3 | Runtime roadmap | Node 20 + AWS SDK | AWS SDK cảnh báo các bản sau 2027 cần Node >=22 | Build hiện tại trên Node 20 | Lập kế hoạch Node 22 LTS |
| AUD-033 | P3 | Frontend realtime | payment/order pages/providers | Có thể mở nhiều socket connection cho order, payment và global subscriber | Mở payment page và quan sát connections | Dùng shared connection/provider, giữ room isolation |

# 4. Chi tiết lỗi ưu tiên

## AUD-001 - Huỷ đơn đã thanh toán không xử lý payment/refund

- **Mức độ:** P0.
- **File/hàm:** `backend/src/orders/orders.service.ts`, `cancel()`.
- **Hiện trạng:** Chỉ kiểm tra order status là PENDING/CONFIRMED, sau đó đổi order sang CANCELLED và hoàn tồn kho. Không kiểm tra `paymentStatus`, không đổi payment, không refund, không giảm promotion usage.
- **Nguyên nhân gốc:** Order lifecycle và payment lifecycle được xử lý độc lập, thiếu invariant cho cancel.
- **Tác động:** Đơn CANCELLED nhưng tiền vẫn PAID, doanh thu có thể vẫn tính, khách không được hoàn tiền và tồn kho đã được trả lại.
- **Tái hiện:** Tạo đơn PayOS/Cash, xác nhận PAID khi order còn PENDING/CONFIRMED, gọi `POST /orders/:id/cancel`.
- **Hướng sửa:** Chốt policy: paid order không được cancel trực tiếp hoặc bắt buộc tạo refund workflow; toàn bộ order/payment/stock/promotion phải ở transaction/outbox nhất quán.
- **Test cần có:** cancel unpaid; cancel paid; provider refund fail; retry cancel; concurrent cancel/payment webhook.

## AUD-002 - Huỷ món làm sai tổng tiền

- **Mức độ:** P0.
- **File/hàm:** `backend/src/orders/orders.service.ts:560`, `cancelItem()`.
- **Hiện trạng:** `subtotalAmount` và `totalAmount` cùng decrement `price * quantity`. Discount và delivery fee không được tính lại; payment không được reconcile; mọi trạng thái trừ CANCELLED/COMPLETED đều được phép.
- **Tác động:** Total có thể âm/sai, promotion minimum/free-delivery threshold sai, amount đã trả khác order total.
- **Tái hiện:** Đơn có promotion hoặc free-delivery threshold, thanh toán, sau đó staff huỷ một item.
- **Hướng sửa:** Reprice từ active items và rule snapshot; chặn huỷ paid nếu chưa có refund/adjustment; cập nhật atomically.
- **Test cần có:** percent/fixed promotion, huỷ item cuối, paid/unpaid, concurrent cancel item.

## AUD-003 - Race condition tạo/xác nhận payment

- **Mức độ:** P0.
- **File/hàm:** `backend/src/payments/payments.service.ts`, `payCash()`, `confirmManualPayment()`, `createManualQrPayment()`.
- **Hiện trạng:** Các hàm đọc trạng thái trước transaction rồi tạo/update không có điều kiện trạng thái tại thời điểm write. Schema chỉ unique provider reference, không có invariant “một payment thành công cho một order”.
- **Tác động:** Payment PAID trùng, email/push/socket trùng, audit/payment log trùng.
- **Tái hiện:** Gửi hai request Cash hoặc confirm manual QR song song.
- **Hướng sửa:** Conditional update (`status=PENDING`), idempotency key, unique active/successful payment invariant hoặc payment attempt state machine; side effect qua outbox.
- **Test cần có:** 10 request đồng thời, webhook và cash chạy đồng thời, retry cùng idempotency key.

## AUD-004 - Checkout không idempotent

- **Mức độ:** P0.
- **File/hàm:** `backend/src/orders/orders.service.ts:134`, `create()`.
- **Hiện trạng:** Cart được đọc trước transaction. Hai request có thể cùng giữ snapshot items; request thứ hai vẫn tạo order dù request thứ nhất đã xoá cart item, miễn tồn kho còn đủ.
- **Tác động:** Tạo đơn/trừ tồn kho hai lần khi double click, retry mạng hoặc client timeout.
- **Hướng sửa:** Client-generated idempotency key có unique constraint theo customer; consume/lock cart trong transaction; trả lại order cũ khi retry.
- **Test cần có:** double click, timeout/retry, concurrent stock boundary.

## AUD-005 - POS để lại trạng thái bán phần khi provider lỗi

- **Mức độ:** P1.
- **File/hàm:** `backend/src/staff-pos/staff-pos.service.ts:159-250`.
- **Hiện trạng:** Order và stock commit trước; QR/PayOS được tạo sau commit. Exception từ provider làm request fail nhưng order tồn tại.
- **Tác động:** Staff retry tạo order trùng, tồn kho trừ thêm; UI tưởng giao dịch thất bại hoàn toàn.
- **Hướng sửa:** Trả order ở trạng thái PAYMENT_SETUP_FAILED có retry idempotent, hoặc orchestration/outbox/compensation rõ ràng.

## AUD-006 - Promotion vượt usage limit khi concurrent

- **Mức độ:** P1.
- **File/hàm:** `backend/src/promotions/promotions.service.ts:260`, `orders.service.ts:281`.
- **Hiện trạng:** `usedCount >= usageLimit` được đọc trước order transaction; transaction sau đó increment vô điều kiện.
- **Tác động:** Nhiều khách dùng cùng lượt cuối, giảm tiền vượt ngân sách campaign.
- **Hướng sửa:** Conditional update `usedCount < usageLimit` trong transaction và xác nhận affected row.

## AUD-007 - Read state của role notification bị dùng chung

- **Mức độ:** P1.
- **File/hàm:** `backend/src/notifications/notifications.service.ts:39-171`; model Notification chỉ có một `readAt`.
- **Hiện trạng:** User nhìn thấy row theo role; mark read cập nhật chính row đó và phát event role room.
- **Tác động:** Badge/unread của staff khác thay đổi dù họ chưa đọc.
- **Hướng sửa:** Notification template + recipient/read receipt theo user; role chỉ dùng để fan-out lúc tạo.

## AUD-008 - Công thức revenue không phản ánh tiền thực nhận

- **Mức độ:** P1.
- **File/hàm:** `backend/src/revenue/revenue.service.ts:19`, `backend/src/dashboard/dashboard.service.ts:7`.
- **Hiện trạng:** Sum dùng `COMPLETED OR PAID`; average chia cho `paidOrders` dù sum còn chứa completed-unpaid.
- **Tác động:** KPI và export sai; paid-cancelled vẫn có thể vào doanh thu.
- **Hướng sửa:** Định nghĩa gross/net/refund/cancel rõ ràng từ payment ledger; cùng một predicate cho numerator/denominator.

## AUD-009 - E2E không cô lập và đang stale

- **Mức độ:** P1.
- **File/hàm:** `backend/test/app.e2e-spec.ts`.
- **Bằng chứng runtime:** 7/15 test fail; SMTP Gmail thật trả 535; test products mong route/admin contract cũ; helper chỉ unwrap `data` nên mất `meta`; test payment dùng route/shape cũ; totals thành NaN.
- **Nguy cơ:** Test import `AppModule`, load `.env` hiện tại, ghi DB thật; cleanup chỉ nằm trong từng happy path và `afterEach` chỉ đóng app. Test fail có thể để lại record E2E.
- **Hướng sửa:** DB container/schema test riêng, `.env.test`, override Mail/PayOS/R2/Web Push, global cleanup trong `finally/afterAll`, cập nhật helper theo response envelope.
- **Lưu ý:** Audit không tự xoá dữ liệu E2E còn sót để tránh thao tác phá huỷ.

## AUD-010/AUD-011 - Cấu hình production không fail fast

- `ConfigModule.forRoot()` không có `validationSchema`/`validate`.
- Gateway CORS đọc `process.env.FRONTEND_URL` trong decorator; đây là thời điểm module evaluation, không bảo đảm ConfigModule đã nạp file `.env`.
- `NEXT_PUBLIC_API_URL` fallback localhost ngay cả production.
- Không có artifact deploy/health orchestration/CI trong repository.
- **Hướng sửa:** typed config factory + startup schema; socket adapter cấu hình sau bootstrap; production frontend yêu cầu env; thêm CI build/test/security gate.

## AUD-012 - Payment endpoint thiếu permission-level authorization

- **File:** `backend/src/payments/payments.controller.ts` và role check trong service.
- **Hiện trạng:** `payCash` và `confirmManualPayment` chấp nhận mọi user role STAFF; không yêu cầu `orders:manage` hoặc `pos:use`.
- **Tái hiện:** Thu hồi permission của staff nhưng giữ account active/JWT, gọi endpoint trực tiếp.
- **Hướng sửa:** Xác định permission riêng `payments:manage` hoặc reuse rule đã thống nhất, áp dụng backend guard và test forbidden.

## AUD-013 - Order status contract lệch giữa backend và select

| Nhãn | Frontend/API/DB value | Backend enum | Select hiện có |
| --- | --- | --- | --- |
| Đang chờ xử lý | `PENDING` | Có | Có |
| Đã xác nhận | `CONFIRMED` | Có | Có |
| Đang chuẩn bị món | `PREPARING` | Có | Có |
| Đã sẵn sàng | `READY` | Có | **Thiếu** |
| Đang giao hàng | `DELIVERING` | Có | Có |
| Hoàn thành | `COMPLETED` | Có | Có |
| Đã huỷ | `CANCELLED` | Có | Có |

`OrderStatusUpdateForm` dùng controlled `value`, nhưng `useState(currentStatus)` chỉ chạy khi mount. Khi socket/parent đổi prop, local state vẫn có thể giữ status cũ. Đây là nguyên nhân select và timeline có thể lệch nhau.

# 5. Lỗi bảo mật

## Phát hiện

1. **Broken access control (P1):** payment confirmation thiếu permission guard (AUD-012).
2. **Guest cart capability/IDOR risk (P1):** session ID do client đưa vào, không unique/ký/rotate (AUD-014). Độ khó đoán UUID làm giảm khả năng brute force nhưng không thay thế ownership.
3. **Open redirect/phishing qua push (P2):** service worker mở absolute notification URL (AUD-023).
4. **HTML injection trong email (P2):** tên user không được escape (AUD-022).
5. **Rate limit phân tán:** Throttler in-memory, chưa có shared store/trust proxy policy; nhiều instance có thể nới giới hạn thực tế.
6. **Environment secret validation:** không phát hiện secret hard-code hoặc `.env` tracked, nhưng thiếu startup validation/rotation documentation.
7. **Dependency advisories:** 7 moderate tổng cộng, chưa có high/critical.

## Kiểm soát tốt

- Password bcrypt; reset token/refresh token lưu hash; access token có jti và revocation check.
- Account deleted/inactive bị kiểm tra trong auth/socket.
- CORS dùng allowlist, Helmet được bật, Swagger production có điều kiện/basic auth.
- DTO whitelist/forbid; không tìm thấy raw SQL, `eval`, shell execution hoặc path traversal.
- Response interceptor loại các key nhạy cảm phổ biến.
- PayOS webhook verify signature và amount; private VAPID key không được public.
- Upload không tin duy nhất MIME header mà kiểm tra cả magic bytes.

# 6. Lỗi dữ liệu và transaction

- P0: cancel paid order, cancel item repricing, duplicate payment, duplicate order.
- P1: POS commit trước provider, promotion usage race, webhook concurrency.
- Cart `sessionId` chỉ có index, không unique; concurrent create có thể sinh nhiều cart cùng session.
- Address không có invariant DB cho một default/customer; giới hạn 10 chỉ được enforce bằng count trong transaction.
- Customer profile aggregate không được duy trì.
- Promotion usage không giảm/đối soát khi huỷ đơn.
- Order code có unique constraint nhưng generator count + `Math.random()` không retry explicit khi collision.
- Không tìm thấy `$queryRaw`/`$executeRaw`; rủi ro SQL injection trực tiếp thấp.

# 7. Lỗi frontend và UI

- Production build và lint pass; không thấy server component dùng browser API sai gây build fail.
- API envelope mới được normalize tập trung; các E2E stale không chứng minh frontend runtime sai. Frontend build không thay thế runtime test.
- Order status select thiếu READY và không sync prop (AUD-013).
- Frontend không có automated unit/component/E2E test, nên loading/error/retry/responsive/accessibility trên 61 route chưa được xác minh tự động.
- Có các `router.refresh()` ở attendance và generic action helpers; không phải polling, nhưng cần kiểm tra lại blast radius khi thao tác.
- `dangerouslySetInnerHTML` chỉ dùng cho JSON-LD và đã escape ký tự `<`; chưa thấy XSS trực tiếp tại vị trí này.
- `API_BASE_URL` production fallback localhost (AUD-028).
- Source tiếng Việt là UTF-8 chuẩn; PowerShell mặc định có thể hiển thị sai nếu không dùng `-Encoding utf8`, không phải lỗi source.

# 8. Lỗi tích hợp bên thứ ba

| Tích hợp | Đánh giá |
| --- | --- |
| PayOS | Signature/amount check tốt; còn race concurrent webhook, orphan link khi concurrent create và POS partial commit |
| QR thủ công | Payload được build nội bộ và render local; cần test ngân hàng thật ở staging, chưa thể kết luận từ source |
| SMTP | Có verify/log và forgot-password yêu cầu delivery; E2E đang gọi Gmail thật và fail 535; template HTML chưa escape name |
| R2 | Validation upload tốt; không delete object khi replace/delete; permission banner bị gắn vào product |
| Web Push | VAPID/private handling và 404/410 cleanup tốt; click URL cần same-origin validation |
| Socket.IO | Auth/room/reconnect cleanup tốt; CORS init và duplicate events cần sửa |
| Nominatim | URL cố định, timeout 5s; cache in-memory không giới hạn và example thiếu contact email |
| AI | Không có provider/model bên ngoài; không có hallucination/provider cost, nhưng raw prompt retention cần policy |

# 9. Test còn thiếu

Ưu tiên phải bổ sung trước production:

1. Concurrent checkout với idempotency và stock boundary.
2. Concurrent cash/manual QR/PayOS webhook.
3. Cancel paid order và partial item cancellation với promotion/delivery/refund.
4. Promotion usage limit ở lượt cuối.
5. RBAC/permission matrix cho mọi endpoint payment/order/admin.
6. Notification read receipt giữa hai user cùng role.
7. Guest cart session isolation/merge/rotation.
8. Socket join room unauthorized, reconnect, duplicate event và event ordering.
9. PayOS invalid signature, amount mismatch, duplicate reference, provider timeout.
10. SMTP/R2/Web Push mocks: success, timeout, 401/403, 404/410.
11. Frontend order status select sync, API envelope, auth expiration và error boundary.
12. Browser E2E customer/admin/staff trên database test disposable.

Coverage hiện tại: chỉ 2 unit test backend và 15 E2E monolithic đang fail; frontend không có test. Không có bằng chứng coverage đủ cho Auth, Orders, Payments, RBAC hoặc concurrency.

# 10. API contract có vấn đề

| Endpoint | Backend hiện tại | Caller/test có vấn đề | Kết luận |
| --- | --- | --- | --- |
| `POST /orders` | Envelope detail | E2E đọc được detail nhưng không kiểm tra idempotency | Contract đúng, business invariant thiếu |
| `GET /public/products` | `data: []`, `meta` top-level | E2E helper mong `.items` trong data | Test stale; frontend helper hiện normalize được |
| `GET /products` | Admin-protected | E2E gọi không token và mong 200 | Test/route expectation stale; public phải dùng `/public/products` |
| `POST /payments/cash` | Detail payment envelope | Backend thiếu permission-level guard | Authorization mismatch với UI permission |
| `PATCH /payments/:id/confirm-manual` | Detail payment envelope | Backend thiếu permission-level guard | Authorization mismatch với UI permission |
| `POST /payments/payos/webhook` | Signed webhook, envelope response | Concurrent idempotency chưa đóng kín | Cần conditional state transition |
| `GET /audit-logs` | Paginated envelope | E2E mong `data.items` | Test stale |
| `GET /notifications/my` | Paginated + unread extra | Shape được interceptor/frontend hỗ trợ | Contract ổn; read model sai nghiệp vụ |

# 11. Dependency có vấn đề

- Backend `npm audit --omit=dev`: 3 moderate qua Prisma CLI/dev dependency chain; không có high/critical.
- Frontend: 4 moderate, gồm chain Next/PostCSS và NextAuth/uuid; không có high/critical.
- Không chạy `npm audit fix --force` vì đề xuất có thể gây downgrade/breaking change.
- Runtime Node 20.19.4 hiện build được; AWS SDK đã cảnh báo roadmap Node >=22 sau 2027.
- Test stack Jest 30 và ts-jest 29 vẫn chạy unit hiện tại, nhưng coverage quá nhỏ để kết luận tương thích toàn bộ transformer edge case.

# 12. Danh sách sửa theo thứ tự

## P0 - chặn release

1. AUD-001: policy cancel/refund cho paid order.
2. AUD-002: reprice/refund khi huỷ item.
3. AUD-003: idempotency/conditional write cho payment.
4. AUD-004: idempotency checkout.

## P1 - phải hoàn tất trước staging sign-off

1. [x] AUD-005/AUD-015: orchestration POS/PayOS và webhook concurrency.
2. [x] AUD-006: promotion limit atomic.
3. [x] AUD-007: notification recipient/read receipt.
4. [x] AUD-008: định nghĩa revenue/payment ledger.
5. [x] AUD-009: test environment isolated và cập nhật E2E contract.
6. [x] AUD-010/AUD-011: production config validation/socket CORS.
7. [x] AUD-012: payment permission guard.
8. [x] AUD-013: READY + realtime state sync.
9. [x] AUD-014: guest cart session ownership/uniqueness.

**P1 gate:** PASS. Nhóm P2 AUD-016 đến AUD-030 đã được remediation trong đợt tiếp theo.

## P2

| ID | Trạng thái | Remediation |
| --- | --- | --- |
| AUD-016 | PASS | Chuẩn hóa `order.created`/`order.updated`, loại event alias gây xử lý trùng |
| AUD-017 | PASS | R2 delete lifecycle, URL ownership guard và permission upload riêng cho banner |
| AUD-018 | PASS | Tính `totalSpent`/`totalOrders` từ aggregate đơn đã ghi nhận doanh thu |
| AUD-019 | PASS | `null` dùng phí mặc định, `0` là miễn phí; bỏ cache Settings theo process |
| AUD-020 | PASS | Khóa transaction theo customer và unique nullable key cho địa chỉ mặc định |
| AUD-021 | PASS | Password flow dựa trên `passwordHash`; liên kết Google không ghi đè provider local |
| AUD-022 | PASS | Escape toàn bộ dữ liệu động trong HTML email reset password |
| AUD-023 | PASS | Push URL chỉ chấp nhận same-origin relative path ở backend và service worker |
| AUD-024 | PASS | Geocode/reverse cache chuyển sang TTL LRU giới hạn 500 entry |
| AUD-025 | PASS | Redact prompt, SHA-256 hash và retention 30 ngày có cleanup/index |
| AUD-026 | PASS | Revenue series/top/stats aggregate tại DB và giới hạn range 5 năm |
| AUD-027 | PASS | Audit tự capture IP/User-Agent và changed fields qua request context |
| AUD-028 | PASS | Production fail-fast khi thiếu/sai `NEXT_PUBLIC_API_URL` |
| AUD-029 | PASS | Đồng bộ env example và validation cho PayOS/Nominatim/demo account |
| AUD-030 | PASS | Override dependency có kiểm soát; backend/frontend `npm audit` về 0 |

**P2 gate:** PASS trên unit test, backend E2E, migration disposable DB, lint/build và dependency audit. R2/SMTP/PayOS/Web Push thực tế vẫn cần staging credentials để xác minh provider end-to-end.

## P3

| ID | Trạng thái | Remediation |
| --- | --- | --- |
| AUD-031 | PASS | Tách `lint` read-only và `lint:fix` có quyền ghi; CI chỉ chạy script read-only |
| AUD-032 | PASS | Chọn Node.js 22 qua `.nvmrc`, bổ sung roadmap canary/rollback và CI matrix Node 20/22 |
| AUD-033 | PASS | Dùng một Socket.IO `Manager` chung cho notification/order/payment; feature chỉ subscribe và join/leave room chi tiết |

**P3 gate:** PASS trên Node 20.19.4 với lint/build, 46 unit test, health check và dependency audit. Node 22 được kiểm tra bằng CI matrix trước merge; E2E local chưa chạy lại vì Docker daemon không hoạt động và test suite từ chối dùng database không có tên `test`.

# 13. Đánh giá production readiness sau remediation P1

| Tiêu chí | Điểm /10 | Nhận xét |
| --- | ---: | --- |
| Build | 9.0 | Cả hai production build pass |
| Type safety | 8.0 | Lint/build tốt; không thấy `any`/ts-ignore trong app source |
| Business logic | 7.0 | P0/P1 order/payment/promotion invariant đã có conditional write và test concurrency; refund workflow đầy đủ vẫn chưa có |
| Database integrity | 7.0 | Có idempotency/receipt/cart unique migration; các race P2 về address/default vẫn còn |
| Authentication | 8.0 | JWT/refresh/reset tốt; Google-provider edge case còn tồn tại |
| Authorization | 8.0 | Payment confirmation đã có permission guard; permission matrix các module khác vẫn cần regression UI |
| Security | 7.0 | Guest cart dùng token ký và startup config fail-fast; push URL/email HTML P2 vẫn còn |
| Payment | 7.0 | Payment/POS/webhook race P0/P1 đã có conditional transition; refund/reconciliation production vẫn cần hoàn thiện |
| Notifications | 7.5 | Read receipt theo user và socket user room đã tách; scale/distributed socket chưa được kiểm thử |
| AI | 7.0 | Rule-based an toàn hơn LLM; privacy retention chưa có |
| Error handling | 8.0 | Global filter/timeout tốt; provider/test isolation còn yếu |
| Frontend UX | 7.0 | Build tốt, nhiều shared state; status select và thiếu test runtime |
| Performance | 6.0 | Pagination phổ biến; report/cache/socket còn vấn đề scale |
| Test coverage | 6.0 | 36 unit + 17 backend E2E pass; vẫn chưa có frontend test/browser E2E |
| Deployment readiness | 5.0 | Có env validation và DB test disposable; vẫn không có CI/deploy artifact |

**Điểm tổng hợp sau P1:** 6.9/10.
**Kết luận:** **P1 gate đã pass, nhưng chưa nên production**.

Các invariant P0/P1 hiện có unit/E2E và migration trên database disposable. Production sign-off vẫn cần xử lý P2 phù hợp, CI/deploy artifact, browser E2E và kiểm thử PayOS/SMTP/R2/Web Push trong sandbox hoặc staging thật.

# 14. Checklist E2E thủ công còn chờ môi trường cô lập

| Flow | Trạng thái | Điều kiện để chạy an toàn |
| --- | --- | --- |
| Register/login/forgot/change password | Chưa thể kết luận | SMTP mock/test inbox + DB test |
| Catalog/search/filter/favorite/cart | Chưa thể kết luận | Seed fixture trong DB disposable |
| Checkout/Cash/Manual QR/PayOS | Chưa thể kết luận | PayOS sandbox/mock + idempotency tests |
| Order tracking/Socket/Push | Chưa thể kết luận | HTTPS staging + VAPID test + hai session user |
| Admin CRUD/upload | Chưa thể kết luận | R2 test bucket + cleanup |
| Staff POS/Kitchen/payment | Chưa thể kết luận | DB/provider test và permission matrix fixture |
| AI recommendation | Chưa thể kết luận | Fixture products + privacy-safe prompt data |

Không được chuyển các dòng này sang PASS chỉ dựa trên đọc source hoặc production build. Mỗi flow cần lưu request/response, DB assertion và kết quả UI từ môi trường test riêng.
