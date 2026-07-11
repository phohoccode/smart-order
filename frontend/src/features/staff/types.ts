export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'LOCKED';
export type AttendanceStatus = 'CHECKED_IN' | 'CHECKED_OUT';

export type Permission = {
  id: string;
  code: string;
  name: string;
  description: string | null;
};

export type StaffUser = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
  userPermissions: Array<{ permission: Permission }>;
  attendances: StaffAttendance[];
};

export type PaginatedStaffUser = {
  items: StaffUser[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type StaffAttendance = {
  id: string;
  staffId: string;
  workDate: string;
  shiftCode: string;
  checkInAt: string;
  checkOutAt: string | null;
  workingMinutes: number | null;
  status: AttendanceStatus;
  createdAt: string;
  updatedAt: string;
  staff?: Pick<StaffUser, 'id' | 'name' | 'email' | 'phone' | 'status'>;
};

export type PaginatedStaffAttendance = {
  items: StaffAttendance[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
