import type { AuthUser } from '../common/types/auth-user';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<{
        user: AuthUser;
        accessToken: string;
    }>;
    getMe(user: AuthUser): AuthUser;
    logout(): {
        success: boolean;
    };
}
