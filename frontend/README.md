# SmartOrder Frontend

Frontend SmartOrder dùng Next.js App Router, NextAuth, Tailwind CSS và các component UI dùng chung cho customer, staff và admin.

## Cài Đặt

```bash
npm install
cp .env.example .env
```

Trên Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Chạy Local

```bash
npm run dev
```

Ứng dụng mặc định: `http://localhost:3000`

Backend API mặc định: `http://localhost:3001`

## Biến Môi Trường

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_SITE_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Không commit file `.env` thật.

## Kiểm Tra

```bash
npm run build
npm run lint
```

## Ghi Chú Release

- Ảnh sản phẩm và QR dùng `next/image`.
- Auth dùng access token ngắn hạn và refresh token rotation từ backend.
- Các route admin/staff/customer được guard theo session và permission.
