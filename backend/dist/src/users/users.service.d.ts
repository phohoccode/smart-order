import { Prisma, User, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AuthUser } from '../common/types/auth-user';
import { CreateUserDto } from './dto/create-user.dto';
declare const userInclude: {
    userPermissions: {
        include: {
            permission: true;
        };
    };
};
type UserWithPermissions = Prisma.UserGetPayload<{
    include: typeof userInclude;
}>;
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findByIdentifier(identifier: string): Promise<({
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }) | null>;
    findById(id: string): Promise<({
        userPermissions: ({
            permission: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                description: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            permissionId: string;
            userId: string;
        })[];
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }) | null>;
    create(dto: CreateUserDto): Promise<User>;
    getRolePermissions(role: UserRole): Promise<string[]>;
    toAuthUser(user: UserWithPermissions): Promise<AuthUser>;
}
export {};
