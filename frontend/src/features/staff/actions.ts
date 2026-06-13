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

export async function createStaffAction(formData: FormData) {
  await createStaff({
    name: formData.get('name')?.toString() ?? '',
    email: optionalString(formData.get('email')),
    phone: optionalString(formData.get('phone')),
    password: formData.get('password')?.toString() ?? '',
  });

  revalidatePath('/admin/staff');
  redirect('/admin/staff');
}

export async function updateStaffAction(id: string, formData: FormData) {
  await updateStaff(id, {
    name: formData.get('name')?.toString() ?? '',
    email: optionalString(formData.get('email')),
    phone: optionalString(formData.get('phone')),
    password: optionalString(formData.get('password')),
  });

  revalidatePath('/admin/staff');
  redirect('/admin/staff');
}

export async function deleteStaffAction(id: string) {
  await deleteStaff(id);
  revalidatePath('/admin/staff');
}

export async function updateStaffStatusAction(id: string, status: UserStatus) {
  await updateStaffStatus(id, status);
  revalidatePath('/admin/staff');
}

export async function updateStaffPermissionAction(id: string, formData: FormData) {
  const permissionIds = formData.getAll('permissionIds').map((value) => value.toString());
  await updateStaffPermission(id, permissionIds);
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

