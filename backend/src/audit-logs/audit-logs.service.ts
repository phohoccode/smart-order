import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto';
import { getChangedFields } from './audit-diff';
import { RequestContextService } from './request-context.service';

export type RecordAuditLogInput = {
  actorId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  oldValue?: Prisma.InputJsonValue | null;
  newValue?: Prisma.InputJsonValue | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  changedFields?: string[];
};

@Injectable()
export class AuditLogsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly requestContext: RequestContextService,
  ) {}

  record(input: RecordAuditLogInput) {
    const request = this.requestContext.get();
    const changedFields =
      input.changedFields ?? getChangedFields(input.oldValue, input.newValue);
    return this.prisma.auditLog.create({
      data: {
        actorId: input.actorId ?? undefined,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId ?? undefined,
        oldValue: input.oldValue ?? undefined,
        newValue: input.newValue ?? undefined,
        ipAddress: input.ipAddress ?? request?.ipAddress,
        userAgent: (input.userAgent ?? request?.userAgent)?.slice(0, 512),
        changedFields: changedFields.length ? changedFields : undefined,
      },
    });
  }

  async findAll(query: QueryAuditLogsDto) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 20,
      maxLimit: 100,
    });
    const where: Prisma.AuditLogWhereInput = {
      entity: query.entity || undefined,
      action: query.action || undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.auditLog.findMany({
        where,
        include: {
          actor: { select: { id: true, name: true, email: true, role: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.auditLog.count({ where }),
    ]);

    return {
      items,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }
}
