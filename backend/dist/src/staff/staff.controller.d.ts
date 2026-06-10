import { UserStatus } from '@prisma/client';
import type { AuthUser } from '../common/types/auth-user';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffPermissionsDto } from './dto/update-staff-permissions.dto';
import { UpdateStaffStatusDto } from './dto/update-staff-status.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { StaffService } from './staff.service';
export declare class StaffController {
    private readonly staffService;
    constructor(staffService: StaffService);
    findAll(status?: UserStatus): import("@prisma/client").Prisma.PrismaPromise<({
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    })[]>;
    listPermissions(): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        description: string | null;
    }[]>;
    create(user: AuthUser, dto: CreateStaffDto): Promise<{
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findOne(id: string): Promise<{
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    update(user: AuthUser, id: string, dto: UpdateStaffDto): Promise<{
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    remove(user: AuthUser, id: string): Promise<{
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updateStatus(user: AuthUser, id: string, dto: UpdateStaffStatusDto): Promise<{
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updatePermissions(user: AuthUser, id: string, dto: UpdateStaffPermissionsDto): Promise<{
        attendances: {
            id: string;
            status: import("@prisma/client").$Enums.AttendanceStatus;
            createdAt: Date;
            updatedAt: Date;
            staffId: string;
            workDate: Date;
            shiftCode: string;
            checkInAt: Date;
            checkOutAt: Date | null;
            workingMinutes: number | null;
        }[];
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
}
