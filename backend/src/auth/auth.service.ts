import { UnauthorizedException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AttendanceStatus, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { AuthUser, JwtPayload } from '../common/types/auth-user';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.usersService.findByIdentifier(dto.identifier);

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('User account is not active.');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    const authUser = await this.usersService.toAuthUser(user);

    if (authUser.role === UserRole.STAFF) {
      await this.recordStaffAttendance(authUser.id);
    }

    return {
      user: authUser,
      accessToken: await this.signAccessToken(authUser),
    };
  }

  async me(userId: string): Promise<AuthUser> {
    const user = await this.usersService.findById(userId);

    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('User account is not active.');
    }

    return this.usersService.toAuthUser(user);
  }

  logout() {
    return { success: true };
  }

  private signAccessToken(user: AuthUser): Promise<string> {
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role,
      permissions: user.permissions,
    };

    return this.jwtService.signAsync(payload);
  }

  private async recordStaffAttendance(staffId: string) {
    const now = new Date();
    const workDate = new Date(now);
    workDate.setHours(0, 0, 0, 0);

    await this.prisma.staffAttendance.upsert({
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
  }
}
