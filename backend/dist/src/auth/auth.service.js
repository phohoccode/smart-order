"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    jwtService;
    prisma;
    usersService;
    constructor(jwtService, prisma, usersService) {
        this.jwtService = jwtService;
        this.prisma = prisma;
        this.usersService = usersService;
    }
    async login(dto) {
        const user = await this.usersService.findByIdentifier(dto.identifier);
        if (!user || !user.passwordHash) {
            throw new common_1.UnauthorizedException('Invalid credentials.');
        }
        if (user.status !== client_1.UserStatus.ACTIVE) {
            throw new common_1.UnauthorizedException('User account is not active.');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials.');
        }
        const authUser = await this.usersService.toAuthUser(user);
        if (authUser.role === client_1.UserRole.STAFF) {
            await this.recordStaffAttendance(authUser.id);
        }
        return {
            user: authUser,
            accessToken: await this.signAccessToken(authUser),
        };
    }
    async me(userId) {
        const user = await this.usersService.findById(userId);
        if (!user || user.status !== client_1.UserStatus.ACTIVE) {
            throw new common_1.UnauthorizedException('User account is not active.');
        }
        return this.usersService.toAuthUser(user);
    }
    logout() {
        return { success: true };
    }
    signAccessToken(user) {
        const payload = {
            sub: user.id,
            role: user.role,
            permissions: user.permissions,
        };
        return this.jwtService.signAsync(payload);
    }
    async recordStaffAttendance(staffId) {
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
                status: client_1.AttendanceStatus.CHECKED_IN,
            },
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_2.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        prisma_service_1.PrismaService,
        users_service_1.UsersService])
], AuthService);
//# sourceMappingURL=auth.service.js.map