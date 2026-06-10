import { Prisma, UserStatus } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffPermissionsDto } from './dto/update-staff-permissions.dto';
import { UpdateStaffStatusDto } from './dto/update-staff-status.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
export declare class StaffService {
    private readonly prisma;
    private readonly auditLogs;
    private readonly mail;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService, mail: MailService);
    findAll(status?: UserStatus): Prisma.PrismaPromise<({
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
    create(dto: CreateStaffDto, actorId?: string): Promise<{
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
    update(id: string, dto: UpdateStaffDto, actorId?: string): Promise<{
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
    remove(id: string, actorId?: string): Promise<{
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
    updateStatus(id: string, dto: UpdateStaffStatusDto, actorId?: string): Promise<{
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
    listPermissions(): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        description: string | null;
    }[]>;
    updatePermissions(id: string, dto: UpdateStaffPermissionsDto, actorId?: string): Promise<{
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
    private snapshot;
    private ensureUniqueContact;
}
