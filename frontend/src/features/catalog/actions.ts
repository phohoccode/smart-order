'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ActionResult } from '@/lib/api-error';
import { toActionError } from '@/lib/api-error';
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

export async function createCategoryAction(formData: FormData): Promise<ActionResult> {
  try {
    await createCategory({
      name: formData.get('name')?.toString() ?? '',
      slug: optionalString(formData.get('slug')),
      description: optionalString(formData.get('description')),
      isActive: checkbox(formData.get('isActive')),
    });

    revalidatePath('/admin/categories');
    return { success: true, message: 'Đã tạo danh mục.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateCategoryAction(id: string, formData: FormData): Promise<ActionResult> {
  try {
    await updateCategory(id, {
      name: formData.get('name')?.toString() ?? '',
      slug: optionalString(formData.get('slug')),
      description: optionalString(formData.get('description')),
      isActive: checkbox(formData.get('isActive')),
    });

    revalidatePath('/admin/categories');
    return { success: true, message: 'Đã cập nhật danh mục.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    await deleteCategory(id);
    revalidatePath('/admin/categories');
    return { success: true, message: 'Đã xoá danh mục.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function createProductAction(formData: FormData): Promise<ActionResult | never> {
  try {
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
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProductAction(id: string, formData: FormData): Promise<ActionResult | never> {
  try {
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
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProductStatusAction(
  id: string,
  status: string,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await updateProductStatus(id, status);
    revalidatePath('/admin/products');
    return { success: true, message: 'Đã cập nhật trạng thái sản phẩm.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    await deleteProduct(id);
    revalidatePath('/admin/products');
    return { success: true, message: 'Đã xoá sản phẩm.' };
  } catch (error) {
    return toActionError(error);
  }
}
