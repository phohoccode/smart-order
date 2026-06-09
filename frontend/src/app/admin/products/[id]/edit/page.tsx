import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/shared/page-header';
import { ProductForm } from '@/features/catalog/product-form';
import { updateProductAction } from '@/features/catalog/actions';
import { getCategories, getProduct } from '@/features/catalog/api';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [categories, product] = await Promise.all([
    getCategories(),
    getProduct(id).catch(() => null),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <PageHeader description="Update product details, inventory, and status." title="Edit product" />
      <ProductForm action={updateProductAction.bind(null, id)} categories={categories} product={product} />
    </div>
  );
}