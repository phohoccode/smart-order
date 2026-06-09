'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  checkIn,
  checkOut,
  createStaff,
  deleteStaff,
  updateStaff,
  updateStaffPermissions,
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

export async function updateStaffPermissionsAction(id: string, formData: FormData) {
  const permissionIds = formData.getAll('permissionIds').map((value) => value.toString());
  await updateStaffPermissions(id, permissionIds);
  revalidatePath('/admin/staff');
  redirect('/admin/staff');
}

export async function checkInAction() {
  await checkIn();
  revalidatePath('/staff/attendance');
}

export async function checkOutAction() {
  await checkOut();
  revalidatePath('/staff/attendance');
}
