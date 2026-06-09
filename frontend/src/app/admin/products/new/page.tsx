import { PageHeader } from '@/components/shared/page-header';
import { ProductForm } from '@/features/catalog/product-form';
import { createProductAction } from '@/features/catalog/actions';
import { getCategories } from '@/features/catalog/api';

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <PageHeader description="Create a new product for the menu." title="New product" />
      <ProductForm action={createProductAction} categories={categories} />
    </div>
  );
}