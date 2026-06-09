"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendancesService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const attendanceInclude = {
    staff: {
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            status: true,
        },
    },
};
let AttendancesService = class AttendancesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(staffId) {
        return this.prisma.staffAttendance.findMany({
            where: {
                staffId,
                staff: { role: client_1.UserRole.STAFF, deletedAt: null },
            },
            include: attendanceInclude,
            orderBy: [{ workDate: 'desc' }, { createdAt: 'desc' }],
            take: 200,
        });
    }
    findMy(staffId) {
        return this.prisma.staffAttendance.findMany({
            where: { staffId },
            orderBy: [{ workDate: 'desc' }, { createdAt: 'desc' }],
            take: 100,
        });
    }
    async checkIn(staffId) {
        const staff = await this.prisma.user.findFirst({
            where: { id: staffId, role: client_1.UserRole.STAFF, deletedAt: null },
        });
        if (!staff) {
            throw new common_1.NotFoundException('Staff not found.');
        }
        const now = new Date();
        const workDate = this.startOfDay(now);
        const attendance = await this.prisma.staffAttendance.upsert({
            where: {
                staffId_workDate_shiftCode: {
                    staffId,
                    workDate,
                    shiftCode: 'default',
                },
            },
            update: {},
            create: {
                staffId,
                workDate,
                shiftCode: 'default',
                checkInAt: now,
                status: client_1.AttendanceStatus.CHECKED_IN,
            },
        });
        if (attendance.status === client_1.AttendanceStatus.CHECKED_OUT) {
            throw new common_1.BadRequestException('Today attendance has already been checked out.');
        }
        return attendance;
    }
    async checkOut(staffId) {
        const now = new Date();
        const workDate = this.startOfDay(now);
        const attendance = await this.prisma.staffAttendance.findUnique({
            where: {
                staffId_workDate_shiftCode: {
                    staffId,
                    workDate,
                    shiftCode: 'default',
                },
            },
        });
        if (!attendance) {
            throw new common_1.BadRequestException('No check-in record found for today.');
        }
        if (attendance.checkOutAt) {
            throw new common_1.BadRequestException('Attendance has already been checked out.');
        }
        const workingMinutes = Math.max(0, Math.round((now.getTime() - attendance.checkInAt.getTime()) / 60000));
        return this.prisma.staffAttendance.update({
            where: { id: attendance.id },
            data: {
                checkOutAt: now,
                workingMinutes,
                status: client_1.AttendanceStatus.CHECKED_OUT,
            },
        });
    }
    startOfDay(date) {
        const workDate = new Date(date);
        workDate.setHours(0, 0, 0, 0);
        return workDate;
    }
};
exports.AttendancesService = AttendancesService;
exports.AttendancesService = AttendancesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AttendancesService);
//# sourceMappingURL=attendances.service.js.map