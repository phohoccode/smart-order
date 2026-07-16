import { notFound } from "next/navigation";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { updateCategoryAction } from "@/features/catalog/actions";
import { CategoryForm } from "@/features/catalog/category-form";
import { getCategory } from "@/features/catalog/api";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await getCategory(id).catch(() => null);

  if (!category) notFound();

  return (
    <AdminPage>
      <AdminPageHeader
        description="Cập nhật tên, slug, mô tả và trạng thái danh mục."
        title="Sửa danh mục"
      />
      <CategoryForm
        action={updateCategoryAction.bind(null, id)}
        category={category}
      />
    </AdminPage>
  );
}
