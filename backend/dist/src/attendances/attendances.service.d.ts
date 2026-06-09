import { PrismaService } from '../prisma/prisma.service';
export declare class AttendancesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    findMy(staffId: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    checkIn(staffId: string): Promise<{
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
    checkOut(staffId: string): Promise<{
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
    private startOfDay;
}
