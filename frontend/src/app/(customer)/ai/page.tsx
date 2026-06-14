import type { Metadata } from "next";
import { Bot } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { AiRecommendationPage } from "@/features/ai/ai-recommendation-page";
import { getPublicSettings } from "@/features/settings/api";
import { getSystemDisplayName } from "@/features/settings/settings-ui";

import { buildMetadata } from "@/lib/seo";
export const metadata: Metadata = buildMetadata({
  canonical: "/ai",
  description:
    "Nhận gợi ý món phù hợp theo khẩu vị, ngân sách và nhu cầu của bạn.",
  title: "AI tư vấn chọn món",
});

export default async function Page() {
  const settings = await getPublicSettings().catch(() => null);
  const aiEnabled = settings?.aiRecommendationEnabled ?? true;
  const systemName = getSystemDisplayName(settings);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "AI tư vấn chọn món" },
        ]}
      />
      <PageHeader
        description="Tìm món phù hợp theo khẩu vị, ngân sách và nhu cầu của bạn."
        icon={Bot}
        title="AI tư vấn chọn món"
      />
      {aiEnabled ? (
        <AiRecommendationPage systemName={systemName} />
      ) : (
        <EmptyState
          description="Vui lòng quay lại sau hoặc liên hệ cửa hàng để được hỗ trợ chọn món."
          title="Tính năng AI tư vấn hiện đang tạm tắt"
        />
      )}
    </div>
  );
}
