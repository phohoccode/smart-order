import { Bot } from 'lucide-react';
import { AiChatWidget } from '@/components/customer/ai-chat-widget';
import { AppBreadcrumb } from '@/components/shared/app-breadcrumb';
import { EmptyState } from '@/components/shared/empty-state';
import { PageHeader } from '@/components/shared/page-header';
import { getPublicSettings } from '@/features/settings/api';

export default async function Page() {
  const settings = await getPublicSettings().catch(() => null);
  const aiEnabled = settings?.aiRecommendationEnabled ?? true;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'AI tư vấn chọn món' },
        ]}
      />
      <PageHeader
        description="Gợi ý món phù hợp theo khẩu vị, ngân sách và nhu cầu của bạn."
        icon={Bot}
        title="AI tư vấn món"
      />
      {aiEnabled ? (
        <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          Nhấn nút{' '}
          <span className="font-medium text-foreground">Gợi ý AI</span> ở góc
          dưới để bắt đầu trò chuyện với trợ lý thực đơn.
          <AiChatWidget />
        </div>
      ) : (
        <EmptyState
          description="Vui lòng quay lại sau hoặc liên hệ cửa hàng để được hỗ trợ chọn món."
          title="Tính năng AI tư vấn hiện đang tạm tắt"
        />
      )}
    </div>
  );
}
