import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AttendanceStatus, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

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

type PaginationQuery = {
  limit?: string;
  page?: string;
};

function parsePagination(query?: PaginationQuery, defaultLimit = 10) {
  const page = Math.max(1, Number(query?.page) || 1);
  const requestedLimit = Math.max(1, Number(query?.limit) || defaultLimit);
  const limit = Math.min(requestedLimit, 50);
  return {
    limit,
    page,
    skip: (page - 1) * limit,
  };
}

@Injectable()
export class AttendancesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(staffId?: string) {
    return this.prisma.staffAttendance.findMany({
      where: {
        staffId,
        staff: { role: UserRole.STAFF, deletedAt: null },
      },
      include: attendanceInclude,
      orderBy: [{ workDate: 'desc' }, { createdAt: 'desc' }],
      take: 200,
    });
  }

  async findMy(staffId: string, query?: PaginationQuery) {
    const { limit, page, skip } = parsePagination(query, 10);
    const where = { staffId };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.staffAttendance.findMany({
        where,
        orderBy: [{ workDate: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.staffAttendance.count({ where }),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async checkIn(staffId: string) {
    const staff = await this.prisma.user.findFirst({
      where: { id: staffId, role: UserRole.STAFF, deletedAt: null },
    });

    if (!staff) {
      throw new NotFoundException('Staff not found.');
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
        status: AttendanceStatus.CHECKED_IN,
      },
    });

    if (attendance.status === AttendanceStatus.CHECKED_OUT) {
      throw new BadRequestException(
        'Today attendance has already been checked out.',
      );
    }

    return attendance;
  }

  async checkOut(staffId: string) {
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
      throw new BadRequestException('No check-in record found for today.');
    }

    if (attendance.checkOutAt) {
      throw new BadRequestException('Attendance has already been checked out.');
    }

    const workingMinutes = Math.max(
      0,
      Math.round((now.getTime() - attendance.checkInAt.getTime()) / 60000),
    );

    return this.prisma.staffAttendance.update({
      where: { id: attendance.id },
      data: {
        checkOutAt: now,
        workingMinutes,
        status: AttendanceStatus.CHECKED_OUT,
      },
    });
  }

  private startOfDay(date: Date) {
    const workDate = new Date(date);
    workDate.setHours(0, 0, 0, 0);
    return workDate;
  }
}
