import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader description="Hệ thống settings placeholder." title="Cài đặt" />
      <EmptyState
        description="This section is prepared by Phase 4 and will be implemented in its planned feature phase."
        title="No workflow implemented yet"
      />
    </div>
  );
}
