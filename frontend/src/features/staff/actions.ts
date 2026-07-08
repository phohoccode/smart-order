'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ActionResult } from '@/lib/api-error';
import { toActionError } from '@/lib/api-error';
import {
  checkIn,
  checkOut,
  createStaff,
  deleteStaff,
  updateStaff,
  updateStaffPermission,
  updateStaffStatus,
} from './api';
import type { UserStatus } from './types';

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

export async function createStaffAction(formData: FormData): Promise<ActionResult | never> {
  try {
    await createStaff({
      name: formData.get('name')?.toString() ?? '',
      email: optionalString(formData.get('email')),
      phone: optionalString(formData.get('phone')),
      password: formData.get('password')?.toString() ?? '',
    });
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/staff');
  redirect('/admin/staff');
}

export async function updateStaffAction(id: string, formData: FormData): Promise<ActionResult | never> {
  try {
    await updateStaff(id, {
      name: formData.get('name')?.toString() ?? '',
      email: optionalString(formData.get('email')),
      phone: optionalString(formData.get('phone')),
      password: optionalString(formData.get('password')),
    });
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/staff');
  redirect('/admin/staff');
}

export async function deleteStaffAction(id: string): Promise<ActionResult> {
  try {
    await deleteStaff(id);
    revalidatePath('/admin/staff');
    return { success: true, message: 'Đã xoá nhân viên.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateStaffStatusAction(
  id: string,
  status: UserStatus,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await updateStaffStatus(id, status);
    revalidatePath('/admin/staff');
    return { success: true, message: 'Đã cập nhật trạng thái nhân viên.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateStaffPermissionAction(id: string, formData: FormData): Promise<ActionResult | never> {
  try {
    const permissionIds = formData.getAll('permissionIds').map((value) => value.toString());
    await updateStaffPermission(id, permissionIds);
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath('/admin/staff');
  redirect('/admin/staff?permissionsUpdated=1');
}

export async function checkInAction(): Promise<ActionResult> {
  try {
    await checkIn();
    revalidatePath('/staff/attendance');
    return { success: true, message: 'Đã vào ca.' };
  } catch (error) {
    return toActionError(error);
  }
}

export async function checkOutAction(): Promise<ActionResult> {
  try {
    await checkOut();
    revalidatePath('/staff/attendance');
    return { success: true, message: 'Đã ra ca.' };
  } catch (error) {
    return toActionError(error);
  }
}

