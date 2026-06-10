import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="AI recommendation starts in Phase 14."
        title="AI advisor"
      />
      <EmptyState
        description="This section is prepared by Phase 4 and will be implemented in its planned feature phase."
        title="No workflow implemented yet"
      />
    </div>
  );
}

