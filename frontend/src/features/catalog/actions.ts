'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  updateCategory,
  updateProduct,
  updateProductStatus,
} from './api';

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

function checkbox(value: FormDataEntryValue | null) {
  return value === 'on';
}

export async function createCategoryAction(formData: FormData) {
  await createCategory({
    name: formData.get('name')?.toString() ?? '',
    slug: optionalString(formData.get('slug')),
    description: optionalString(formData.get('description')),
    isActive: checkbox(formData.get('isActive')),
  });

  revalidatePath('/admin/categories');
}

export async function updateCategoryAction(id: string, formData: FormData) {
  await updateCategory(id, {
    name: formData.get('name')?.toString() ?? '',
    slug: optionalString(formData.get('slug')),
    description: optionalString(formData.get('description')),
    isActive: checkbox(formData.get('isActive')),
  });

  revalidatePath('/admin/categories');
}

export async function deleteCategoryAction(id: string) {
  await deleteCategory(id);
  revalidatePath('/admin/categories');
}

export async function createProductAction(formData: FormData) {
  await createProduct({
    name: formData.get('name')?.toString() ?? '',
    slug: optionalString(formData.get('slug')),
    description: optionalString(formData.get('description')),
    price: Number(formData.get('price') ?? 0),
    stock: Number(formData.get('stock') ?? 0),
    categoryId: formData.get('categoryId')?.toString() ?? '',
    status: formData.get('status')?.toString() ?? 'ACTIVE',
    isFeatured: checkbox(formData.get('isFeatured')),
    imageUrl: optionalString(formData.get('imageUrl')),
  });

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProductAction(id: string, formData: FormData) {
  await updateProduct(id, {
    name: formData.get('name')?.toString() ?? '',
    slug: optionalString(formData.get('slug')),
    description: optionalString(formData.get('description')),
    price: Number(formData.get('price') ?? 0),
    stock: Number(formData.get('stock') ?? 0),
    categoryId: formData.get('categoryId')?.toString() ?? '',
    status: formData.get('status')?.toString() ?? 'ACTIVE',
    isFeatured: checkbox(formData.get('isFeatured')),
    imageUrl: optionalString(formData.get('imageUrl')),
  });

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProductStatusAction(id: string, status: string) {
  await updateProductStatus(id, status);
  revalidatePath('/admin/products');
}

export async function deleteProductAction(id: string) {
  await deleteProduct(id);
  revalidatePath('/admin/products');
}
