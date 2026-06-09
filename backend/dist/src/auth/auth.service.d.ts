import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { AuthUser } from '../common/types/auth-user';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly jwtService;
    private readonly prisma;
    private readonly usersService;
    constructor(jwtService: JwtService, prisma: PrismaService, usersService: UsersService);
    login(dto: LoginDto): Promise<{
        user: AuthUser;
        accessToken: string;
    }>;
    me(userId: string): Promise<AuthUser>;
    logout(): {
        success: boolean;
    };
    private signAccessToken;
    private recordStaffAttendance;
}
