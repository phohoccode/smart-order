import type { LucideIcon } from "lucide-react";
import {
  DashboardSkeleton,
  DetailSkeleton,
  FormSkeleton,
  LoadingRegion,
  TableSkeleton,
  ToolbarSkeleton,
} from "@/components/shared/loading-skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminPage, AdminPageHeader } from "./admin-page";

type AdminLoadingHeaderProps = {
  description: string;
  icon?: LucideIcon;
  title: string;
};

export function AdminListLoading({
  columns = 6,
  controls = 3,
  description,
  hasAction = true,
  icon,
  minWidth = 720,
  rows = 8,
  title,
}: AdminLoadingHeaderProps & {
  columns?: number;
  controls?: number;
  hasAction?: boolean;
  minWidth?: number;
  rows?: number;
}) {
  return (
    <AdminPage>
      <AdminPageHeader
        actions={hasAction ? <Skeleton className="h-12 w-full md:h-10 md:w-36" /> : undefined}
        description={description}
        icon={icon}
        title={title}
      />
      <LoadingRegion className="space-y-4 sm:space-y-6">
        {controls > 0 ? <ToolbarSkeleton controls={controls} /> : null}
        <TableSkeleton columns={columns} minWidth={minWidth} rows={rows} />
      </LoadingRegion>
    </AdminPage>
  );
}

export function AdminFormLoading({
  description,
  fields = 6,
  fieldsPerSection,
  icon,
  sections = 1,
  sidebarCards = 2,
  title,
}: AdminLoadingHeaderProps & {
  fields?: number;
  fieldsPerSection?: number[];
  sections?: number;
  sidebarCards?: number;
}) {
  return (
    <AdminPage>
      <AdminPageHeader description={description} icon={icon} title={title} />
      <LoadingRegion>
        <FormSkeleton
          fields={fields}
          fieldsPerSection={fieldsPerSection}
          sections={sections}
          sidebarCards={sidebarCards}
        />
      </LoadingRegion>
    </AdminPage>
  );
}

export function AdminDetailLoading({
  description,
  icon,
  sections = 4,
  title,
}: AdminLoadingHeaderProps & { sections?: number }) {
  return (
    <AdminPage>
      <AdminPageHeader description={description} icon={icon} title={title} />
      <LoadingRegion>
        <DetailSkeleton sections={sections} />
      </LoadingRegion>
    </AdminPage>
  );
}

export function AdminDashboardLoading({
  description,
  icon,
  stats = 4,
  title,
}: AdminLoadingHeaderProps & { stats?: number }) {
  return (
    <AdminPage>
      <AdminPageHeader description={description} icon={icon} title={title} />
      <LoadingRegion>
        <DashboardSkeleton stats={stats} />
      </LoadingRegion>
    </AdminPage>
  );
}
