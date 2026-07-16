import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { ProductForm } from "@/features/catalog/product-form";
import { createProductAction } from "@/features/catalog/actions";
import { getCategories } from "@/features/catalog/api";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo sản phẩm mới cho thực đơn."
        title="Sản phẩm mới"
      />
      <ProductForm action={createProductAction} categories={categories} />
    </AdminPage>
  );
}
