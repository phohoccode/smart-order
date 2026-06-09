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
exports.StaffService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma_service_1 = require("../prisma/prisma.service");
const staffInclude = {
    userPermissions: { include: { permission: true } },
    attendances: { orderBy: { createdAt: 'desc' }, take: 5 },
};
let StaffService = class StaffService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(status) {
        return this.prisma.user.findMany({
            where: { role: client_1.UserRole.STAFF, deletedAt: null, status },
            include: staffInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const staff = await this.prisma.user.findFirst({
            where: { id, role: client_1.UserRole.STAFF, deletedAt: null },
            include: staffInclude,
        });
        if (!staff) {
            throw new common_1.NotFoundException('Staff not found.');
        }
        return staff;
    }
    async create(dto) {
        await this.ensureUniqueContact(dto.email, dto.phone);
        const passwordHash = await bcrypt.hash(dto.password, 10);
        return this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                passwordHash,
                role: client_1.UserRole.STAFF,
                status: client_1.UserStatus.ACTIVE,
            },
            include: staffInclude,
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        await this.ensureUniqueContact(dto.email, dto.phone, id);
        return this.prisma.user.update({
            where: { id },
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                passwordHash: dto.password
                    ? await bcrypt.hash(dto.password, 10)
                    : undefined,
            },
            include: staffInclude,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.user.update({
            where: { id },
            data: { status: client_1.UserStatus.INACTIVE, deletedAt: new Date() },
        });
    }
    async updateStatus(id, dto) {
        await this.findOne(id);
        return this.prisma.user.update({
            where: { id },
            data: { status: dto.status },
            include: staffInclude,
        });
    }
    async listPermissions() {
        return this.prisma.permission.findMany({ orderBy: { code: 'asc' } });
    }
    async updatePermissions(id, dto) {
        await this.findOne(id);
        const permissions = await this.prisma.permission.findMany({
            where: { id: { in: dto.permissionIds } },
        });
        if (permissions.length !== dto.permissionIds.length) {
            throw new common_1.NotFoundException('One or more permissions were not found.');
        }
        await this.prisma.$transaction([
            this.prisma.userPermission.deleteMany({ where: { userId: id } }),
            this.prisma.userPermission.createMany({
                data: dto.permissionIds.map((permissionId) => ({
                    userId: id,
                    permissionId,
                })),
                skipDuplicates: true,
            }),
        ]);
        return this.findOne(id);
    }
    async ensureUniqueContact(email, phone, currentId) {
        if (!email && !phone)
            return;
        const or = [];
        if (email)
            or.push({ email });
        if (phone)
            or.push({ phone });
        const existing = await this.prisma.user.findFirst({
            where: {
                OR: or,
                deletedAt: null,
            },
        });
        if (existing && existing.id !== currentId) {
            throw new common_1.ConflictException('Email or phone is already used.');
        }
    }
};
exports.StaffService = StaffService;
exports.StaffService = StaffService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StaffService);
//# sourceMappingURL=staff.service.js.map