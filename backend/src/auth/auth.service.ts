import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  AttendanceStatus,
  AuthProvider,
  UserRole,
  UserStatus,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
import { omitPasswordHash } from '../common/utils/sanitize-user';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { AuthUser, JwtPayload } from '../common/types/auth-user';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

const authUserInclude = {
  userPermissions: {
    include: {
      permission: true,
    },
  },
};

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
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

  async register(dto: RegisterDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Mật khẩu xác nhận không khớp.');
    }

    const email = dto.email.trim().toLowerCase();
    const phone = dto.phone.trim();

    const existingByEmail = await this.prisma.user.findFirst({
      where: { email, deletedAt: null },
    });

    if (existingByEmail) {
      throw new ConflictException('Email đã được sử dụng.');
    }

    const existingByPhone = await this.prisma.user.findFirst({
      where: { phone, deletedAt: null },
    });

    if (existingByPhone) {
      throw new ConflictException('Số điện thoại đã được sử dụng.');
    }

    const user = await this.prisma.user.create({
      data: {
        name: dto.name.trim(),
        email,
        phone,
        passwordHash: await bcrypt.hash(dto.password, 10),
        provider: AuthProvider.LOCAL,
        role: UserRole.CUSTOMER,
        status: UserStatus.ACTIVE,
        customerProfile: { create: {} },
      },
    });

    return omitPasswordHash(user);
  }

  async loginWithGoogle(dto: GoogleLoginDto) {
    const googleProfile = await this.verifyGoogleIdToken(dto.idToken);
    const user = await this.findOrCreateGoogleUser(googleProfile);

    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException(
        'Tài khoản đã bị khoá. Vui lòng liên hệ quản trị viên.',
      );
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

  private async verifyGoogleIdToken(idToken: string) {
    const clientId = this.configService.get<string>('GOOGLE_CLIENT_ID');

    if (!clientId) {
      throw new UnauthorizedException(
        'Chưa cấu hình đăng nhập Google trên máy chủ.',
      );
    }

    try {
      const client = new OAuth2Client(clientId);
      const ticket = await client.verifyIdToken({
        idToken,
        audience: clientId,
      });
      const payload = ticket.getPayload();

      if (!payload?.sub || !payload.email) {
        throw new UnauthorizedException('Không thể xác thực tài khoản Google.');
      }

      if (!payload.email_verified) {
        throw new UnauthorizedException('Email Google chưa được xác minh.');
      }

      return {
        googleId: payload.sub,
        email: payload.email.toLowerCase(),
        name: payload.name || payload.email,
        avatarUrl: payload.picture,
        emailVerified: Boolean(payload.email_verified),
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException('Không thể xác thực tài khoản Google.');
    }
  }

  private async findOrCreateGoogleUser(profile: {
    avatarUrl?: string;
    email: string;
    emailVerified: boolean;
    googleId: string;
    name: string;
  }) {
    const userByGoogleId = await this.prisma.user.findFirst({
      where: { googleId: profile.googleId, deletedAt: null },
      include: authUserInclude,
    });

    if (userByGoogleId) {
      return this.prisma.user.update({
        where: { id: userByGoogleId.id },
        data: {
          avatarUrl: profile.avatarUrl,
          emailVerified: profile.emailVerified,
          emailVerifiedAt: profile.emailVerified ? new Date() : null,
        },
        include: authUserInclude,
      });
    }

    const userByEmail = await this.prisma.user.findFirst({
      where: { email: profile.email, deletedAt: null },
      include: authUserInclude,
    });

    if (userByEmail) {
      if (userByEmail.role !== UserRole.CUSTOMER) {
        throw new UnauthorizedException({
          code: 'GOOGLE_LINK_NOT_ALLOWED',
          message:
            'Tài khoản quản trị hoặc nhân viên không thể tự liên kết Google từ trang khách hàng.',
        });
      }

      return this.prisma.user.update({
        where: { id: userByEmail.id },
        data: {
          provider: AuthProvider.GOOGLE,
          googleId: profile.googleId,
          avatarUrl: profile.avatarUrl,
          emailVerified: profile.emailVerified,
          emailVerifiedAt: profile.emailVerified ? new Date() : null,
        },
        include: authUserInclude,
      });
    }

    return this.prisma.user.create({
      data: {
        name: profile.name,
        email: profile.email,
        passwordHash: null,
        provider: AuthProvider.GOOGLE,
        googleId: profile.googleId,
        avatarUrl: profile.avatarUrl,
        emailVerified: profile.emailVerified,
        emailVerifiedAt: profile.emailVerified ? new Date() : null,
        role: UserRole.CUSTOMER,
        status: UserStatus.ACTIVE,
        customerProfile: { create: {} },
      },
      include: authUserInclude,
    });
  }
}
