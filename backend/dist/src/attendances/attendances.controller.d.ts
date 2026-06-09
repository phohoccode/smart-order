import type { AuthUser } from '../common/types/auth-user';
import { AttendancesService } from './attendances.service';
export declare class AttendancesController {
    private readonly attendancesService;
    constructor(attendancesService: AttendancesService);
    findAll(staffId?: string): import("@prisma/client").Prisma.PrismaPromise<({
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
            status: import("@prisma/client").$Enums.UserStatus;
        };
    } & {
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
    })[]>;
    findMy(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    checkIn(user: AuthUser): Promise<{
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
    }>;
    checkOut(user: AuthUser): Promise<{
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
    }>;
}
