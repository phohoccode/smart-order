import { PageHeader } from "@/components/shared/page-header";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { createPosOrderAction } from "@/features/pos/actions";
import { getPosProduct } from "@/features/pos/api";
import { PosScreen } from "@/features/pos/pos-screen";
import { getPublicSettings } from "@/features/settings/api";
import { parsePositiveInt } from "@/lib/search-params";
import { hasStaffPermission } from "@/lib/staff-permissions";

export default async function StaffPosPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!(await hasStaffPermission("pos:use"))) {
    return <ForbiddenState />;
  }

  const params = await searchParams;
  const page = parsePositiveInt(params.page, 1);
  const limit = parsePositiveInt(params.limit, 12);
  const [data, settings] = await Promise.all([
    getPosProduct({
      categoryId: params.categoryId,
      limit: String(limit),
      page: String(page),
      search: params.search,
    }),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Tạo đơn dùng tại chỗ hoặc mang đi tại quầy."
        title="Bán hàng tại quầy"
      />
      <PosScreen
        action={createPosOrderAction}
        categories={data.categories}
        initialCategoryId={params.categoryId ?? ""}
        initialSearch={params.search ?? ""}
        products={data.products}
        settings={settings}
      />
    </div>
  );
}
