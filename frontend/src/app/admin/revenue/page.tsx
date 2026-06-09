import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader description="Revenue reporting starts in Phase 13." title="Revenue" />
      <EmptyState
        description="This section is prepared by Phase 4 and will be implemented in its planned feature phase."
        title="No workflow implemented yet"
      />
    </div>
  );
}