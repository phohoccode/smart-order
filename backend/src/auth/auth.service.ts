import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import {
  AttendanceStatus,
  AuthProvider,
  UserRole,
  UserStatus,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
import { omitPasswordHash } from '../common/utils/sanitize-user';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { AuthUser, JwtPayload } from '../common/types/auth-user';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

const authUserInclude = {
  userPermissions: {
    include: {
      permission: true,
    },
  },
};

const ACCESS_TOKEN_TTL_MS = 15 * 60 * 1000;
const DEFAULT_REFRESH_TOKEN_DAYS = 30;

type ChangePasswordMeta = {
  ipAddress?: string;
  userAgent?: string;
};

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
    private readonly mail: MailService,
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

    return this.createAuthSession(authUser);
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

    return this.createAuthSession(authUser);
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const email = dto.email.trim().toLowerCase();
    const response = {
      success: true,
      message:
        'Nếu email tồn tại, hệ thống sẽ gửi liên kết đặt lại mật khẩu trong vài phút.',
    };
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
        status: UserStatus.ACTIVE,
        provider: AuthProvider.LOCAL,
        passwordHash: { not: null },
      },
    });

    if (!user) {
      return response;
    }

    const token = randomBytes(32).toString('hex');
    const tokenHash = this.hashResetToken(token);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    const resetToken = await this.prisma.$transaction(async (tx) => {
      await tx.passwordResetToken.updateMany({
        where: { userId: user.id, usedAt: null },
        data: { usedAt: new Date() },
      });

      return tx.passwordResetToken.create({
        data: {
          userId: user.id,
          tokenHash,
          expiresAt,
        },
      });
    });

    const frontendUrl =
      this.configService.get<string>('FRONTEND_URL') ?? 'http://localhost:3000';
    const resetUrl = `${frontendUrl.replace(/\/$/, '')}/reset-password?token=${encodeURIComponent(token)}`;

    try {
      await this.mail.sendPasswordReset(user.email, user.name, resetUrl);
      this.logger.log(`Password reset email sent for user ${user.id}.`);
    } catch (error) {
      await this.prisma.passwordResetToken.update({
        where: { id: resetToken.id },
        data: { usedAt: new Date() },
      });
      this.logger.error(`Password reset email failed for user ${user.id}.`);

      if (error instanceof ServiceUnavailableException) {
        throw error;
      }

      throw new ServiceUnavailableException(
        'Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại sau.',
      );
    }

    return response;
  }

  async resetPassword(dto: ResetPasswordDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Mật khẩu xác nhận không khớp.');
    }

    const tokenHash = this.hashResetToken(dto.token);
    const resetToken = await this.prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (
      !resetToken ||
      resetToken.usedAt ||
      resetToken.expiresAt.getTime() < Date.now() ||
      resetToken.user.deletedAt ||
      resetToken.user.status !== UserStatus.ACTIVE
    ) {
      throw new BadRequestException(
        'Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.',
      );
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: resetToken.userId },
        data: {
          passwordHash: await bcrypt.hash(dto.password, 10),
          provider: AuthProvider.LOCAL,
        },
      }),
      this.prisma.passwordResetToken.updateMany({
        where: { userId: resetToken.userId, usedAt: null },
        data: { usedAt: new Date() },
      }),
    ]);

    return {
      success: true,
      message: 'Mật khẩu đã được đặt lại. Vui lòng đăng nhập.',
    };
  }

  async changePassword(
    authUser: AuthUser,
    dto: ChangePasswordDto,
    meta: ChangePasswordMeta = {},
  ) {
    if (dto.newPassword !== dto.confirmPassword) {
      throw new BadRequestException('Mật khẩu xác nhận không khớp.');
    }

    const user = await this.prisma.user.findFirst({
      where: {
        id: authUser.id,
        deletedAt: null,
        status: UserStatus.ACTIVE,
      },
    });

    if (!user || !user.passwordHash || user.provider !== AuthProvider.LOCAL) {
      throw new BadRequestException(
        'Tài khoản này không thể đổi mật khẩu bằng phương thức này.',
      );
    }

    const isCurrentPasswordValid = await bcrypt.compare(
      dto.currentPassword,
      user.passwordHash,
    );

    if (!isCurrentPasswordValid) {
      throw new BadRequestException('Mật khẩu hiện tại không hợp lệ.');
    }

    const isSamePassword = await bcrypt.compare(
      dto.newPassword,
      user.passwordHash,
    );

    if (isSamePassword) {
      throw new BadRequestException(
        'Mật khẩu mới không được trùng mật khẩu hiện tại.',
      );
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 10);
    const now = new Date();

    await this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: authUser.id },
        data: { passwordHash },
      });

      const revokedRefreshTokens = await tx.refreshToken.updateMany({
        where: { userId: authUser.id, revokedAt: null },
        data: { revokedAt: now },
      });

      const shouldRevokeCurrentAccessToken = Boolean(
        authUser.accessTokenId && authUser.accessTokenExpiresAt,
      );

      if (authUser.accessTokenId && authUser.accessTokenExpiresAt) {
        await tx.revokedAccessToken.upsert({
          where: { tokenId: authUser.accessTokenId },
          update: {},
          create: {
            tokenId: authUser.accessTokenId,
            userId: authUser.id,
            expiresAt: new Date(authUser.accessTokenExpiresAt),
          },
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: authUser.id,
          action: 'AUTH_CHANGE_PASSWORD',
          entity: 'User',
          entityId: authUser.id,
          oldValue: {
            passwordChanged: false,
          },
          newValue: {
            passwordChanged: true,
            revokedCurrentAccessToken: shouldRevokeCurrentAccessToken,
            revokedRefreshTokenCount: revokedRefreshTokens.count,
            userAgent: meta.userAgent ?? null,
          },
          ipAddress: meta.ipAddress,
        },
      });
    });

    return {
      success: true,
      message: 'Đổi mật khẩu thành công. Vui lòng đăng nhập lại.',
    };
  }

  async validateAccessToken(payload: JwtPayload): Promise<AuthUser> {
    if (!payload.jti) {
      throw new UnauthorizedException('Invalid token payload.');
    }

    const revokedToken = await this.prisma.revokedAccessToken.findUnique({
      where: { tokenId: payload.jti },
    });

    if (revokedToken) {
      throw new UnauthorizedException('Access token has been revoked.');
    }

    const user = await this.usersService.findById(payload.sub);

    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('User account is not active.');
    }

    return {
      ...(await this.usersService.toAuthUser(user)),
      accessTokenExpiresAt: payload.exp
        ? new Date(payload.exp * 1000).toISOString()
        : undefined,
      accessTokenId: payload.jti,
    };
  }

  async refreshToken(refreshToken: string) {
    const tokenHash = this.hashRefreshToken(refreshToken);
    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: { include: authUserInclude } },
    });

    if (
      !storedToken ||
      storedToken.revokedAt ||
      storedToken.expiresAt.getTime() < Date.now() ||
      storedToken.user.deletedAt ||
      storedToken.user.status !== UserStatus.ACTIVE
    ) {
      if (storedToken?.userId) {
        await this.revokeRefreshTokens(storedToken.userId);
      }
      throw new UnauthorizedException(
        'Refresh token không hợp lệ hoặc đã hết hạn.',
      );
    }

    const authUser = await this.usersService.toAuthUser(storedToken.user);
    const nextRefreshToken = this.generateRefreshToken();
    const nextRefreshTokenHash = this.hashRefreshToken(nextRefreshToken);
    const refreshTokenExpiresAt = this.getRefreshTokenExpiry();

    await this.prisma.$transaction([
      this.prisma.refreshToken.update({
        where: { id: storedToken.id },
        data: {
          revokedAt: new Date(),
          replacedByTokenHash: nextRefreshTokenHash,
        },
      }),
      this.prisma.refreshToken.create({
        data: {
          userId: authUser.id,
          tokenHash: nextRefreshTokenHash,
          expiresAt: refreshTokenExpiresAt,
        },
      }),
    ]);

    return {
      user: authUser,
      accessToken: await this.signAccessToken(authUser),
      accessTokenExpiresAt: this.getAccessTokenExpiry().toISOString(),
      refreshToken: nextRefreshToken,
      refreshTokenExpiresAt: refreshTokenExpiresAt.toISOString(),
    };
  }

  async logout(
    userId: string,
    refreshToken?: string,
    accessTokenId?: string,
    accessTokenExpiresAt?: string,
  ) {
    if (refreshToken) {
      await this.prisma.refreshToken.updateMany({
        where: {
          userId,
          tokenHash: this.hashRefreshToken(refreshToken),
          revokedAt: null,
        },
        data: { revokedAt: new Date() },
      });
    } else {
      await this.revokeRefreshTokens(userId);
    }

    if (accessTokenId && accessTokenExpiresAt) {
      await this.prisma.revokedAccessToken.upsert({
        where: { tokenId: accessTokenId },
        update: {},
        create: {
          tokenId: accessTokenId,
          userId,
          expiresAt: new Date(accessTokenExpiresAt),
        },
      });
    }

    return { success: true };
  }

  private signAccessToken(user: AuthUser): Promise<string> {
    const payload: JwtPayload = {
      jti: randomUUID(),
      sub: user.id,
      role: user.role,
      permissions: user.permissions,
    };

    return this.jwtService.signAsync(payload);
  }

  private async createAuthSession(authUser: AuthUser) {
    const refreshToken = this.generateRefreshToken();
    const refreshTokenExpiresAt = this.getRefreshTokenExpiry();

    await this.prisma.refreshToken.create({
      data: {
        userId: authUser.id,
        tokenHash: this.hashRefreshToken(refreshToken),
        expiresAt: refreshTokenExpiresAt,
      },
    });

    return {
      user: authUser,
      accessToken: await this.signAccessToken(authUser),
      accessTokenExpiresAt: this.getAccessTokenExpiry().toISOString(),
      refreshToken,
      refreshTokenExpiresAt: refreshTokenExpiresAt.toISOString(),
    };
  }

  private generateRefreshToken() {
    return randomBytes(64).toString('hex');
  }

  private hashRefreshToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private getAccessTokenExpiry() {
    return new Date(Date.now() + ACCESS_TOKEN_TTL_MS);
  }

  private getRefreshTokenExpiry() {
    const configuredDays = Number(
      this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN_DAYS'),
    );
    const days =
      Number.isFinite(configuredDays) &&
      configuredDays >= 7 &&
      configuredDays <= 30
        ? configuredDays
        : DEFAULT_REFRESH_TOKEN_DAYS;

    return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  }

  private revokeRefreshTokens(userId: string) {
    return this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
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

  private hashResetToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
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
