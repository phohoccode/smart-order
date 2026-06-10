import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto';
export type RecordAuditLogInput = {
    actorId?: string | null;
    action: string;
    entity: string;
    entityId?: string | null;
    oldValue?: Prisma.InputJsonValue | null;
    newValue?: Prisma.InputJsonValue | null;
    ipAddress?: string | null;
};
export declare class AuditLogsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    record(input: RecordAuditLogInput): Prisma.Prisma__AuditLogClient<{
        id: string;
        createdAt: Date;
        actorId: string | null;
        action: string;
        entity: string;
        entityId: string | null;
        oldValue: Prisma.JsonValue | null;
        newValue: Prisma.JsonValue | null;
        ipAddress: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    findAll(query: QueryAuditLogsDto): Promise<{
        items: ({
            actor: {
                id: string;
                name: string;
                email: string | null;
                role: import("@prisma/client").$Enums.UserRole;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            actorId: string | null;
            action: string;
            entity: string;
            entityId: string | null;
            oldValue: Prisma.JsonValue | null;
            newValue: Prisma.JsonValue | null;
            ipAddress: string | null;
        })[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
}
