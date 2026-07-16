export type AuditActor = {
  id: string;
  name: string;
  email: string | null;
  role: string;
} | null;

export type AuditLog = {
  id: string;
  actorId: string | null;
  actor: AuditActor;
  action: string;
  entity: string;
  entityId: string | null;
  oldValue: unknown;
  newValue: unknown;
  ipAddress: string | null;
  userAgent: string | null;
  changedFields: string[] | null;
  createdAt: string;
};

export type PaginatedAuditLogs = {
  items: AuditLog[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type AuditLogQuery = {
  entity?: string;
  action?: string;
  page?: string;
  limit?: string;
};
