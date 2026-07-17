import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { createCategoryAction } from "@/features/catalog/actions";
import { CategoryForm } from "@/features/catalog/category-form";

export default function NewCategoryPage() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo nhóm sản phẩm để phân loại thực đơn."
        title="Danh mục mới"
      />
      <CategoryForm
        action={createCategoryAction}
        successRedirect="/admin/categories"
      />
    </AdminPage>
  );
}
