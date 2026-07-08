import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Đơn hàng của tôi",
  "Trang lịch sử mua hàng cũ được chuyển sang Đơn hàng của tôi.",
);

export default function HistoryPage() {
  redirect("/orders");
}
